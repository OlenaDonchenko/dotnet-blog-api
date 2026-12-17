import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function MainLayout() {
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  return (
    <div className="flex min-h-screen flex-col">

      <Header />

      {!isHomePage && (
        <div
          aria-hidden="true"
          className="h-[1.5px] w-full bg-gradient-to-r from-[#241644] via-[#a05be9] to-[#241644] opacity-70"
        />
      )}

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />

    </div>
  );
}