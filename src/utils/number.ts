export const getPercentage = (percentage: number, value: number) => {
  return parseFloat(((value / 100) * percentage).toFixed(2))
}
