"use client";

import TokenTabs from "@/components/table/TokenTabs";
import { Token } from "@/types/token";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [tokens, setTokens] = useState<Token[]>([]);

  useEffect(() => {
    setTokens([
      // 🔵 NEW PAIRS (8)
      { id: "n1", name: "Bitcoin", symbol: "BTC", price: 30000, change: 2.5, volume: 500000, category: "new" },
      { id: "n2", name: "Ethereum", symbol: "ETH", price: 2000, change: -1.2, volume: 420000, category: "new" },
      { id: "n3", name: "Solana", symbol: "SOL", price: 42, change: 3.1, volume: 180000, category: "new" },
      { id: "n4", name: "Avalanche", symbol: "AVAX", price: 35, change: 1.4, volume: 160000, category: "new" },
      { id: "n5", name: "Arbitrum", symbol: "ARB", price: 1.9, change: -0.8, volume: 140000, category: "new" },
      { id: "n6", name: "Optimism", symbol: "OP", price: 2.2, change: 2.0, volume: 120000, category: "new" },
      { id: "n7", name: "Sui", symbol: "SUI", price: 1.1, change: 0.6, volume: 110000, category: "new" },
      { id: "n8", name: "Aptos", symbol: "APT", price: 9.8, change: 1.9, volume: 100000, category: "new" },

      // 🟡 FINAL STRETCH (8)
      { id: "f1", name: "Litecoin", symbol: "LTC", price: 150, change: 1.2, volume: 300000, category: "final" },
      { id: "f2", name: "Chainlink", symbol: "LINK", price: 18, change: -0.4, volume: 260000, category: "final" },
      { id: "f3", name: "Polygon", symbol: "MATIC", price: 0.9, change: 0.8, volume: 240000, category: "final" },
      { id: "f4", name: "Cosmos", symbol: "ATOM", price: 10.5, change: 1.5, volume: 220000, category: "final" },
      { id: "f5", name: "Near", symbol: "NEAR", price: 4.1, change: -1.1, volume: 210000, category: "final" },
      { id: "f6", name: "Algorand", symbol: "ALGO", price: 0.22, change: 0.3, volume: 200000, category: "final" },
      { id: "f7", name: "Tezos", symbol: "XTZ", price: 0.95, change: 0.7, volume: 190000, category: "final" },
      { id: "f8", name: "VeChain", symbol: "VET", price: 0.03, change: 1.0, volume: 180000, category: "final" },

      // 🟣 MIGRATED (8)
      { id: "m1", name: "Cardano", symbol: "ADA", price: 0.52, change: 0.2, volume: 280000, category: "migrated" },
      { id: "m2", name: "Stellar", symbol: "XLM", price: 0.11, change: -0.6, volume: 260000, category: "migrated" },
      { id: "m3", name: "EOS", symbol: "EOS", price: 0.85, change: 0.9, volume: 240000, category: "migrated" },
      { id: "m4", name: "Tron", symbol: "TRX", price: 0.09, change: 1.1, volume: 230000, category: "migrated" },
      { id: "m5", name: "IOTA", symbol: "MIOTA", price: 0.18, change: -0.3, volume: 220000, category: "migrated" },
      { id: "m6", name: "Neo", symbol: "NEO", price: 13.2, change: 0.5, volume: 210000, category: "migrated" },
      { id: "m7", name: "Zilliqa", symbol: "ZIL", price: 0.02, change: 0.4, volume: 200000, category: "migrated" },
      { id: "m8", name: "Waves", symbol: "WAVES", price: 1.6, change: -1.4, volume: 190000, category: "migrated" },
    ]);
  }, []);

  return (
    <div className="p-4 bg-black min-h-screen text-white">
      <TokenTabs tokens={tokens} />
    </div>
  );
}
