/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  let tot = days * 40;

  if (days >= 7) {
    tot -= 50;
  } else if (days >= 3) {
    tot -= 20;
  }

  return tot;
}

module.exports = calculateRentalCost;
