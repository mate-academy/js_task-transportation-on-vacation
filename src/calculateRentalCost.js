/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const costPerDay = 40;
  const smallDiscount = 20;
  const bigDiscount = 50;
  const threeDays = 3;
  const sevenDays = 7;

  if (days < threeDays) {
    return costPerDay * days;
  }

  if (days < sevenDays) {
    return costPerDay * days - smallDiscount;
  }

  if (days >= sevenDays) {
    return costPerDay * days - bigDiscount;
  }
}

module.exports = calculateRentalCost;
