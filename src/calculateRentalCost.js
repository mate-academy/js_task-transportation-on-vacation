const DAILY_PRICE = 40;
const WEEK_DAYS = 7;
const WEEK_DISCOUNT = 50;
const LONG_RENT_DAYS = 3;
const LONG_RENT_DISCOUNT = 20;

function calculateRentalCost(days) {
  let total = days * DAILY_PRICE;

  if (days >= WEEK_DAYS) {
    total -= WEEK_DISCOUNT;
  } else if (days >= LONG_RENT_DAYS) {
    total -= LONG_RENT_DISCOUNT;
  }

  return total;
}

module.exports = calculateRentalCost;
