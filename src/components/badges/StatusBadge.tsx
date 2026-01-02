const getBadge = (change: number) => {
  if (change >= 5) return "HOT";
  if (change > 0) return "GAINER";
  return "LOSER";
};
