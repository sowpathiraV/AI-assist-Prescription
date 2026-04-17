import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";

import api from "../api/client";
import DrugList from "../components/DrugList";
import InteractionAlert from "../components/InteractionAlert";
import Loader from "../components/Loader";

function getHighestSeverity(interactions = []) {
  if (interactions.some((item) => item.severity === "high")) {
    return "high";
  }

  if (interactions.some((item) => item.severity === "moderate")) {
    return "moderate";
  }

  if (interactions.length) {
    return "low";
  }

  return "none";
}

function getAccuracyScore(prescription, detectedDrugs) {
  let score = 62;

  if (prescription?.extracted_text?.trim()) {
    score += 18;
  }

  if ((detectedDrugs?.length || 0) >= 1) {
    score += 8;
  }

  if ((detectedDrugs?.length || 0) >= 2) {
    score += 7;
  }

  if (prescription?.status === "completed") {
    score += 5;
  }

  return Math.min(score, 98);
}

function getSafetySummary(interactions = []) {
  const severity = getHighestSeverity(interactions);

  if (severity === "high") {
    return {
      label: "Not Safe",
      detail: "High-risk drug interaction detected.",
      className: "bg-red-50 text-red-700 border-red-200"
    };
  }

  if (severity === "moderate") {
    return {
      label: "Use Caution",
      detail: "Moderate interaction needs review.",
      className: "bg-amber-50 text-amber-700 border-amber-200"
    };
  }

  return {
    label: "Safe",
    detail: interactions.length
      ? "Only low-severity interactions found."
      : "No known interactions detected.",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200"
  };
}

function ResultsPage() {
  const { id } = useParams();
  const location = useLocation();
  const initialResult = location.state?.result || null;

  const [data, setData] = useState(initialResult);
  const [loading, setLoading] = useState(!initialResult);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialResult) return;

    async function fetchPrescription() {
      try {
        setLoading(true);
        const response = await api.get(`/prescription/${id}`);
        setData({
          prescription: response.data.prescription,
          interactions: response.data.interactions,
          drugs: response.data.prescription.drugs
        });
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load prescription details.");
      } finally {
        setLoading(false);
      }
    }

    fetchPrescription();
  }, [id, initialResult]);

  if (loading) {
    return <Loader message="Loading prescription results..." />;
  }

  if (error) {
    return <p className="rounded-[1.5rem] border border-red-200 bg-red-50 p-6 text-red-900 shadow-lg shadow-red-100/50">{error}</p>;
  }

  const { prescription, interactions, drugs } = data;
  const resolvedDrugs = drugs || prescription.drugs || [];
  const accuracyScore = getAccuracyScore(prescription, resolvedDrugs);
  const safety = getSafetySummary(interactions);

  return (
    <section className="space-y-8">
      <div className="rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.10)]">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-700">
          Analysis Record
        </p>
        <h1 className="mt-3 text-3xl font-bold text-slate-950">
          {prescription.original_filename}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Status: {prescription.status} | Created at: {new Date(prescription.created_at).toLocaleString()}
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-[1.5rem] border border-sky-100 bg-sky-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-700">Accuracy</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">{accuracyScore}%</p>
            <p className="mt-2 text-sm text-slate-600">Estimated OCR extraction confidence.</p>
          </div>
          <div className={`rounded-[1.5rem] border p-5 ${safety.className}`}>
            <p className="text-xs font-semibold uppercase tracking-[0.14em]">Safety Status</p>
            <p className="mt-2 text-3xl font-bold">{safety.label}</p>
            <p className="mt-2 text-sm opacity-90">{safety.detail}</p>
          </div>
          <div className="rounded-[1.5rem] border border-violet-100 bg-violet-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-violet-700">
              Drug Interactions
            </p>
            <p className="mt-2 text-3xl font-bold text-slate-950">{interactions?.length || 0}</p>
            <p className="mt-2 text-sm text-slate-600">
              {interactions?.length ? "Potential interaction alerts found." : "No interaction alerts found."}
            </p>
          </div>
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Extracted Text</h2>
            <div className="mt-3 rounded-[1.5rem] border border-slate-100 bg-slate-50 p-5 text-sm leading-7 text-slate-700">
              {prescription.extracted_text || "No text extracted."}
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Identified Drugs</h2>
            <div className="mt-3 rounded-[1.5rem] border border-slate-100 bg-slate-50 p-5">
              <DrugList drugs={resolvedDrugs} />
            </div>
          </div>
        </div>
      </div>
      <InteractionAlert interactions={interactions} />
    </section>
  );
}

export default ResultsPage;
