import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../api/client";
import Loader from "../components/Loader";

function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchHistory() {
      try {
        setLoading(true);
        const response = await api.get("/prescription/history");
        setHistory(response.data.history || []);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to fetch history.");
      } finally {
        setLoading(false);
      }
    }

    fetchHistory();
  }, []);

  if (loading) {
    return <Loader message="Loading prescription history..." />;
  }

  if (error) {
    return <p className="rounded-[1.5rem] border border-red-200 bg-red-50 p-6 text-red-900 shadow-lg shadow-red-100/50">{error}</p>;
  }

  return (
    <section className="rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.10)]">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-700">History</p>
      <h1 className="mt-3 text-3xl font-bold text-slate-950">Processing History</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Review previous prescriptions, extracted medicines, and analysis timestamps.
      </p>
      <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-slate-100">
        <table className="min-w-full divide-y divide-slate-100">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                File
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Drugs
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Date
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {history.length ? (
              history.map((item) => (
                <tr key={item.id} className="align-top">
                  <td className="px-4 py-4 text-sm text-slate-800">{item.original_filename}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {item.drugs?.length ? item.drugs.map((drug) => drug.name).join(", ") : "None"}
                  </td>
                  <td className="px-4 py-4 text-sm font-medium capitalize text-slate-900">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {new Date(item.created_at).toLocaleString()}
                  </td>
                  <td className="px-4 py-4 text-sm">
                    <Link
                      className="font-semibold text-cyan-700 hover:text-cyan-800"
                      to={`/results/${item.id}`}
                    >
                      View result
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-sm text-slate-500">
                  No processed prescriptions yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default HistoryPage;
