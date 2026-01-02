"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Token } from "@/types/token";

type PriceMap = Record<string, number>;

interface PriceContextType {
  prices: PriceMap;
}

const PriceContext = createContext<PriceContextType | null>(null);

export function PriceProvider({
  tokens,
  children,
}: {
  tokens: Token[];
  children: React.ReactNode;
}) {
  const [prices, setPrices] = useState<PriceMap>(() =>
    Object.fromEntries(tokens.map((t) => [t.id, t.price]))
  );

  /* -------------------------------
     Mock WebSocket (SINGLE)
  -------------------------------- */
  useEffect(() => {
    const interval = setInterval(() => {
      setPrices((prev) => {
        const updated: PriceMap = { ...prev };

        for (const id in updated) {
          updated[id] = +(
            updated[id] *
            (1 + (Math.random() - 0.5) * 0.06)
          ).toFixed(2);
        }

        return updated;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <PriceContext.Provider value={{ prices }}>
      {children}
    </PriceContext.Provider>
  );
}

export function usePrices() {
  const ctx = useContext(PriceContext);
  if (!ctx) throw new Error("usePrices must be inside PriceProvider");
  return ctx;
}
