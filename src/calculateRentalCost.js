const DAILY_RATE = 40;
const LONG_RENTAL_DAYS = 7;
const LONG_RENTAL_DISCOUNT = 50;
const MEDIUM_RENTAL_DAYS = 3;
const MEDIUM_RENTAL_DISCOUNT = 20;

/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const basePrice = days * DAILY_RATE;

  if (days >= LONG_RENTAL_DAYS) {
    return basePrice - LONG_RENTAL_DISCOUNT;
  }

  if (days >= MEDIUM_RENTAL_DAYS) {
    return basePrice - MEDIUM_RENTAL_DISCOUNT;
  }

  return basePrice;
}

module.exports = calculateRentalCost;
