export interface DashboardCategoryExpense {
  categoryId: string;
  categoryName: string;
  totalExpenses: string;
}

export interface DashboardResponse {
  currentBalance: string;
  totalIncome: string;
  totalExpenses: string;
  topExpenseCategories: DashboardCategoryExpense[];
}

export interface DashboardFilters {
  startDate?: string;
  endDate?: string;
}
