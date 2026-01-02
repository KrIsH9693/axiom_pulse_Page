"use client";

interface TokenBadgeProps {
  label: string;
  color?: "green" | "red" | "blue" | "yellow" | "gray";
}

const colorMap = {
  green: "bg-green-500/15 text-green-400",
  red: "bg-red-500/15 text-red-400",
  blue: "bg-blue-500/15 text-blue-400",
  yellow: "bg-yellow-500/15 text-yellow-400",
  gray: "bg-zinc-700 text-zinc-300",
};

export default function TokenBadge({
  label,
  color = "gray",
}: TokenBadgeProps) {
  return (
    <span
      className={`px-2 py-0.5 rounded text-[10px] font-medium uppercase tracking-wide ${colorMap[color]}`}
    >
      {label}
    </span>
  );
}
