/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const week = 7;
  const threeDays = 3;

  const rentPerDay = 40;
  const discountFor7Days = 50;
  const discountFor3Days = 20;

  const totalRentalCost = days * rentPerDay;

  if (days >= week) {
    return totalRentalCost - discountFor7Days;
  }

  if (days >= threeDays) {
    return totalRentalCost - discountFor3Days;
  }

  return totalRentalCost;
}

module.exports = calculateRentalCost;
