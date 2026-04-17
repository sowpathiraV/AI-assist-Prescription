import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api/client";
import { useAuth } from "../context/AuthContext";

function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password) {
      setError("All fields are required.");
      return;
    }

    try {
      setLoading(true);
      const response = await api.post("/auth/register", form);
      login(response.data.token, response.data.user);
      navigate("/upload");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 shadow-[0_24px_80px_rgba(15,23,42,0.10)] lg:grid-cols-[0.95fr_1fr]">
      <div className="bg-gradient-to-br from-cyan-500 via-sky-500 to-blue-600 px-8 py-10 text-white">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-100">New Registration</p>
        <h1 className="mt-4 text-4xl font-bold leading-tight">Create a secure workspace for prescription review</h1>
        <p className="mt-4 text-sm leading-7 text-cyan-50/90">
          Register once to upload files, keep results in history, and return to previous interaction checks.
        </p>
      </div>
      <div className="p-8">
      <h1 className="text-3xl font-bold text-slate-950">Create account</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Set up secure access for prescription processing and history tracking.
      </p>
      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full name"
          value={form.name}
          onChange={handleChange}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-500 focus:bg-white"
        />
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
        <p className="text-xs text-slate-500">
          Use at least 8 characters with upper/lowercase letters and a number.
        </p>
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-600 disabled:opacity-70"
        >
          {loading ? "Creating Account..." : "Register"}
        </button>
      </form>
      <p className="mt-6 text-sm text-slate-600">
        Already registered?{" "}
        <Link to="/login" className="font-semibold text-cyan-700 hover:text-cyan-800">
          Login here
        </Link>
      </p>
      </div>
    </section>
  );
}

export default RegisterPage;
