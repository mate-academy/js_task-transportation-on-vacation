/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const baseCost = 40;
  const baseTotalCost = days * baseCost;
  const midTerm = 3;
  const midTermDiscount = 20;
  const longTerm = 7;
  const longTermDiscount = 50;

  if (days < midTerm) {
    return baseTotalCost;
  }

  if (days >= longTerm) {
    return baseTotalCost - longTermDiscount;
  }

  return baseTotalCost - midTermDiscount;
}

module.exports = calculateRentalCost;
