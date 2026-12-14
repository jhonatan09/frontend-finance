import api from "./api";

import type { DashboardFilters, DashboardResponse } from "../types/dashboard";

export async function getDashboard(
  filters?: DashboardFilters,
): Promise<DashboardResponse> {
  const response = await api.get<DashboardResponse>("/transactions/dashboard", {
    params: filters,
  });

  return response.data;
}
