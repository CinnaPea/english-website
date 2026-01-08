import type { Me } from "./auth.type";

const KEY_TOKEN = "auth_token";
const KEY_USER = "auth_user";

export function getToken(): string | null {
  return localStorage.getItem(KEY_TOKEN);
}

export function setToken(token: string) {
  localStorage.setItem(KEY_TOKEN, token);
}

export function clearToken() {
  localStorage.removeItem(KEY_TOKEN);
}

export function getStoredUser(): Me | null {
  const raw = localStorage.getItem(KEY_USER);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Me;
  } catch {
    return null;
  }
}

export function setStoredUser(user: Me) {
  localStorage.setItem(KEY_USER, JSON.stringify(user));
}

export function clearStoredUser() {
  localStorage.removeItem(KEY_USER);
}

export function clearAuthStorage() {
  clearToken();
  clearStoredUser();
}
