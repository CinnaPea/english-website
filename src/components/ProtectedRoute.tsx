import { Navigate, Outlet } from "react-router-dom";
import useAuth from "./AuthContext";

export default function ProtectedRoute() {
  const { isAuthed, booting } = useAuth();

  if (booting) {
    return (
      <div className="container-fluid app-main px-4 py-4">
        <div className="text-muted">Checking session...</div>
      </div>
    );
  }

  if (!isAuthed) return <Navigate to="/login" replace />;
  return <Outlet />;
}
