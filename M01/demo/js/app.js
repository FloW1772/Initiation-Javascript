let name;

let age = 41;

let isMajor = true // 1

const PI = Math.PI

const promoSize = 22;

const students = [
    "Joe",
    "Jane",
    "John"
];

const user = {
    name: "Toto",
    age: 13
}

// test
// console.log(typeof name);

// if (typeof name === 'undefined') {
//     console.log("Empty");
//     name = prompt('Saisi ton nom ?', "Toto") // Return string type
//     console.log('New', name);
//     console.log('New '+ name);
//     console.log("New"+ " " + name);
//     console.log(`New ${name}`); // Templating Strings
// }

// if (isMajor) {
//     // console.log(name); // Uncaught ReferenceError: Cannot access 'name' before initialization
//     let name = prompt('Comment tu t\'appeles ?')
//     console.log(name);
// }

// console.log(`old ${name}`)

// console.log(isMajor);
// console.log(PI);
// console.log(parseInt(PI));
// console.log(parseFloat(PI.toFixed(2)));

// const today = new Date
// console.log(today.toLocaleDateString('en_CY'));

for (let i = 0; i < students.length; i++) {
   console.log(students[i]);
}

for (const student of students) {
    console.log(student);
}

// students.forEach(function(student) {
//     console.log(`Je s'appel ${student}`);
// })

students.forEach((student, i) => {
    console.log(`Je s'appel ${student} : ${i}`)
})