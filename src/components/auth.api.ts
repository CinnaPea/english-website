import type { LoginResponse, Me, SignupPayload } from "./auth.type";
import { http } from "./http";

export function normalizeError(errBody: any): string {
  const errors = errBody?.errors;
  if (errors && typeof errors === "object") {
    const lines: string[] = [];
    for (const k of Object.keys(errors)) {
      const msgs = Array.isArray(errors[k]) ? errors[k] : [String(errors[k])];
      msgs.forEach((m) => lines.push(`${k}: ${m}`));
    }
    if (lines.length) return lines.join("\n");
  }
  if (typeof errBody === "string") return errBody;
  if (errBody?.title) return errBody.title;
  if (errBody?.message) return errBody.message;
  return "Request failed.";
}

// IMPORTANT: your Swagger showed query params
export async function login(email: string, password: string) {
  const url = `/api/Auth/login?email=${encodeURIComponent(email.trim())}&password=${encodeURIComponent(password)}`;
  return http<LoginResponse>(url, { method: "POST" });
}

export async function signup(payload: SignupPayload) {
  // adjust endpoint if your backend uses /api/Auth/register
  return http<LoginResponse>("/api/Auth/register", { method: "POST", body: payload });
}

export async function me() {
  return http<Me>("/api/Auth/me", { method: "GET" });
}
