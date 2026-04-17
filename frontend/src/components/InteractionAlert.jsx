function severityClasses(severity) {
  switch (severity) {
    case "high":
      return "border-red-200 bg-red-50 text-red-900";
    case "moderate":
      return "border-amber-200 bg-amber-50 text-amber-900";
    default:
      return "border-sky-200 bg-sky-50 text-sky-900";
  }
}

function InteractionAlert({ interactions }) {
  if (!interactions?.length) {
    return (
      <div className="rounded-[1.75rem] border border-white/70 bg-white/90 p-6 shadow-xl shadow-slate-200/60">
        <h3 className="text-lg font-semibold text-slate-900">
          Interaction Check
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          No known interactions were found in the current result set.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-[1.75rem] border border-white/70 bg-white/90 p-6 shadow-xl shadow-slate-200/60">
      <h3 className="text-lg font-semibold text-slate-900">
        Interaction Alerts
      </h3>
      <div className="mt-4 space-y-3">
        {interactions.map((interaction, index) => (
          <div
            key={`${interaction.drug_a}-${interaction.drug_b}-${index}`}
            className={`rounded-2xl border p-4 ${severityClasses(interaction.severity)}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold">
                {interaction.drug_a} + {interaction.drug_b}
              </p>
              <span className="rounded-full border border-current px-3 py-1 text-xs font-bold uppercase tracking-[0.12em]">
                {interaction.severity}
              </span>
            </div>
            <p className="mt-2 text-sm">{interaction.description}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.12em] opacity-80">
              Source: {interaction.source}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default InteractionAlert;
