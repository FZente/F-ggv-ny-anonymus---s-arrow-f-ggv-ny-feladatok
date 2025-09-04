const numbers = [2, 13, 3, 7, 17, 5, 11, 19, 9];
const names = ["Eva", "Adel", "Cedric", "Dior", "Frank", "Bob"];
const fruits = ["pineapple", "kiwi", "banana", "pear", "cherry"];

// //sortByLength() - String tömböt a szavak hossza szerint rendezi és a rendezett tömböz adja vissza

function sortByLength() {
  //let hosszalapjan = names.sort((i) => i.length);
  //return hosszalapjan;
  let hosszalapjan = names.sort((a, b) => a.length - b.length);
  return hosszalapjan;
}

console.log(sortByLength());

// sortByLengthAsc() - String tömböt a szavak hossza szerint rendezi ABC sorrendbe és a rendezett tömböz adja vissza

function sortByLengthAsc() {
  let hosszalapjanabc = names.sort().sort((a, b) => a.length - b.length);
  return hosszalapjanabc;
}

console.log(sortByLengthAsc());

// sortFrom15() - számokat rendez a 15-től való távolság alapján és a rendezett tömböt adja vissza

function sortFrom15() {
  //let sorolas = numbers.sort().filter();
  //let sorolas = numbers.find((i, index) => i > 15 && i < 15);
  //let sorolas = numbers.sort().find((i) => i > 15 && i < 15);
  return sorolas;
}

console.log(sortFrom15());

// addAsterisk() - String tömb mindegy elemének az elejére és végére egy csillagot tesz és visszaadja a módosított tömböt

function addAsterisk() {
  let csillag = names.map((i) => "*" + i + "*");
  return csillag;
}

console.log(addAsterisk());

// between5And15() - számokat tartalmazó tömb 5 és 15 közötti elemeit adja vissza egy tömbben

function between5And15() {
  let szamok = numbers.filter((i) => 5 <= i && i <= 15);
  return szamok;
}

console.log(between5And15());

// isAllOdd() - számokat tartalmazó tömb minden eleme páratlan-e. Visszatérési érték true vagy false

function isAllOdd() {
  let paratlan = numbers.every((i) => i / 2 == 1);
  return paratlan;
}

console.log(isAllOdd());

// hasEven() - számokat tartalmazó tömb tartalmaz-e páros elemet. Visszatérési érték true vagy false

function hasEven() {
  let paros = numbers.some((i) => i % 2 == 0);
  return paros;
}

console.log(hasEven());

// sigma() - számokat tartalmazó tömb elemeit összeszorozza és a szorzatot adja vissza

function sigma() {
  let ossz_szor = numbers.reduce((total, i) => total * i);
  return ossz_szor;
}

console.log(sigma());
