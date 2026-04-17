function FileUpload({ onChange, selectedFile, disabled }) {
  return (
    <label className="block cursor-pointer rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50 px-5 py-5 transition hover:border-blue-400 hover:bg-slate-100">
      <div className="rounded-[1.25rem] border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mx-auto flex h-56 max-w-[280px] items-center justify-center overflow-hidden rounded-lg border border-slate-300 bg-white">
          {selectedFile ? (
            <img
              src={URL.createObjectURL(selectedFile)}
              alt="Prescription preview"
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="px-6 text-center text-sm text-slate-400">
              Prescription preview will appear in here
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700">
            Choose File
          </span>
          <span className="truncate text-sm text-slate-500">
            {selectedFile ? selectedFile.name : "No file selected"}
          </span>
        </div>
      </div>

      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onChange}
        disabled={disabled}
      />
    </label>
  );
}

export default FileUpload;
