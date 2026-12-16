import { apiClient } from "./client";
import type {
  Report,
  DailyStatistics,
} from "../types/report";

export const reportsApi = {
  getReport: (from: string, to: string) => {
    const params = new URLSearchParams({ from, to });

    return apiClient<Report>(`/reports?${params}`);
  },

  getDaily: (date: string) => {
    const params = new URLSearchParams({ date });

    return apiClient<DailyStatistics>(
      `/reports/daily?${params}`
    );
  },
};