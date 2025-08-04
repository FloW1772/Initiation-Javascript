// // Ex 1 
// const words = ["a", "b", "c", "d", "e", "ba", "bla"]
// words.forEach( char => 
//     console.log(char)
// )

// // Ex 2
// const withoutA = words.filter(word => !word.includes('a'))
// console.log(withoutA);

// // Ex 3
// let count = 2

// setTimeout(() => {
//     const idInterval = setInterval(() => {
//         console.log(`Counter : ${count}`);
//         count--
//         if (count < 0) {
//             clearInterval(idInterval)
//             // Annimation confetti
//             // const duration = 5 * 1000;
//             // const animationEnd = Date.now() + duration;
//             // const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

//             // function randomInRange(min, max) {
//             //     return Math.random() * (max - min) + min;
//             // }

//             // const interval = setInterval(function() {
//             //     const timeLeft = animationEnd - Date.now();

//             //     if (timeLeft <= 0) {
//             //         return clearInterval(interval);
//             //     }

//             //     const particleCount = 50 * (timeLeft / duration);
//             //     // since particles fall down, start a bit higher than random
//             //     confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
//             //     confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
//             // }, 250);
//             console.log('Stop');
            
//         }
//     }, 1000);
// }, 3000, count);

// TP 2 The Simpsons
// Niv 1
let favoritePerso
// let favoritePerso = prompt('Quel est ton perso pref ?')
// localStorage.setItem('perso', favoritePerso)
// console.log("Niv 1", favoritePerso);

// Niv 2
// const persoFromLs = localStorage.getItem('perso')
// console.log("Niv 2", persoFromLs);
// console.log("Niv 2 type : ", typeof persoFromLs);

// if (persoFromLs === null || persoFromLs === "" || persoFromLs == 'null') {
//     favoritePerso = prompt('Quel est ton perso pref 2 ?')
//     localStorage.setItem('perso', favoritePerso)
// } else {
//     alert(`Votre perso est ${persoFromLs}`)
//     // Niv3
//     const confirmOrNot = confirm('Etes vous sur?')
//     if (!confirmOrNot) {
//         favoritePerso = prompt('Quel est ton perso pref 3 ?')
//         localStorage.setItem('perso', favoritePerso)
//     }
// }


// Niv 4
// 1- Request GET default
// 2- Response  => convert, extract
// 2- Exploitation
// fetch('js/datas.json')
fetch('js/datas.json')
.then(response => response.json())
.then(datas => {
    // Niv 5
    // Save to Localstorage
    // convert Step [] => ""
    const convertDatas = JSON.stringify(datas.users)
    // Save
    localStorage.setItem('persoJson', convertDatas)

    // Récupérationde mon tab de users sur lequel on repasse à la moulinette
    // afin de récupérer son état d'origine (ici : [])
    const datasFromLs = localStorage.getItem('persoJson')
    // Extract ans convert with previous format "" => []
    const users = JSON.parse(datasFromLs)

    // Mise en forme
    // https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/map
    users.map(user =>
        // https://developer.mozilla.org/fr/docs/Web/API/Element/insertAdjacentHTML
        document.getElementById('persos').insertAdjacentHTML('beforeend',
        `
            <li>
                <p>Name : ${user.name}</p>
                <p>Age : ${user.age}</p>
                <p>Ville : ${user.ville}</p>
            </li>    
        `)
    )
    return 'toto'
})
// .then(name => console.log(name))
// .catch(err => console.error(err))


