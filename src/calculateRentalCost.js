/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  // write code here
  // const total = days * 40;

  //   if (days >= 7) {
  //     return total - 50;
  //   }

  //   if (days >= 3) {
  //     return threeDaysDiscount;
  //   }

  //   return total;
  // }
  let cost = days * 40;

  if (days >= 7) {
    cost -= 50;
  } else if (days >= 3) {
    cost -= 20;
  }

  return cost;
}

module.exports = calculateRentalCost;
