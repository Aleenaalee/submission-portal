const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const ExcelJS = require('exceljs');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// ---- Admin auth (single shared password) ----
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const activeTokens = new Set();

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (token && activeTokens.has(token)) return next();
  return res.status(401).json({ error: 'Unauthorized. Please log in as admin.' });
}

app.use(cors());
app.use(express.json());

// ---- Admin login / logout ----
app.post('/api/login', (req, res) => {
  const { password } = req.body || {};
  if (!password || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Incorrect password' });
  }
  const token = crypto.randomBytes(24).toString('hex');
  activeTokens.add(token);
  res.json({ token });
});

app.post('/api/logout', requireAuth, (req, res) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (token) activeTokens.delete(token);
  res.json({ ok: true });
});

// ---- File upload setup ----
const uploadDir = process.env.UPLOAD_DIR || path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

app.use('/uploads', express.static(uploadDir));

const CATEGORIES = ['Operations', 'Gold Loan', 'Collections', 'IT', 'HR', 'Marketing', 'Customer Service', 'Compliance'];
const STATUSES = ['New', 'Under Review', 'Approved', 'Rejected', 'Implemented'];

const rowToObj = (r) => ({
  id: r.id,
  employeeId: r.employee_id,
  employeeName: r.employee_name,
  branchName: r.branch_name,
  department: r.department,
  category: r.category,
  title: r.title,
  details: r.details,
  attachment: r.attachment,
  isAnonymous: !!r.is_anonymous,
  status: r.status,
  reviewer: r.reviewer,
  remarks: r.remarks,
  scoreCostSaving: r.score_cost_saving,
  scoreProcessImprovement: r.score_process_improvement,
  scoreCustomerExperience: r.score_customer_experience,
  scoreComplianceImprovement: r.score_compliance_improvement,
  totalScore: r.total_score,
  rewardAmount: r.reward_amount,
  scoredAt: r.scored_at,
  submissionDate: r.submission_date,
  updatedAt: r.updated_at
});

// ---- Reward tiers based on total score (0-100) ----
function calcReward(totalScore) {
  if (totalScore >= 90) return 1000;
  if (totalScore >= 75) return 500;
  if (totalScore >= 60) return 250;
  return 0;
}

// Clamp a per-criterion score to 0-25 (four criteria => max total 100)
function clampScore(v) {
  const n = Number(v);
  if (Number.isNaN(n)) return null;
  return Math.max(0, Math.min(25, Math.round(n)));
}

const SCORE_CRITERIA = [
  { key: 'scoreCostSaving', label: 'Cost Saving' },
  { key: 'scoreProcessImprovement', label: 'Process Improvement' },
  { key: 'scoreCustomerExperience', label: 'Customer Experience' },
  { key: 'scoreComplianceImprovement', label: 'Compliance Improvement' }
];
const REWARD_TIERS = [
  { min: 90, max: 100, reward: 1000 },
  { min: 75, max: 89, reward: 500 },
  { min: 60, max: 74, reward: 250 }
];

// ---- Meta ----
app.get('/api/meta', (req, res) => {
  res.json({
    categories: CATEGORIES,
    statuses: STATUSES,
    scoreCriteria: SCORE_CRITERIA,
    maxPerCriterion: 25,
    rewardTiers: REWARD_TIERS
  });
});

// ---- Create suggestion (employee) ----
app.post('/api/suggestions', upload.single('attachment'), (req, res) => {
  try {
    const b = req.body;
    const isAnonymous = b.isAnonymous === 'true' || b.isAnonymous === true ? 1 : 0;

    if (!b.category || !b.title || !b.details) {
      return res.status(400).json({ error: 'category, title and details are required' });
    }

    const now = new Date().toISOString();
    const stmt = db.prepare(`
      INSERT INTO suggestions
        (employee_id, employee_name, branch_name, department, category, title, details,
         attachment, is_anonymous, status, reviewer, remarks, submission_date, updated_at)
      VALUES (@employee_id, @employee_name, @branch_name, @department, @category, @title, @details,
         @attachment, @is_anonymous, 'New', NULL, NULL, @submission_date, @updated_at)
    `);
    const info = stmt.run({
      employee_id: isAnonymous ? null : (b.employeeId || null),
      employee_name: isAnonymous ? null : (b.employeeName || null),
      branch_name: b.branchName || null,
      department: b.department || null,
      category: b.category,
      title: b.title,
      details: b.details,
      attachment: req.file ? `/uploads/${req.file.filename}` : null,
      is_anonymous: isAnonymous,
      submission_date: now,
      updated_at: now
    });
    const row = db.prepare('SELECT * FROM suggestions WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json(rowToObj(row));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create suggestion' });
  }
});

