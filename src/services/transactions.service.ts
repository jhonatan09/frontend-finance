import api from "./api";

import type {
  CreateTransactionData,
  Transaction,
  TransactionFilters,
  TransactionListResponse,
  UpdateTransactionData,
} from "../types/transaction";

export async function getTransactions(
  filters: TransactionFilters,
): Promise<TransactionListResponse> {
  const response = await api.get<TransactionListResponse>("/transactions", {
    params: filters,
  });

  return response.data;
}

export async function getTransactionById(id: string): Promise<Transaction> {
  const response = await api.get<Transaction>(`/transactions/${id}`);

  return response.data;
}

export async function createTransaction(
  data: CreateTransactionData,
): Promise<Transaction> {
  const response = await api.post<Transaction>("/transactions", data);

  return response.data;
}

export async function updateTransaction(
  id: string,
  data: UpdateTransactionData,
): Promise<Transaction> {
  const response = await api.patch<Transaction>(`/transactions/${id}`, data);

  return response.data;
}

export async function deleteTransaction(id: string): Promise<void> {
  await api.delete(`/transactions/${id}`);
}
