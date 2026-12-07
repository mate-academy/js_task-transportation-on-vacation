/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const SUM_COUNT_DAYS = days * 40;
  const FIFTY_DOLLARS = 50;
  const TWENTY_DOLLARS = 20;

  let result = SUM_COUNT_DAYS;

  if (days >= 7) {
    result = result - FIFTY_DOLLARS;
  } else if (days >= 3) {
    result = result - TWENTY_DOLLARS;
  }

  return result;
}

module.exports = calculateRentalCost;
