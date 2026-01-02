"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

interface TokenRowProps {
  token: {
    id: string;
    name: string;
    symbol: string;
    price: number;
    change: number;
    sparkline?: number[];
  };
}

export default function TokenRow({ token }: TokenRowProps) {
  const prevPrice = useRef<number>(token.price);
  const [flash, setFlash] = useState<"up" | "down" | null>(null);

  
  useEffect(() => {
    if (token.price > prevPrice.current) {
      setFlash("up");
    } else if (token.price < prevPrice.current) {
      setFlash("down");
    }

    prevPrice.current = token.price;

    const timeout = setTimeout(() => setFlash(null), 400);
    return () => clearTimeout(timeout);
  }, [token.price]);

  const isGainer = token.change > 0;
  const isLoser = token.change < 0;

  return (
    <tr
      className={clsx(
        "group transition-all duration-300",
        flash === "up" && "bg-green-500/15",
        flash === "down" && "bg-red-500/15"
      )}
    >
      {/* TOKEN INFO */}
      <td className="px-4 py-3">
        <div className="flex flex-col">
          <span className="font-semibold text-white">
            {token.name}
          </span>
          <span className="text-xs text-gray-400 uppercase">
            {token.symbol}
          </span>
        </div>
      </td>

      {/* PRICE */}
      <td
        className={clsx(
          "px-4 py-3 font-semibold transition-colors duration-300",
          flash === "up" && "text-green-400",
          flash === "down" && "text-red-400",
          !flash && "text-white"
        )}
      >
        ${token.price.toFixed(2)}
      </td>

      {/* CHANGE + BADGE */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <span
            className={clsx(
              "font-medium",
              isGainer && "text-green-400",
              isLoser && "text-red-400"
            )}
          >
            {token.change > 0 ? "+" : ""}
            {token.change.toFixed(2)}%
          </span>

          {isGainer && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 animate-pulse">
              Gainer
            </span>
          )}

          {isLoser && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 animate-pulse">
              Loser
            </span>
          )}
        </div>
      </td>

      {/* MINI SPARKLINE (OPTIONAL) */}
      <td className="px-4 py-3">
        {token.sparkline && (
          <div className="flex items-end gap-[2px] h-6">
            {token.sparkline.map((v, i) => (
              <span
                key={i}
                className={clsx(
                  "w-[3px] rounded-sm",
                  isGainer ? "bg-green-400" : "bg-red-400"
                )}
                style={{ height: `${Math.max(4, v)}px` }}
              />
            ))}
          </div>
        )}
      </td>
    </tr>
  );
}
