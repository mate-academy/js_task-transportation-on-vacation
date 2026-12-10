/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const total = days * 40;
  const sevenDaysDiscount = total - 50;
  const threeDaysDiscount = total - 20;

  if (days >= 7) {
    return sevenDaysDiscount;
  }

  if (days >= 3) {
    return threeDaysDiscount;
  }

  return total;
}

module.exports = calculateRentalCost;
