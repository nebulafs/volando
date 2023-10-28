export const realBearing = (bearing: number) => {
  if (bearing > 0) return `${bearing.toFixed()}°`;
  const proper = `${(360 + bearing).toFixed()}°`;
  return proper;
};
