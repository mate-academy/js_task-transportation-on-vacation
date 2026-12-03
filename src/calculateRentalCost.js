/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const pricePerDay = 40;
  const minDiscount = 20;
  const maxDiscount = 50;
  const shortTermStaying = 3;
  const longTermStaying = 7;
  let discount;

  if (days < shortTermStaying) {
    discount = 0;
  }

  if (days >= shortTermStaying && days < longTermStaying) {
    discount = minDiscount;
  }

  if (days >= longTermStaying) {
    discount = maxDiscount;
  }

  const totalPrice = pricePerDay * days - discount;

  return totalPrice;
}

module.exports = calculateRentalCost;
