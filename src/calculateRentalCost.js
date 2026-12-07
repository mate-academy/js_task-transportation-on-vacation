/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const SUM_COUNT_DAYS = days * 40;
  const LONG_TERM = 7;
  const SHORT_TERM = 3;
  const FIFTY_DOLLARS = 50;
  const TWENTY_DOLLARS = 20;

  let result = SUM_COUNT_DAYS;

  if (days >= LONG_TERM) {
    result = result - FIFTY_DOLLARS;
  } else if (days >= SHORT_TERM) {
    result = result - TWENTY_DOLLARS;
  }

  return result;
}

module.exports = calculateRentalCost;
