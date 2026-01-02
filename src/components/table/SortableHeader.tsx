"use client";

import { SortKey, SortState } from "@/types/sort";
import { ChevronUp, ChevronDown } from "lucide-react";

interface Props {
  label: string;
  sortKey: SortKey;
  sortState: SortState | null;
  onSort: (key: SortKey) => void;
  align?: "left" | "right";
}

export default function SortableHeader({
  label,
  sortKey,
  sortState,
  onSort,
  align = "right",
}: Props) {
  const active = sortState?.key === sortKey;
  const isAsc = sortState?.order === "asc";

  return (
    <button
      onClick={() => onSort(sortKey)}
      className={`flex items-center gap-1 text-xs font-medium uppercase tracking-wide
        ${align === "right" ? "justify-end" : ""}
        ${
          active
            ? "text-white"
            : "text-zinc-400 hover:text-zinc-200"
        }`}
    >
      {label}

      {active && (
        isAsc ? (
          <ChevronUp size={14} />
        ) : (
          <ChevronDown size={14} />
        )
      )}
    </button>
  );
}
