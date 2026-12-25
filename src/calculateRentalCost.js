function calculateRentalCost(days) {
  const dailyRate = 40;
  const longTerm = 7;
  const shortTerm = 3;
  const longTermDiscount = 50;
  const shortTermDiscount = 20;

  const total = days * dailyRate;

  if (days >= longTerm) {
    return total - longTermDiscount;
  }

  if (days >= shortTerm) {
    return total - shortTermDiscount;
  }

  return total;
}

module.exports = calculateRentalCost;
