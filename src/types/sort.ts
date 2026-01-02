export type SortKey = "price" | "change" | "volume";

export type SortOrder = "asc" | "desc";

export interface SortState {
  key: SortKey;
  order: SortOrder;
}
