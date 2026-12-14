"use client";

import { useQuery } from "@tanstack/react-query";
import type { AxiosRequestConfig } from "axios";
import { apiClient } from "./client";

export function useApiQuery<TData>(
  queryKey: readonly unknown[],
  endpoint: string,
  config?: AxiosRequestConfig,
) {
  return useQuery<TData>({
    queryKey,
    queryFn: async () => {
      const response = await apiClient.get<TData>(endpoint, config);
      return response.data;
    },
  });
}
