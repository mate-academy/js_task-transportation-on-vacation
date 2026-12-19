/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(rentalDays) {
  // write code here
  const dailyPrice = 40;
  const totalRent = rentalDays * dailyPrice;
  const longRent = 7;
  const longDiscount = 50;
  const shortRent = 3;
  const shortDiscount = 20;

  if (rentalDays >= longRent) {
    return totalRent - longDiscount;
  }

  if (rentalDays >= shortRent) {
    return totalRent - shortDiscount;
  }

  return totalRent;
}

module.exports = calculateRentalCost;
