"use client";

import { useMutation } from "@tanstack/react-query";
import type { AxiosRequestConfig } from "axios";
import { apiClient } from "./client";

type MutationMethod = "post" | "put" | "patch" | "delete";

export function useApiMutation<TData, TVariables>(
  endpoint: string,
  method: MutationMethod = "post",
  config?: AxiosRequestConfig,
) {
  return useMutation<TData, Error, TVariables>({
    mutationFn: async (variables) => {
      const response = await apiClient.request<TData>({
        ...config,
        url: endpoint,
        method,
        data: variables,
      });
      return response.data;
    },
  });
}
