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
  const shortDisc = 20;
  const longDisc = 50;

  if (days >= longThresh) {
    return totalCost - longDisc;
  }

  if (days >= shortThresh) {
    return totalCost - shortDisc;
  }

  return totalCost;
}

module.exports = calculateRentalCost;
