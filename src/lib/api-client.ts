import type { ApiResponse } from "@/types/api.types";

const BASE_URL = "/api";

/**
 * Typed GET request wrapper.
 * Automatically parses JSON and returns ApiResponse<T>.
 */
export async function apiGet<T>(
  endpoint: string,
  params?: Record<string, string | number | undefined>
): Promise<ApiResponse<T>> {
  const url = new URL(`${BASE_URL}${endpoint}`, window.location.origin);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
  }

  const response = await fetch(url.toString());
  return response.json() as Promise<ApiResponse<T>>;
}

/**
 * Typed POST request wrapper.
 * Sends JSON body and returns ApiResponse<T>.
 */
export async function apiPost<T>(
  endpoint: string,
  body: unknown
): Promise<ApiResponse<T>> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return response.json() as Promise<ApiResponse<T>>;
}
