/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  // write code here
  const totalRent = days * 40;

  if (days >= 7) {
    return totalRent - 50;
  }

  if (days >= 3) {
    return totalRent - 20;
  }

  return totalRent;
}

module.exports = calculateRentalCost;
