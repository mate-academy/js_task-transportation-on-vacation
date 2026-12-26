/**
 * @param {number} days
 *
 * @return {number}
 */
function calculateRentalCost(days) {
  const diaria = 40;
  const maiorPrazo = 7;
  const descontoMaiorPrazo = 50;
  const menorPrazo = 3;
  const descontoMenorPrazo = 20;

  const precoBase = days * diaria;

  if (days >= maiorPrazo) {
    return precoBase - descontoMaiorPrazo;
  }

  if (days >= menorPrazo) {
    return precoBase - descontoMenorPrazo;
  }

  return precoBase;
}

module.exports = calculateRentalCost;
