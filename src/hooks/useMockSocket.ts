import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updatePrice } from "@/store/tokenSlice";
import { RootState } from "@/store";

export const useMockSocket = () => {
  const dispatch = useDispatch();
  const tokens = useSelector((state: RootState) => state.tokens.tokens);

  useEffect(() => {
    if (!tokens.length) return;

    const interval = setInterval(() => {
      const random =
        tokens[Math.floor(Math.random() * tokens.length)];

      dispatch(
        updatePrice({
          id: random.id,
          // 🔥 STRONG RANDOM → guaranteed change
          priceChangePercent: (Math.random() - 0.5) * 2, // -1% to +1%
        })
      );
    }, 1200);

    return () => clearInterval(interval);
  }, [tokens, dispatch]);
};
