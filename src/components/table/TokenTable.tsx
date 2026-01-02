"use client";

import { useEffect, useMemo, useState } from "react";
import TokenRow from "./TokenRow";
import { ChevronUp, ChevronDown } from "lucide-react";
import SkeletonRow from "./SkeletonRow";

type SortKey = "price" | "change" | "volume";
type SortOrder = "asc" | "desc";

interface SortRule {
  key: SortKey;
  order: SortOrder;
}

interface Props {
  tokens: any[];
  isLoading?: boolean;
}

export default function TokenTable({ tokens, isLoading }: Props) {
  const [sortRules, setSortRules] = useState<SortRule[]>([]);

  /* ---------------- SORT HANDLER ---------------- */
  const toggleSort = (key: SortKey, multi: boolean) => {
    setSortRules((prev) => {
      const existing = prev.find((r) => r.key === key);

      if (!multi) {
        if (!existing) return [{ key, order: "desc" }];
        return [{ key, order: existing.order === "desc" ? "asc" : "desc" }];
      }

      if (!existing) return [...prev, { key, order: "desc" }];

      return prev.map((r) =>
        r.key === key
          ? { ...r, order: r.order === "desc" ? "asc" : "desc" }
          : r
      );
    });
  };

  /* ---------------- SORT LOGIC ---------------- */
  const sortedTokens = useMemo(() => {
    if (!sortRules.length) return tokens;

    return [...tokens].sort((a, b) => {
      for (const rule of sortRules) {
        if (a[rule.key] === b[rule.key]) continue;

        return rule.order === "asc"
          ? a[rule.key] > b[rule.key]
            ? 1
            : -1
          : a[rule.key] < b[rule.key]
          ? 1
          : -1;
      }
      return 0;
    });
  }, [tokens, sortRules]);

  /* ---------------- UI HELPERS ---------------- */
  const renderArrow = (key: SortKey) => {
    const rule = sortRules.find((r) => r.key === key);
    if (!rule) return null;
    return rule.order === "asc" ? (
      <ChevronUp size={14} />
    ) : (
      <ChevronDown size={14} />
    );
  };

  const HeaderButton = ({
    label,
    sortKey,
  }: {
    label: string;
    sortKey: SortKey;
  }) => (
    <button
      onClick={(e) => toggleSort(sortKey, e.shiftKey)}
      className="flex items-center justify-end gap-1 text-xs font-semibold uppercase text-zinc-400 hover:text-white"
    >
      {label}
      {renderArrow(sortKey)}
    </button>
  );

  return (
    <div className="rounded-2xl bg-zinc-950 border border-zinc-800 overflow-hidden">
      <table className="w-full border-collapse">
        {/* HEADER */}
        <thead className="sticky top-0 z-10 bg-zinc-900">
          <tr className="grid grid-cols-[1.4fr_0.8fr_0.7fr_1fr] px-4 py-3 border-b border-zinc-800">
            <th className="text-left text-xs text-zinc-400">Token</th>
            <th className="text-right">
              <HeaderButton label="Price" sortKey="price" />
            </th>
            <th className="text-right">
              <HeaderButton label="Change" sortKey="change" />
            </th>
            <th className="text-right">
              <HeaderButton label="Volume" sortKey="volume" />
            </th>
          </tr>
        </thead>

        {/* BODY */}
        <tbody className="block max-h-[520px] overflow-y-auto scroll-hidden">
          {isLoading &&
            Array.from({ length: 6 }).map((_, i) => (
              <SkeletonRow key={i} />
            ))}

          {!isLoading &&
            sortedTokens.map((token) => (
              <TokenRow key={token.id} token={token} />
            ))}
        </tbody>
      </table>
    </div>
  );
}
