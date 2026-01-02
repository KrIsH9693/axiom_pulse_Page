"use client";

import { Token } from "@/types/token";
import TokenColumn from "./TokenColumn";

interface Props {
  tokens: Token[];
}

export default function TokenTabs({ tokens }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <TokenColumn
        title="New Pairs"
        tokens={tokens.filter((t) => t.category === "new")}
      />

      <TokenColumn
        title="Final Stretch"
        tokens={tokens.filter((t) => t.category === "final")}
      />

      <TokenColumn
        title="Migrated"
        tokens={tokens.filter((t) => t.category === "migrated")}
      />
    </div>
  );
}
