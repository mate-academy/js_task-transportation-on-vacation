/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const LONG_TERM = 7;
  const LONG_TERM_DISCOUNT = 50;

  const SHORT_TERM = 3;
  const SHORT_TERM_DISCOUNT = 20;

  const TOTAL_SUM = days * 40;

  if (days >= LONG_TERM) {
    return TOTAL_SUM - LONG_TERM_DISCOUNT;
  }

  if (days >= SHORT_TERM) {
    return TOTAL_SUM - SHORT_TERM_DISCOUNT;
  }

  return TOTAL_SUM;
}

module.exports = calculateRentalCost;
