import { Token } from "@/types/token";

export const tokens: Token[] = [
  { id: "1", name: "Token A", symbol: "TKA", price: 12.34, change: 2.5, volume: 1000, category: "new" },
  { id: "2", name: "Token B", symbol: "TKB", price: 23.45, change: -1.2, volume: 500, category: "final" },
  { id: "3", name: "Token C", symbol: "TKC", price: 34.56, change: 0.5, volume: 750, category: "migrated" },
  { id: "4", name: "Token D", symbol: "TKD", price: 45.67, change: 1.8, volume: 1200, category: "new" },
  { id: "5", name: "Token E", symbol: "TKE", price: 56.78, change: -0.9, volume: 900, category: "final" },
];
