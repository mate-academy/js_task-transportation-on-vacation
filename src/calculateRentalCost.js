/**
 * @param {number} days
 *
 * @return {number}
 */
/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const DAILY_RATE = 40;
  const LONG_RENTAL_DAYS = 7;
  const SHORT_RENTAL_DAYS = 3;
  const LONG_RENTAL_DISCOUNT = 50;
  const SHORT_RENTAL_DISCOUNT = 20;

  const total = days * DAILY_RATE;

  if (days >= LONG_RENTAL_DAYS) {
    return total - LONG_RENTAL_DISCOUNT;
  }

  if (days >= SHORT_RENTAL_DAYS) {
    return total - SHORT_RENTAL_DISCOUNT;
  }

  return total;
}

module.exports = calculateRentalCost;
