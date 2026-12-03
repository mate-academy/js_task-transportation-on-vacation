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


  if (days < shortTermStaying) {
    return pricePerDay * days;
  }

  if (days >= shortTermStaying && days < longTermStaying) {
    return pricePerDay * days - minDiscount;
  }

  if (days >= longTermStaying) {
    return pricePerDay * days - maxDiscount;
  }
}

module.exports = calculateRentalCost;
