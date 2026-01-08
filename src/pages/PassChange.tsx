import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

function getAuthToken(): string | null {
  return localStorage.getItem("auth_token");
}

function normalizeErrorMessage(errBody: any): string {
  const errors = errBody?.errors;
  if (errors && typeof errors === "object") {
    const lines: string[] = [];
    for (const k of Object.keys(errors)) {
      const msgs = Array.isArray(errors[k]) ? errors[k] : [String(errors[k])];
      msgs.forEach((m: string) => lines.push(`${k}: ${m}`));
    }
    if (lines.length) return lines.join("\n");
  }
  if (typeof errBody === "string") return errBody;
  if (errBody?.title) return errBody.title;
  if (errBody?.message) return errBody.message;
  return "Request failed. Please try again.";
}

function looksLikeExpiredToken(res: Response, headersText: string) {
  // Swagger screenshot shows: www-authenticate: Bearer error="invalid_token", error_description="The token expired at ..."
  if (res.status !== 401) return false;
  const h = headersText.toLowerCase();
  return h.includes("invalid_token") || h.includes("token expired") || h.includes("expired");
}

export default function Account() {
  const navigate = useNavigate();

  const API_BASE = "https://localhost:7149";
  const CHANGE_PW_URL = useMemo(() => `${API_BASE}/api/Auth/change-password`, [API_BASE]);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [okMsg, setOkMsg] = useState<string | null>(null);

  const token = getAuthToken();

  const canSubmit =
    !loading &&
    currentPassword.trim().length > 0 &&
    newPassword.trim().length >= 6 &&
    confirmNewPassword.trim().length > 0;

  function hardLogoutToLogin(reason?: string) {
    // “Full extent”: remove auth & force re-auth when token expired
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_email");
    localStorage.removeItem("auth_user");
    if (reason) localStorage.setItem("auth_flash", reason);
    navigate("/login", { replace: true });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setOkMsg(null);

    if (!token) {
      hardLogoutToLogin("Please log in again.");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setErrorMsg("New password and confirmation do not match.");
      return;
    }

    setLoading(true);
    try {
      // API uses query params (like your login)
      const url =
        `${CHANGE_PW_URL}?currentPassword=${encodeURIComponent(currentPassword)}` +
        `&newPassword=${encodeURIComponent(newPassword)}`;

      const res = await fetch(url, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      // read body safely (sometimes empty)
      const text = await res.text();
      let data: any = null;
      try {
        data = text ? JSON.parse(text) : null;
      } catch {
        data = text;
      }

      // detect expired token based on status + auth header
      const wwwAuth = res.headers.get("www-authenticate") ?? "";
      if (looksLikeExpiredToken(res, wwwAuth)) {
        hardLogoutToLogin("Session expired. Please log in again.");
        return;
      }

      if (!res.ok) {
        setErrorMsg(normalizeErrorMessage(data));
        return;
      }

      // success
      setOkMsg("Password updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");

      // Optional (strict mode): force re-login after password change
      // hardLogoutToLogin("Password changed. Please log in again.");
    } catch (err: any) {
      setErrorMsg(err?.message ?? "Network error. Is the API running?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-fluid app-main px-4 py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-9 col-lg-6 col-xl-5">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="auth-card card shadow-sm border-0"
          >
            <div className="card-body p-4">
              <div className="d-flex align-items-center justify-content-between gap-3">
                <div>
                  <div className="fw-black fs-4">Account details</div>
                  <div className="text-muted small">Manage your password.</div>
                </div>
                <Link to="/" className="text-decoration-none small">
                  ← Back
                </Link>
              </div>

              <hr className="my-3" />

              {!token && (
                <div className="alert alert-warning py-2" role="alert">
                  You’re not logged in. <Link to="/login">Log in</Link>
                </div>
              )}

              {errorMsg && (
                <div className="alert alert-danger py-2" role="alert" style={{ whiteSpace: "pre-line" }}>
                  {errorMsg}
                </div>
              )}

              {okMsg && (
                <div className="alert alert-success py-2" role="alert">
                  {okMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="d-grid gap-3">
                <div>
                  <label className="form-label fw-semibold">Current password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Current password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    autoComplete="current-password"
                    disabled={!token || loading}
                  />
                </div>

                <div>
                  <label className="form-label fw-semibold">New password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="New password (min 6 chars)"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    autoComplete="new-password"
                    disabled={!token || loading}
                  />
                  <div className="form-text">Tip: use a passphrase. Old-school, strong, memorable.</div>
                </div>

                <div>
                  <label className="form-label fw-semibold">Confirm new password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Confirm new password"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    autoComplete="new-password"
                    disabled={!token || loading}
                  />
                </div>

                <button type="submit" className="btn btn-dark auth-btn" disabled={!canSubmit || !token}>
                  {loading ? "Updating..." : "Change password"}
                </button>

                <div className="d-flex justify-content-between align-items-center">
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => {
                      setErrorMsg(null);
                      setOkMsg(null);
                      setCurrentPassword("");
                      setNewPassword("");
                      setConfirmNewPassword("");
                    }}
                    disabled={loading}
                  >
                    Clear
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => hardLogoutToLogin("Logged out.")}
                    disabled={loading}
                  >
                    Log out
                  </button>
                </div>
              </form>
            </div>

            <div className="card-footer bg-transparent border-0 px-4 pb-4">
              <div className="text-muted small">
                Endpoint: <code>{CHANGE_PW_URL}</code>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
