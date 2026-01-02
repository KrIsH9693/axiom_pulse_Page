export function useMockSocket(setTokens: any) {
  setInterval(() => {
    setTokens((prev: any[]) =>
      prev.map((t) => {
        const delta = (Math.random() - 0.5) * 0.8;
        const newPrice = +(t.price + delta).toFixed(4);

        return {
          ...t,
          price: newPrice,
          change: newPrice - t.price,
        };
      })
    );
  }, 1200);
}