// ---- List suggestions (with filters) ----
function buildQuery(req) {
  const { branch, department, status, category, employeeId, search } = req.query;
  const where = [];
  const params = {};
  if (branch) { where.push('branch_name = @branch'); params.branch = branch; }
  if (department) { where.push('department = @department'); params.department = department; }
  if (status) { where.push('status = @status'); params.status = status; }
  if (category) { where.push('category = @category'); params.category = category; }
  if (employeeId) { where.push('employee_id = @employeeId'); params.employeeId = employeeId; }
  if (search) {
    where.push('(title LIKE @search OR details LIKE @search)');
    params.search = `%${search}%`;
  }
  const clause = where.length ? 'WHERE ' + where.join(' AND ') : '';
  return { clause, params };
}

app.get('/api/suggestions', (req, res) => {
  const { clause, params } = buildQuery(req);
  const rows = db.prepare(`SELECT * FROM suggestions ${clause} ORDER BY submission_date DESC`).all(params);
  res.json(rows.map(rowToObj));
});

// ---- Single suggestion ----
app.get('/api/suggestions/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM suggestions WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });
  res.json(rowToObj(row));
});

// ---- Admin: update status / reviewer / remarks ----
app.patch('/api/suggestions/:id', requireAuth, (req, res) => {
  const row = db.prepare('SELECT * FROM suggestions WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });

  const {
    status, reviewer, remarks,
    scoreCostSaving, scoreProcessImprovement,
    scoreCustomerExperience, scoreComplianceImprovement
  } = req.body;
  if (status && !STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }
  const now = new Date().toISOString();

  // ---- Idea Scoring: recompute total score & reward when any score is sent ----
  const scoreSent = [scoreCostSaving, scoreProcessImprovement, scoreCustomerExperience, scoreComplianceImprovement]
    .some(v => v !== undefined && v !== null && v !== '');

  let cs, pi, cx, ci, total, reward, scoredAt;
  if (scoreSent) {
    cs = clampScore(scoreCostSaving ?? row.score_cost_saving) ?? 0;
    pi = clampScore(scoreProcessImprovement ?? row.score_process_improvement) ?? 0;
    cx = clampScore(scoreCustomerExperience ?? row.score_customer_experience) ?? 0;
    ci = clampScore(scoreComplianceImprovement ?? row.score_compliance_improvement) ?? 0;
    total = cs + pi + cx + ci;
    reward = calcReward(total);
    scoredAt = now;
  } else {
    cs = row.score_cost_saving;
    pi = row.score_process_improvement;
    cx = row.score_customer_experience;
    ci = row.score_compliance_improvement;
    total = row.total_score;
    reward = row.reward_amount;
    scoredAt = row.scored_at;
  }

  db.prepare(`
    UPDATE suggestions
    SET status = COALESCE(@status, status),
        reviewer = COALESCE(@reviewer, reviewer),
        remarks = COALESCE(@remarks, remarks),
        score_cost_saving = @cs,
        score_process_improvement = @pi,
        score_customer_experience = @cx,
        score_compliance_improvement = @ci,
        total_score = @total,
        reward_amount = @reward,
        scored_at = @scoredAt,
        updated_at = @updated_at
    WHERE id = @id
  `).run({
    status: status ?? null,
    reviewer: reviewer ?? null,
    remarks: remarks ?? null,
    cs, pi, cx, ci, total, reward, scoredAt,
    updated_at: now,
    id: req.params.id
  });
  const updated = db.prepare('SELECT * FROM suggestions WHERE id = ?').get(req.params.id);
  res.json(rowToObj(updated));
});

// ---- Dashboard stats ----
app.get('/api/stats', requireAuth, (req, res) => {
  const total = db.prepare('SELECT COUNT(*) c FROM suggestions').get().c;
  const byStatus = {};
  STATUSES.forEach(s => {
    byStatus[s] = db.prepare('SELECT COUNT(*) c FROM suggestions WHERE status = ?').get(s).c;
  });
  const byCategory = db.prepare('SELECT category, COUNT(*) c FROM suggestions GROUP BY category').all();
  const byDepartment = db.prepare("SELECT COALESCE(department,'Unspecified') department, COUNT(*) c FROM suggestions GROUP BY department").all();
  res.json({ total, byStatus, byCategory, byDepartment });
});

// ---- Monthly Reports ----
app.get('/api/reports/monthly', requireAuth, (req, res) => {
  // month format: YYYY-MM (defaults to current month)
  const month = (req.query.month && /^\d{4}-\d{2}$/.test(req.query.month))
    ? req.query.month
    : new Date().toISOString().slice(0, 7);

  const monthFilter = "substr(submission_date, 1, 7) = @month";
  const p = { month };

  const total = db.prepare(`SELECT COUNT(*) c FROM suggestions WHERE ${monthFilter}`).get(p).c;

  const byBranch = db.prepare(`
    SELECT COALESCE(branch_name, 'Unspecified') branch, COUNT(*) c
    FROM suggestions WHERE ${monthFilter}
    GROUP BY branch ORDER BY c DESC
  `).all(p);

  const byDepartment = db.prepare(`
    SELECT COALESCE(department, 'Unspecified') department, COUNT(*) c
    FROM suggestions WHERE ${monthFilter}
    GROUP BY department ORDER BY c DESC
  `).all(p);

  const implemented = db.prepare(`
    SELECT * FROM suggestions
    WHERE ${monthFilter} AND status = 'Implemented'
    ORDER BY submission_date DESC
  `).all(p).map(rowToObj);

  const bestRow = db.prepare(`
    SELECT * FROM suggestions
    WHERE ${monthFilter} AND total_score IS NOT NULL
    ORDER BY total_score DESC, reward_amount DESC, submission_date ASC
    LIMIT 1
  `).get(p);
  const bestEmployeeIdea = bestRow ? rowToObj(bestRow) : null;

  const totalRewards = db.prepare(`
    SELECT COALESCE(SUM(reward_amount), 0) s FROM suggestions WHERE ${monthFilter}
  `).get(p).s;

  res.json({
    month,
    total,
    byBranch,
    byDepartment,
    implemented,
    bestEmployeeIdea,
    totalRewards
  });
});

// ---- Export to Excel (token via header or ?token= for direct link downloads) ----
app.get('/api/export', (req, res, next) => {
  const header = req.headers.authorization || '';
  const headerToken = header.startsWith('Bearer ') ? header.slice(7) : null;
  const token = headerToken || req.query.token;
  if (token && activeTokens.has(token)) return next();
  return res.status(401).json({ error: 'Unauthorized. Please log in as admin.' });
}, async (req, res) => {
  const { clause, params } = buildQuery(req);
  const rows = db.prepare(`SELECT * FROM suggestions ${clause} ORDER BY submission_date DESC`).all(params);

  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Suggestions');
  sheet.columns = [
    { header: 'ID', key: 'id', width: 8 },
    { header: 'Employee ID', key: 'employee_id', width: 14 },
    { header: 'Employee Name', key: 'employee_name', width: 20 },
    { header: 'Branch', key: 'branch_name', width: 16 },
    { header: 'Department', key: 'department', width: 16 },
    { header: 'Category', key: 'category', width: 16 },
    { header: 'Title', key: 'title', width: 30 },
    { header: 'Details', key: 'details', width: 50 },
    { header: 'Anonymous', key: 'is_anonymous', width: 12 },
    { header: 'Status', key: 'status', width: 14 },
    { header: 'Reviewer', key: 'reviewer', width: 18 },
    { header: 'Remarks', key: 'remarks', width: 30 },
    { header: 'Cost Saving', key: 'score_cost_saving', width: 12 },
    { header: 'Process Improvement', key: 'score_process_improvement', width: 18 },
    { header: 'Customer Experience', key: 'score_customer_experience', width: 18 },
    { header: 'Compliance Improvement', key: 'score_compliance_improvement', width: 20 },
    { header: 'Total Score', key: 'total_score', width: 12 },
    { header: 'Reward (₹)', key: 'reward_amount', width: 12 },
    { header: 'Submitted', key: 'submission_date', width: 22 }
  ];
  sheet.getRow(1).font = { bold: true };
  rows.forEach(r => sheet.addRow({ ...r, is_anonymous: r.is_anonymous ? 'Yes' : 'No' }));

  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', 'attachment; filename="suggestions.xlsx"');
  await workbook.xlsx.write(res);
  res.end();
});

app.get('/api/health', (req, res) => res.json({ ok: true }));

// ---- Serve built Angular frontend (single-origin deploy) ----
const frontendDir = path.join(__dirname, '..', 'frontend', 'dist', 'frontend', 'browser');
if (fs.existsSync(frontendDir)) {
  app.use(express.static(frontendDir));
  // SPA fallback: any non-API route returns index.html
  app.get(/^(?!\/api|\/uploads).*/, (req, res) => {
    res.sendFile(path.join(frontendDir, 'index.html'));
  });
}

app.listen(PORT, () => console.log(`Suggestion Portal API running on http://localhost:${PORT}`));
