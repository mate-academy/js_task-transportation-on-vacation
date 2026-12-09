/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const BASE_TERM = 3;
  const LONG_TERM = 7;
  const LONG_TERM_DISCOUNT = 50;
  const BASE_TERM_DISCOUNT = 20;
  const dailyRate = 40;
  const totalCost = days * dailyRate;

  if (days >= LONG_TERM) {
    return totalCost - LONG_TERM_DISCOUNT;
  }

  if (days >= BASE_TERM) {
    return totalCost - BASE_TERM_DISCOUNT;
  }

  return totalCost;
}

module.exports = calculateRentalCost;
