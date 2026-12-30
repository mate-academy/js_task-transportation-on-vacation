const DAILY_RATE = 40;

const THREE_DAY_DISCOUNT = 20;
const SEVEN_DAY_DISCOUNT = 50;

const THREE_DAY_THRESHOLD = 3;
const SEVEN_DAY_THRESHOLD = 7;

/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const totalCost = days * DAILY_RATE;

  if (days >= SEVEN_DAY_THRESHOLD) {
    return totalCost - SEVEN_DAY_DISCOUNT;
  }

  if (days >= THREE_DAY_THRESHOLD) {
    return totalCost - THREE_DAY_DISCOUNT;
  }

  return totalCost;
}

module.exports = calculateRentalCost;
