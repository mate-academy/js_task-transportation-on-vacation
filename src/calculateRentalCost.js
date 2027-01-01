/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const dailyRate = 40;
  const totalCost = days * dailyRate;
  const shortThresh = 3;
  const longThresh = 7;

  if (days >= longThresh) {
    return totalCost - 50;
  } else if (days >= shortThresh) {
    return totalCost - 20;
  } else {
    return totalCost;
  }
}

module.exports = calculateRentalCost;
