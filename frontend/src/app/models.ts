export interface Suggestion {
  id: number;
  employeeId?: string | null;
  employeeName?: string | null;
  branchName?: string | null;
  department?: string | null;
  category: string;
  title: string;
  details: string;
  attachment?: string | null;
  isAnonymous: boolean;
  status: string;
  reviewer?: string | null;
  remarks?: string | null;
  scoreCostSaving?: number | null;
  scoreProcessImprovement?: number | null;
  scoreCustomerExperience?: number | null;
  scoreComplianceImprovement?: number | null;
  totalScore?: number | null;
  rewardAmount?: number | null;
  scoredAt?: string | null;
  submissionDate: string;
  updatedAt: string;
}

export interface ScoreCriterion {
  key: string;
  label: string;
}

export interface RewardTier {
  min: number;
  max: number;
  reward: number;
}

export interface Meta {
  categories: string[];
  statuses: string[];
  scoreCriteria: ScoreCriterion[];
  maxPerCriterion: number;
  rewardTiers: RewardTier[];
}

export interface ScorePatch {
  scoreCostSaving?: number;
  scoreProcessImprovement?: number;
  scoreCustomerExperience?: number;
  scoreComplianceImprovement?: number;
}

export interface MonthlyReport {
  month: string;
  total: number;
  byBranch: { branch: string; c: number }[];
  byDepartment: { department: string; c: number }[];
  implemented: Suggestion[];
  bestEmployeeIdea: Suggestion | null;
  totalRewards: number;
}

export interface Stats {
  total: number;
  byStatus: Record<string, number>;
  byCategory: { category: string; c: number }[];
  byDepartment: { department: string; c: number }[];
}

export interface SuggestionFilter {
  branch?: string;
  department?: string;
  status?: string;
  category?: string;
  employeeId?: string;
  search?: string;
}
