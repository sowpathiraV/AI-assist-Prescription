import { Link, NavLink, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Navbar({ isSidebarOpen = true, onSidebarToggle }) {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    [
      "rounded-full px-4 py-2 text-sm font-semibold transition",
      isActive
        ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20"
        : "text-slate-600 hover:bg-white/80 hover:text-slate-900",
    ].join(" ");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (isAuthenticated) {
    return (
      <aside
        className={[
          "hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:flex-col lg:border-r lg:border-slate-200 lg:bg-[#111827] lg:transition-[width] lg:duration-300",
          isSidebarOpen ? "lg:w-72" : "lg:w-24",
        ].join(" ")}
      >
        <div className="flex h-full flex-col p-5 text-white">
          <div className="flex items-start justify-between gap-3">
            <div className={isSidebarOpen ? "block" : "hidden"}>
              <p className="text-xs uppercase tracking-[0.18em] text-sky-300">
                AI Prescription
              </p>
              <h1 className="mt-2 text-xl font-semibold text-white">
                Dashboard
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                Signed in as {user?.name || "User"}
              </p>
            </div>
            <button
              type="button"
              onClick={onSidebarToggle}
              className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200 transition hover:bg-slate-800"
              aria-label={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            >
              {isSidebarOpen ? "<" : ">"}
            </button>
          </div>

          <nav className="mt-8 flex flex-col gap-2">
            <NavLink
              to="/upload"
              className={({ isActive }) =>
                [
                  "rounded-xl px-4 py-3 text-sm transition",
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-900/30"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white",
                ].join(" ")
              }
            >
              {isSidebarOpen ? "Upload" : "U"}
            </NavLink>
            <NavLink
              to="/history"
              className={({ isActive }) =>
                [
                  "rounded-xl px-4 py-3 text-sm transition",
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-900/30"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white",
                ].join(" ")
              }
            >
              {isSidebarOpen ? "History" : "H"}
            </NavLink>
          </nav>

          <div className="mt-auto border-t border-slate-800 pt-5">
            <button
              type="button"
              onClick={handleLogout}
              className={[
                "w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-200 transition hover:bg-slate-800",
                isSidebarOpen ? "text-left" : "text-center",
              ].join(" ")}
            >
              {isSidebarOpen ? "Logout" : "L"}
            </button>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <header className="sticky top-0 z-10 border-b border-sky-100 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Link to="/" className="max-w-xl">
          <span className="block text-xs font-semibold uppercase tracking-[0.32em] text-cyan-700">
            Prescription Intelligence
          </span>
          <span className="mt-1 block text-3xl font-bold tracking-tight text-slate-950">
            AI Prescription Digitizer
          </span>
        </Link>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
          <nav className="flex items-center gap-2 rounded-full bg-sky-50 p-1.5">
            <NavLink to="/login" className={navLinkClass}>
              Login
            </NavLink>
            <NavLink to="/register" className={navLinkClass}>
              Register
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
