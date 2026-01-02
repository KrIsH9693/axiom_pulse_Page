export default function TableHeader() {
  return (
    <div className="grid grid-cols-5 gap-4 px-4 py-3 text-sm text-zinc-400 border-b border-zinc-800">
      <span>Token</span>
      <span>Price</span>
      <span>24h %</span>
      <span>Volume</span>
      <span>Action</span>
    </div>
  );
}
