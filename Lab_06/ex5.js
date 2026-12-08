const carti = [
  { titlu: "Ion", autor: "Liviu Rebreanu", pret: 35, stoc: 4 },
  { titlu: "Moara cu noroc", autor: "Ioan Slavici", pret: 22, stoc: 0 },
  { titlu: "Enigma Otiliei", autor: "George Călinescu", pret: 42, stoc: 2 },
  {
    titlu: "Pădurea spânzuraților",
    autor: "Liviu Rebreanu",
    pret: 38,
    stoc: 5,
  },
  { titlu: "Maitreyi", autor: "Mircea Eliade", pret: 30, stoc: 3 },
];

console.table(carti);

carti.push({ titlu: "Baltagul", autor: "Mihail Sadoveanu", pret: 25, stoc: 4 });
console.log(`Cărți în catalog: ${carti.length}`);

for (const carte of carti) {
  console.log(`${carte.titlu} — ${carte.autor} (${carte.pret} lei)`);
}

function cartiDeAutor(autor) {
  return carti.filter((carte) => carte.autor === autor);
}

const titluriRebreanu = cartiDeAutor("Liviu Rebreanu")
  .map((carte) => carte.titlu)
  .join(", ");
console.log(`Rebreanu: ${titluriRebreanu}`);

let valoareTotala = 0;
for (const carte of carti) {
  valoareTotala += carte.pret * carte.stoc;
}
console.log(`Valoarea stocului: ${valoareTotala} lei`);

const faraStoc = carti
  .filter((carte) => carte.stoc === 0)
  .map((carte) => carte.titlu)
  .join(", ");
console.log(`Nu mai sunt în stoc: ${faraStoc}`);
