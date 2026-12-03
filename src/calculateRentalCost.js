/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  let totalPrice;
  const pricePerDay = 40;

  if (days < 3) {
    totalPrice = pricePerDay * days;
  }

  if (days >= 3 && days < 7) {
    const sale = 20;

    totalPrice = pricePerDay * days - sale;
  }

  if (days >= 7) {
    const sale = 50;

    totalPrice = pricePerDay * days - sale;
  }

  return totalPrice;
}

module.exports = calculateRentalCost;
