export interface Token {
  id: string;        
  name: string;
  symbol: string;
  price: number;
  change: number;
  volume: number;
  category: "new" | "final" | "migrated"; 
}
