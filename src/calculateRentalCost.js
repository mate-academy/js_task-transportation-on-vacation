/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(rentalDays) {
  // write code here
  const dailyPrice = 40;
  const totalRent = rentalDays * dailyPrice;
  const longDiscount = 50;
  const shortDiscount = 20;

  if (rentalDays >= 7) {
    return totalRent - longDiscount;
  }

  if (rentalDays >= 3) {
    return totalRent - shortDiscount;
  }

  return totalRent;
}

module.exports = calculateRentalCost;
