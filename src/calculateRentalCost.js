/**
 * @param {number} days
 *
 * @return {number}
 */
const DAILY_RATE = 40;

const MIN_DAYS_FOR_LARGE_DISCOUNT = 7;
const MIN_DAYS_FOR_SMALL_DISCOUNT = 3;

const LARGE_DISCOUNT = 50;
const SMALL_DISCOUNT = 20;

function calculateRentalCost(days) {
  const totalCost = days * DAILY_RATE;

  if (days >= MIN_DAYS_FOR_LARGE_DISCOUNT) {
    return totalCost - LARGE_DISCOUNT;
  }

  if (days >= MIN_DAYS_FOR_SMALL_DISCOUNT) {
    return totalCost - SMALL_DISCOUNT;
  }

  return totalCost;
}

module.exports = calculateRentalCost;
