/**
 * @param {number} days
 *
 * @return {number}
 */

const costRentPerDay = 40;
const costRentPerSeveralDays = 3;
const costRentWeek = 7;
const longTermDiscont = 50;
const mediumRentDiscont = 20;

function calculateRentalCost(days) {
  const totalCost = days * costRentPerDay;

  if (days >= costRentWeek) {
    return totalCost - longTermDiscont;
  }

  if (days >= costRentPerSeveralDays) {
    return totalCost - mediumRentDiscont;
  }

  return totalCost;
}

module.exports = calculateRentalCost;
