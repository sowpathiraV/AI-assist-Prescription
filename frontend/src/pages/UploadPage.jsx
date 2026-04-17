import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/client";
import FileUpload from "../components/FileUpload";
import Loader from "../components/Loader";

const dashboardCards = [
  { title: "Accuracy", value: "N/A", tone: "from-blue-600 to-blue-500" },
  { title: "Safe or Not", value: "N/A", tone: "from-emerald-500 to-teal-500" }
];

function UploadPage() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    setError("");
    if (!file) {
      setSelectedFile(null);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be 5 MB or less.");
      return;
    }
    setSelectedFile(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!selectedFile) {
      setError("Please select a prescription image.");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await api.post("/prescription/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      navigate(`/results/${response.data.prescription.id}`, {
        state: {
          result: response.data
        }
      });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to process the prescription.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="grid gap-5 lg:grid-cols-[1.15fr_0.95fr]">
      <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-4xl font-normal tracking-tight text-slate-900">Upload & Analyze</h1>
        <p className="mt-2 text-sm text-slate-500">
          Upload a handwritten prescription image and analyze it instantly.
        </p>

        <form className="mt-6" onSubmit={handleSubmit}>
          <FileUpload
            selectedFile={selectedFile}
            onChange={handleFileChange}
            disabled={loading}
          />

          {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:from-blue-700 hover:to-sky-600 disabled:opacity-70"
          >
            {loading ? "Analyzing..." : "Analyze Prescription"}
          </button>
        </form>

        <p className="mt-4 text-xs text-slate-400">
          Tip: For best results, capture the prescription in good lighting and avoid shadows.
        </p>
      </div>

      <div className="grid gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          {dashboardCards.map((card) => (
            <div
              key={card.title}
              className={`rounded-[1.25rem] bg-gradient-to-r ${card.tone} p-5 text-white shadow-sm`}
            >
              <p className="text-xs font-normal uppercase tracking-[0.16em] text-white/85">
                {card.title}
              </p>
              <p className="mt-3 text-4xl font-normal">{card.value}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:col-span-1">
            <h2 className="text-base font-normal text-slate-800">Extracted Text</h2>
            <div className="mt-4 min-h-40 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
              {selectedFile ? "0.1" : "No text extracted yet."}
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-400">
              Accuracy is unavailable for this file until analysis completes.
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:col-span-1">
            <h2 className="text-base font-normal text-slate-800">Detected Medicines & Dosages</h2>
            <div className="mt-4 min-h-40 text-sm text-slate-400">
              No medicines detected.
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-normal text-slate-800">Interaction Analysis</h2>
            <p className="mt-4 text-sm text-slate-500">No known interactions found.</p>
            <div className="mt-6 flex items-center justify-between gap-3">
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                Safe
              </span>
              <button
                type="button"
                className="rounded-xl bg-slate-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Download Medical Report (PDF)
              </button>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-normal text-slate-800">Safety Recommendations</h2>
            <p className="mt-4 text-sm leading-6 text-slate-500">
              1. No medicines were detected. Please verify the prescription image or edit the
              extracted text after analysis.
            </p>
          </div>
        </div>
      </div>

      {loading ? <Loader message="Analyzing prescription image and checking interactions..." /> : null}
    </section>
  );
}

export default UploadPage;
