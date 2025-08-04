// Ex 1
// vars
// Collection Set
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
const tirage = new Set;
let cpt = 0;
// let randomNumber
// logic
while (tirage.size < 101) {
    const randomNumber = Math.floor(Math.random() * 101)
    tirage.add(randomNumber)
    console.log(randomNumber);
    cpt++
}

console.log('Sortie de la boucle infernale');
console.log(tirage);
console.log(`On a obtenu notre suite en ${cpt} tirages`);
//Bonus
// Usage du spread operator
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax
const numbersSorted = [...tirage].sort((a,b) => a - b)

// Ex 2
const phrase = "une chaine avec des lettres dans un certain ordre pour donner du sens"
const arrayFromPhrase = phrase.split('')
console.log(arrayFromPhrase);
// https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
arrayFromPhrase.sort()
console.log(arrayFromPhrase);
// https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/join
const joinChars = arrayFromPhrase.join('')
console.log(joinChars.trim());

// Ex 3
//vars
const phrase2 = "une phrase sans majuscule"
// Création d'un tableau de mot
// https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/split
const arrayWords = phrase2.split(' ')
const arrayWithUpperCaseFirst = []
console.log(arrayWords);

// != slice et subtring
// https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/substring#diff%C3%A9rences_entre_substring_et_slice

//logic
// Conversion à appliquer
function convertFirstCharToUpper(mot) {
    return mot[0].toUpperCase() + mot.slice(1)
}

for (const word of arrayWords) {
    // console.log(word);
    // console.log(word[0].toUpperCase());
    // console.log(word[0].toUpperCase()+word.slice(1));
    arrayWithUpperCaseFirst.push(convertFirstCharToUpper(word))
}

console.log(arrayWithUpperCaseFirst.join(' '))

// Ex 4
let dico = new Map([['j', 'jaune'], ['r', 'rouge'], ['v', 'violet'], ['b', 'bleu']])

let keys = Array.from(dico.keys())

for (let index = 0; index < 5; index++) {
    let i = Math.round(Math.random() * 3)
    console.log(dico.get(keys[i]))
}

