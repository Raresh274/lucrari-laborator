const note = [8, 4, 10, 7, 9, 3, 6];

console.log(
  `Note: ${note.length}, prima: ${note[0]}, ultima: ${note[note.length - 1]}`,
);

let suma = 0;
for (const nota of note) {
  suma += nota;
}
const media = (suma / note.length).toFixed(2);
console.log(`Media: ${media}`);

let maxim = note[0];
for (const nota of note) {
  if (nota > maxim) {
    maxim = nota;
  }
}
console.log(`Nota maximă: ${maxim}`);

let restante = 0;
for (const nota of note) {
  if (nota < 5) {
    restante++;
  }
}
console.log(`Restanțe: ${restante}`);

const noteTrecere = note.filter((nota) => nota >= 5);
console.log(noteTrecere);

const noteMarite = note.map((nota) => Math.min(nota + 1, 10));
console.log(noteMarite);
