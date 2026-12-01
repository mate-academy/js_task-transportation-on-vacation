/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const rent = 40;
  let total = 0;

  if (days >= 7) {
    total = days * rent - 50;
  } else if (days >= 3) {
    total = days * rent - 20;
  } else {
    total = days * rent;
  }

  return total;
}

module.exports = calculateRentalCost;
