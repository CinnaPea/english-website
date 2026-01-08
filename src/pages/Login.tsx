import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { login, normalizeError } from "../components/auth.api";
import useAuth from "../components/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { setSession } = useAuth();

  const API_BASE = "https://localhost:7149";
  const LOGIN_URL = useMemo(() => `${API_BASE}/api/Auth/login`, [API_BASE]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const canSubmit = email.trim() && password.trim() && !loading;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const res = await login(email, password);
      if (!res.ok) {
        setErrorMsg(normalizeError(res.error));
        return;
      }

      // ✅ this stores token + user, updates header instantly
      setSession(res.data);

      navigate("/", { replace: true });
    } catch (err: any) {
      setErrorMsg(err?.message ?? "Network error.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-fluid app-main px-4 py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5 col-xl-4">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="auth-card card shadow-sm border-0"
          >
            <div className="card-body p-4">
              <div className="d-flex align-items-center gap-3 mb-2">
                <div className="auth-mark">EC</div>
                <div className="lh-1">
                  <div className="fw-bold fs-5">Welcome back</div>
                </div>
              </div>

              <hr className="my-3" />

              {errorMsg && (
                <div className="alert alert-danger py-2" role="alert" style={{ whiteSpace: "pre-line" }}>
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="d-grid gap-3">
                <div>
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                  />
                </div>

                <div>
                  <label className="form-label fw-semibold">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                  />
                </div>

                <button type="submit" className="btn btn-primary auth-btn" disabled={!canSubmit}>
                  {loading ? "Signing in..." : "Log in"}
                </button>

                <div className="d-flex justify-content-between align-items-center">
                  <Link to="/" className="text-decoration-none small">← Back to home</Link>
                  <a href="#" className="text-decoration-none small">Forgot password?</a>
                </div>
              </form>
            </div>

            <div className="card-footer bg-transparent border-0 px-4 pb-4">
              <div className="text-muted small">
                No account? <Link className="text-decoration-none" to="/signup">Sign up</Link>
              </div>
            </div>
          </motion.div>

          <div className="text-center text-muted small mt-3">
            API: <code>{LOGIN_URL}</code>
          </div>
        </div>
      </div>
    </div>
  );
}
