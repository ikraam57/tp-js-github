let notes = [12, 8, 15, 10, 7];

let somme = 0;
for (let note of notes) {
    somme += note;
}
let moyenne = somme / notes.length;

let max = Math.max(...notes);

let admisCount = notes.filter(n => n >= 10).length;

console.log("--- Résumé des Notes ---");
console.log(`Moyenne : ${moyenne}`);
console.log(`Meilleure Note : ${max}`);
console.log(`Nombre d'étudiants Admis : ${admisCount}`);