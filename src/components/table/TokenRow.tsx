"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

export default function TokenRow({ token }: any) {
  const prevPrice = useRef(token.price);
  const [flash, setFlash] = useState<"up" | "down" | null>(null);
  const [history, setHistory] = useState<number[]>([]);

  /* ---------- PRICE BLINK + HISTORY ---------- */
  useEffect(() => {
    if (token.price > prevPrice.current) setFlash("up");
    else if (token.price < prevPrice.current) setFlash("down");

    prevPrice.current = token.price;

    setHistory((h) => [...h.slice(-14), token.price]);

    const t = setTimeout(() => setFlash(null), 300);
    return () => clearTimeout(t);
  }, [token.price]);

  /* ---------- SPARKLINE ---------- */
  const max = Math.max(...history);
  const min = Math.min(...history);

  return (
    <tr
      className={clsx(
        "group grid grid-cols-[1.4fr_0.8fr_0.7fr_1fr] px-4 py-3 items-center transition-all",
        "hover:bg-zinc-800/60 hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]",
        flash === "up" && "bg-emerald-500/10",
        flash === "down" && "bg-rose-500/10"
      )}
    >
      {/* TOKEN */}
      <td className="flex items-center gap-3">
        <img src={token.logo} className="w-7 h-7 rounded-full" />
        <div>
          <div className="font-semibold text-sm">{token.name}</div>
          <div className="text-xs text-zinc-400">{token.symbol}</div>
        </div>
      </td>

      {/* PRICE + TICKER */}
      <td
        className={clsx(
          "text-right font-mono transition-colors",
          flash === "up" && "text-emerald-400",
          flash === "down" && "text-rose-400"
        )}
      >
        <div className="animate-[pulse_0.4s_ease]">
          ${token.price.toFixed(4)}
        </div>
      </td>

      {/* GAINER / LOSER + SPARKLINE */}
      <td className="flex flex-col items-end gap-1">
        <span
          className={clsx(
            "px-2 py-0.5 rounded-full text-[10px] font-semibold",
            token.change >= 0
              ? "bg-emerald-500/20 text-emerald-400"
              : "bg-rose-500/20 text-rose-400"
          )}
        >
          {token.change >= 0 ? "Gainer" : "Loser"}
        </span>

        {/* Sparkline */}
        <svg width="60" height="18" className="opacity-80">
          {history.map((p, i) => {
            const x = (i / 14) * 60;
            const y = 18 - ((p - min) / (max - min || 1)) * 18;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="1"
                fill={token.change >= 0 ? "#34d399" : "#fb7185"}
              />
            );
          })}
        </svg>
      </td>

      {/* VOLUME */}
      <td className="text-right text-sm text-zinc-400">
        ${token.volume.toLocaleString()}
      </td>
    </tr>
  );
}
