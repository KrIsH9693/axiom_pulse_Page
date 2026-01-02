import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Token } from "@/types/token";

interface TokenState {
  tokens: Token[];
  loading: boolean;
}

const initialState: TokenState = {
  tokens: [],
  loading: true,
};

const tokenSlice = createSlice({
  name: "tokens",
  initialState,
  reducers: {
    setTokens(state, action: PayloadAction<Token[]>) {
      state.tokens = action.payload;
      state.loading = false;
    },

    updatePrice(
      state,
      action: PayloadAction<{ id: string; priceChangePercent: number }>
    ) {
      const token = state.tokens.find(
        (t: Token) => t.id === action.payload.id
      );

      if (!token) return;

      const oldPrice = token.price;
      const newPrice =
        oldPrice +
        (oldPrice * action.payload.priceChangePercent) / 100;

      token.price = Number(newPrice.toFixed(2));
      token.change = action.payload.priceChangePercent;
    },
  },
});

export const { setTokens, updatePrice } = tokenSlice.actions;
export default tokenSlice.reducer;
