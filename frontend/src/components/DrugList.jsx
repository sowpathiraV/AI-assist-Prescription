function DrugList({ drugs }) {
  if (!drugs?.length) {
    return (
      <p className="text-sm text-slate-500">
        No drugs identified from the prescription.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      {drugs.map((drug) => (
        <span
          key={drug.id || drug.name}
          className="rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-900"
        >
          {drug.name}
        </span>
      ))}
    </div>
  );
}

export default DrugList;
