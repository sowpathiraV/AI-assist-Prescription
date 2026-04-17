import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";
import HistoryPage from "./pages/HistoryPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ResultsPage from "./pages/ResultsPage";
import UploadPage from "./pages/UploadPage";

function App() {
  const { token } = useAuth();
  const isAuthenticated = Boolean(token);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        isSidebarOpen={sidebarOpen}
        onSidebarToggle={() => setSidebarOpen((current) => !current)}
      />
      <main
        className={[
          "px-4 py-6 transition-[margin] duration-300 sm:px-6 lg:px-8",
          isAuthenticated ? (sidebarOpen ? "lg:ml-72" : "lg:ml-24") : "mx-auto max-w-6xl"
        ].join(" ")}
      >
        <Routes>
          <Route path="/" element={<Navigate to={token ? "/upload" : "/login"} replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/upload"
            element={
              <ProtectedRoute>
                <UploadPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/results/:id"
            element={
              <ProtectedRoute>
                <ResultsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <HistoryPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
