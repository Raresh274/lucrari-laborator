const PRET_INTREG = 30;

function pretBilet(varsta, ziua) {
  if (varsta < 0 || varsta > 120) {
    console.log(`Vârsta ${varsta}, ziua ${ziua}: vârstă invalidă`);
    return;
  }

  let pret = PRET_INTREG;

  if (varsta < 7) {
    pret = 0;
  } else if (varsta <= 25 || varsta >= 65) {
    pret = PRET_INTREG * 0.5;
  }

  if (ziua === 0) {
    pret = pret * 0.5;
  }

  console.log(`Vârsta ${varsta}, ziua ${ziua}: ${pret} lei`);
}

pretBilet(21, 3);
pretBilet(5, 3);
pretBilet(40, 3);
pretBilet(70, 3);
pretBilet(-2, 3);
pretBilet(40, 0);
pretBilet(21, 0);
