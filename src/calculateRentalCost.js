/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const costPerDay = 40;
  const smallDiscount = 20;
  const bigDiscount = 50;

  if (days < 3) {
    return costPerDay * days;
  }

  if (days < 7) {
    return costPerDay * days - smallDiscount;
  }

  if (days >= 7) {
    return costPerDay * days - bigDiscount;
  }
}

module.exports = calculateRentalCost;
