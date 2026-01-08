import { getToken } from "./auth.storage.ts";

const API_BASE = "https://localhost:7149";

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

export async function http<T>(
  path: string,
  options?: {
    method?: HttpMethod;
    body?: any;
    headers?: Record<string, string>;
  }
): Promise<{ ok: true; data: T } | { ok: false; status: number; error: any }> {
  const method = options?.method ?? "GET";
  const token = getToken();

  const headers: Record<string, string> = {
    Accept: "application/json",
    ...(options?.headers ?? {}),
  };

  // Only set JSON header if body is not FormData
  const isFormData = typeof FormData !== "undefined" && options?.body instanceof FormData;
  if (options?.body && !isFormData) headers["Content-Type"] = "application/json";

  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: options?.body
      ? isFormData
        ? options.body
        : JSON.stringify(options.body)
      : undefined,
  });

  const text = await res.text();
  let payload: any = null;
  try {
    payload = text ? JSON.parse(text) : null;
  } catch {
    payload = text;
  }

  if (!res.ok) return { ok: false, status: res.status, error: payload };
  return { ok: true, data: payload as T };
}
