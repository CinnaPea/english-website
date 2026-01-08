import Header from "./header";
import Footer from "./footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <Header />
      <div className="app-main">
        <Outlet />
      </div>
      <Footer />
    </>
  );
}
