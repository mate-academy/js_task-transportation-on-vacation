/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const PRICE_PER_DAY = 40;
  const LONG_TERM = 7;
  const ALT_TERM = 3;
  const LONG_TERM_DISCOUNT = 50;
  const ALT_TERM_DISCOUNT = 20;
  const totalPrice = days * PRICE_PER_DAY;

  if (days >= LONG_TERM) {
    return totalPrice - LONG_TERM_DISCOUNT;
  }

  if (days >= ALT_TERM) {
    return totalPrice - ALT_TERM_DISCOUNT;
  }

  return totalPrice;
}

module.exports = calculateRentalCost;
