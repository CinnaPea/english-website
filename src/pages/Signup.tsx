import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { signup, normalizeError } from "../components/auth.api";
import  useAuth from "../components/AuthContext";

export default function Signup() {
  const navigate = useNavigate();
  const { setSession } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    phoneNumber: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const canSubmit =
    form.email.trim() && form.password.trim() && form.firstName.trim() && form.lastName.trim() && !loading;

  function update<K extends keyof typeof form>(key: K, val: string) {
    setForm((s) => ({ ...s, [key]: val }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    const res = await signup({
      email: form.email.trim(),
      password: form.password,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      phoneNumber: form.phoneNumber.trim(),
    });

    setLoading(false);

    if (!res.ok) {
      setErrorMsg(normalizeError(res.error));
      return;
    }

    setSession(res.data);
    navigate("/", { replace: true });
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
              <div className="fw-bold fs-4 mb-1">Create account</div>
              <div className="text-muted small">Join and access your courses.</div>

              <hr className="my-3" />

              {errorMsg && (
                <div className="alert alert-danger py-2" role="alert" style={{ whiteSpace: "pre-line" }}>
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="row g-3">
                <div className="col-12">
                  <label className="form-label fw-semibold">Email</label>
                  <input className="form-control" value={form.email} onChange={(e) => update("email", e.target.value)} />
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Password</label>
                  <input type="password" className="form-control" value={form.password} onChange={(e) => update("password", e.target.value)} />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">First name</label>
                  <input className="form-control" value={form.firstName} onChange={(e) => update("firstName", e.target.value)} />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Last name</label>
                  <input className="form-control" value={form.lastName} onChange={(e) => update("lastName", e.target.value)} />
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Phone number</label>
                  <input className="form-control" value={form.phoneNumber} onChange={(e) => update("phoneNumber", e.target.value)} />
                </div>

                <div className="col-12 d-grid">
                  <button className="btn btn-primary auth-btn" disabled={!canSubmit}>
                    {loading ? "Creating..." : "Sign up"}
                  </button>
                </div>

                <div className="col-12 d-flex justify-content-between">
                  <Link to="/" className="text-decoration-none small">← Back</Link>
                  <Link to="/login" className="text-decoration-none small">Already have an account?</Link>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
