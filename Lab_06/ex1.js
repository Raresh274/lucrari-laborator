const destinatie = "Băile Felix";
const distantaKm = 120;
const consumLa100 = 7;
const pretLitru = 7.5;
const cazarePeNoapte = 240;
const nopti = 2;
const persoane = 3;

const litriNecesari = (distantaKm / 100) * consumLa100;
console.log(`Combustibil: ${litriNecesari} litri`);

const costCombustibil = litriNecesari * pretLitru;
console.log(`Cost combustibil: ${costCombustibil} lei`);

const costCazare = cazarePeNoapte * nopti;
const costTotal = costCombustibil + costCazare;
console.log(`Cost total: ${costTotal} lei`);

const costPersoana = (costTotal / persoane).toFixed(2);

console.log(
  `Excursia la ${destinatie} costă ${costTotal.toFixed(2)} lei, adică ${costPersoana} lei de persoană.`,
);
