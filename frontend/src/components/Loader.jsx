function Loader({ message = "Processing......" }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-cyan-100 border-t-cyan-500" />
      <p className="text-sm font-medium text-slate-600">{message}</p>
    </div>
  );
}
export default Loader;
