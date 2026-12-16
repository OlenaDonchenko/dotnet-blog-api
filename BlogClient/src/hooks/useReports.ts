import { useQuery } from "@tanstack/react-query";
import { reportsApi } from "../api/reports";

export function useReport(from: string, to: string) {
  return useQuery({
    queryKey: ["reports", "range", from, to],
    queryFn: () => reportsApi.getReport(from, to),
    enabled: !!from && !!to && from <= to,
  });
}

export function useDailyReport(date: string) {
  return useQuery({
    queryKey: ["reports", "daily", date],
    queryFn: () => reportsApi.getDaily(date),
    enabled: !!date,
  });
}