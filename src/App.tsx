import "./App.css";
import "./Header.css";
import "./Footer.css";
import "./Home.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./components/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Layout from "./components/layout";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PassChange from "./pages/PassChange";
import MyCourses from "./pages/MyCourse";
// import MyCourses from "./pages/MyCourses"; // student-only example

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/account" element={<PassChange />} />
            <Route path="/my-courses" element={<MyCourses />} />
            {/* Protected section */}
            <Route element={<ProtectedRoute />}>
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

