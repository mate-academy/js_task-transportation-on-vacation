/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const PRICE_PER_DAY = 40;
  const LONG_TERM = 7;
  const SHORT_TERM = 3;
  const FIFTY_DOLLARS = 50;
  const TWENTY_DOLLARS = 20;

  if (days >= LONG_TERM) {
    return days * PRICE_PER_DAY - FIFTY_DOLLARS;
  }

  if (days >= SHORT_TERM) {
    return days * PRICE_PER_DAY - TWENTY_DOLLARS;
  }

  return days * PRICE_PER_DAY;
}

module.exports = calculateRentalCost;
