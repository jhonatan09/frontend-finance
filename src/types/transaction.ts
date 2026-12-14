export type TransactionType = "INCOME" | "EXPENSE";

export interface Transaction {
  id: string;
  description: string;
  amount: string;
  categoryId: string;
  date: string;
  type: TransactionType;
  userId: string;
}

export interface CreateTransactionData {
  description: string;
  amount: number;
  categoryId: string;
  date: string;
  type: TransactionType;
}

export type UpdateTransactionData = Partial<CreateTransactionData>;

export interface TransactionFilters {
  page?: number;
  limit?: number;
  type?: TransactionType;
  categoryId?: string;
  startDate?: string;
  endDate?: string;
}

export interface TransactionPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface TransactionListResponse {
  data: Transaction[];
  meta: TransactionPagination;
}
