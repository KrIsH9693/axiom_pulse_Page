"use client";


export default function TokenIcon({ symbol }: { symbol: string }) {
  return (
    <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center text-xs font-bold">
      {symbol.slice(0, 2)}
    </div>
  );
}
