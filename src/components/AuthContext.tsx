import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Me, LoginResponse } from "./auth.type";
import { clearAuthStorage, getStoredUser, getToken, setStoredUser, setToken } from "./auth.storage";
import { me } from "./auth.api";

type AuthState = {
  user: Me | null;
  token: string | null;
  booting: boolean; // app is checking token validity
  isAuthed: boolean;
  setSession: (session: LoginResponse) => void;
  logout: () => void;
  refreshMe: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Me | null>(() => getStoredUser());
  const [token, setTokenState] = useState<string | null>(() => getToken());
  const [booting, setBooting] = useState(true);

  const isAuthed = !!token;

  function setSession(session: LoginResponse) {
    setToken(session.token);
    setTokenState(session.token);

    setStoredUser(session.user);
    setUser(session.user);
  }

  function logout() {
    clearAuthStorage();
    setUser(null);
    setTokenState(null);
  }

  async function refreshMe() {
    if (!getToken()) return;
    const res = await me();
    if (res.ok) {
      setStoredUser(res.data);
      setUser(res.data);
    } else {
      // Token invalid/expired -> hard logout
      if (res.status === 401 || res.status === 403) logout();
    }
  }

  // Boot-time verification: if token exists, confirm with /me
  useEffect(() => {
    (async () => {
      try {
        if (getToken()) {
          await refreshMe();
        }
      } finally {
        setBooting(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo<AuthState>(
    () => ({ user, token, booting, isAuthed, setSession, logout, refreshMe }),
    [user, token, booting, isAuthed]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
