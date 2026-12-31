/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {

   const PRICE_PER_DAY = 40;
   const LONG_RENTAL_DAYS = 7;
   const SHORT_RENTAL_DAYS = 3;
   const LONG_DISCOUNT = 50;
   const SHORT_DISCOUNT = 20;
 
   const total = days * PRICE_PER_DAY;

    if (days >= LONG_RENTAL_DAYS) {
      return total - LONG_DISCOUNT;
    }

    if (days >= SHORT_RENTAL_DAYS) {
      return total - SHORT_DISCOUNT;
    }

    return total;
}

module.exports = calculateRentalCost;