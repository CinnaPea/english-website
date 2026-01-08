import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "./AuthContext";
import { useEffect, useMemo, useRef, useState } from "react";

function initialsFrom(userEmailOrName: string) {
  const s = (userEmailOrName || "").trim();
  if (!s) return "U";
  // email -> take first letter
  if (s.includes("@")) return s[0].toUpperCase();
  // name -> take initials
  const parts = s.split(/\s+/).filter(Boolean);
  const a = parts[0]?.[0] ?? "U";
  const b = parts[1]?.[0] ?? "";
  return (a + b).toUpperCase();
}

export default function Header() {
  const navigate = useNavigate();
  const { user, isAuthed, logout } = useAuth();

  // dropdown state
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const displayName = useMemo(() => {
    const full = `${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim();
    return full || user?.email || "Student";
  }, [user]);

  const displayEmail = user?.email ?? "";

  const avatarUrl = user?.avatar && user.avatar.trim() ? user.avatar : null;
  const initials = initialsFrom(displayName || displayEmail);

  // TODO: replace with real API later (owned courses)
  const myCoursesCount = 0;

  function handleLogout() {
    logout();
    setOpen(false);
    navigate("/", { replace: true });
  }

  // close on outside click + Esc
  useEffect(() => {
    function onDocMouseDown(e: MouseEvent) {
      if (!open) return;
      const el = menuRef.current;
      if (!el) return;
      if (!el.contains(e.target as Node)) setOpen(false);
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocMouseDown);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocMouseDown);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  return (
    <header className="app-header bg-white border-bottom">
      <div className="container-fluid h-100 d-flex align-items-center justify-content-between px-4">
        <div className="d-flex align-items-center gap-3">
          <div className="d-flex flex-column lh-1">
            <strong className="fs-5">English Center</strong>
            <small className="text-muted">Study smarter. Score higher.</small>
          </div>
        </div>

        <nav className="d-none d-md-flex gap-4 align-items-center">
          <NavLink className="text-decoration-none text-reset fw-semibold" to="/">Home</NavLink>
          <NavLink className="text-decoration-none text-reset fw-semibold" to="/courses">Courses</NavLink>
          <NavLink className="text-decoration-none text-reset fw-semibold" to="/my-courses">My Courses</NavLink>
          <NavLink className="text-decoration-none text-reset fw-semibold" to="/contact">Contact</NavLink>
        </nav>

        <div className="d-flex align-items-center gap-2">
          {isAuthed ? (
            <div className="profile-menu" ref={menuRef}>
              {/* Avatar trigger */}
              <button
                type="button"
                className="profile-trigger"
                aria-haspopup="menu"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
              >
                {avatarUrl ? (
                  <img src={avatarUrl} alt="User avatar" className="profile-avatar-img" />
                ) : (
                  <span className="profile-avatar-fallback">{initials}</span>
                )}
              </button>

              {/* Dropdown panel */}
              {open && (
                <div className="profile-panel" role="menu">
                  <div className="profile-panel-top">
                    <div className="profile-avatar-lg">
                      {avatarUrl ? (
                        <img src={avatarUrl} alt="User avatar" className="profile-avatar-img-lg" />
                      ) : (
                        <span className="profile-avatar-fallback-lg">{initials}</span>
                      )}
                    </div>

                    <div className="profile-name">{displayName}</div>
                    {displayEmail && <div className="profile-email">{displayEmail}</div>}
                  </div>

                  <div className="profile-metrics">
                    <div className="profile-metric">
                      <div className="metric-label">My courses</div>
                      <div className="metric-value">{myCoursesCount}</div>
                    </div>
                  </div>

                  <div className="profile-actions">
                    <Link to="/my-courses" className="profile-action" onClick={() => setOpen(false)}>
                      My courses
                    </Link>
                    <Link to="/account" className="profile-action" onClick={() => setOpen(false)}>
                      Account details
                    </Link>
                    <button type="button" className="profile-action danger" onClick={handleLogout}>
                      Log out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link className="header-auth" to="/signup">Sign up</Link>
              <Link to="/login" className="header-auth header-auth-primary">Log in</Link>
            </>
          )}

          <button
            className="btn btn-outline-secondary d-md-none header-burger"
            type="button"
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
