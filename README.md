# NBFC Employee Suggestion Portal

A full-stack web application that lets employees across all departments submit
improvement ideas, and lets management review, track, and reward them.

- **Frontend:** Angular 19 (standalone components, SCSS)
- **Backend:** Node.js + Express
- **Database:** SQLite (zero-config, file-based via better-sqlite3)
- **Extras:** File uploads (multer), Excel export (exceljs)

---

## Features

### Employee Side
- Submit a suggestion with: Employee ID, Name, Branch, Department
- Suggestion **Category**: Operations, Gold Loan, Collections, IT, HR, Marketing, Customer Service, Compliance
- Suggestion **Title** + **Detailed Suggestion**
- **Attachment upload** (optional, up to 10 MB)
- **Anonymous submission** (name & ID are not stored when chosen)
- Automatic **submission date**
- **Status tracking** by Employee ID with a visual timeline

### Admin Side
- **Dashboard** with totals and breakdowns by status / category / department
- **View all suggestions** in a table
- **Filter** by Branch, Department, Category, Status, and free-text search
- **Assign reviewer**
- **Change status**: New → Under Review → Approved / Rejected / Implemented
- **Add remarks** (e.g. reward notes)
- **Generate report → Export to Excel** (respects active filters)

---

## Running the app

You need two terminals.

### 1. Backend (port 3000)
```bash
cd backend
npm install        # first time only
npm start          # or: npm run dev  (auto-reload)
```
API runs at http://localhost:3000

### 2. Frontend (port 4200)
```bash
cd frontend
npm install        # first time only
npm start          # ng serve
```
Open http://localhost:4200

> The Angular app calls the API at `http://localhost:3000`. To change it, edit
> `frontend/src/app/suggestion.service.ts` (`base` / `fileBase`).

---

## API reference

| Method | Endpoint                  | Purpose                                   |
|--------|---------------------------|-------------------------------------------|
| GET    | `/api/meta`               | Category & status options                 |
| GET    | `/api/stats`              | Dashboard statistics                      |
| POST   | `/api/suggestions`        | Create suggestion (multipart, optional file) |
| GET    | `/api/suggestions`        | List + filter (`branch,department,status,category,employeeId,search`) |
| GET    | `/api/suggestions/:id`    | Single suggestion                         |
| PATCH  | `/api/suggestions/:id`    | Update status / reviewer / remarks        |
| GET    | `/api/export`             | Download `.xlsx` (respects filters)       |
| GET    | `/api/health`             | Health check                              |

Uploaded files are served from `/uploads/...`.

---

## Project structure
```
suggestion-portal/
├── backend/
│   ├── server.js          # Express API
│   ├── db.js              # SQLite schema & connection
│   ├── uploads/           # uploaded attachments
│   └── package.json
└── frontend/
    └── src/app/
        ├── app.routes.ts
        ├── suggestion.service.ts
        ├── models.ts
        └── pages/
            ├── home.component.ts
            ├── submit.component.ts        # employee form
            ├── track.component.ts         # status tracking
            ├── admin-dashboard.component.ts
            └── admin-list.component.ts    # view/filter/manage/export
```
