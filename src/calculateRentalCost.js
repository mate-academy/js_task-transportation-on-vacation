const DAILY_RATE = 40;
const THREE_DAY_DISCOUNT = 20;
const SEVEN_DAY_DISCOUNT = 50;

function calculateRentalCost(days) {
  let totalCost = days * DAILY_RATE;

  if (days >= 7) {
    totalCost -= SEVEN_DAY_DISCOUNT;
  } else if (days >= 3) {
    totalCost -= THREE_DAY_DISCOUNT;
  }

  return totalCost;
}

module.exports = calculateRentalCost;
