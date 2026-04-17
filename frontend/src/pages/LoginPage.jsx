import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api/client";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);
      const response = await api.post("/auth/login", form);
      login(response.data.token, response.data.user);
      navigate("/upload");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 shadow-[0_24px_80px_rgba(15,23,42,0.10)] lg:grid-cols-[1fr_0.95fr]">
      <div className="bg-slate-950 px-8 py-10 text-white">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">Member Access</p>
        <h1 className="mt-4 text-4xl font-bold leading-tight">Review prescriptions in a cleaner workspace</h1>
        <p className="mt-4 text-sm leading-7 text-slate-300">
          Sign in to upload files, inspect extracted text, and revisit previous checks in one place.
        </p>
      </div>
      <div className="p-8">
      <h1 className="text-3xl font-bold text-slate-950">Welcome back</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Sign in to continue with prescription analysis.
      </p>
      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email address"
          value={form.email}
          onChange={handleChange}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 focus:bg-white"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 focus:bg-white"
        />
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-600 disabled:opacity-70"
        >
          {loading ? "Signing In..." : "Login"}
        </button>
      </form>
      <p className="mt-6 text-sm text-slate-600">
        Need an account?{" "}
        <Link to="/register" className="font-semibold text-cyan-700 hover:text-cyan-800">
          Register here
        </Link>
      </p>
      </div>
    </section>
  );
}

export default LoginPage;
