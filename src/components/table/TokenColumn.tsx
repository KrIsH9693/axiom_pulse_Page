"use client";

import { Token } from "@/types/token";
import TokenTable from "./TokenTable";

interface Props {
  title: string;
  tokens: Token[];
}

export default function TokenColumn({ title, tokens }: Props) {
  return (
    <div className="flex flex-col border border-zinc-800 rounded-lg overflow-hidden bg-black">
      {/* Column Header */}
      <div className="px-4 py-3 bg-zinc-900 font-semibold text-sm">
        {title}
      </div>

      {/* Scroll Area */}
      <div className="flex-1 overflow-y-auto max-h-[520px]">
        <TokenTable tokens={tokens} />
      </div>
    </div>
  );
}
