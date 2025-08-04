// 'use strict'

// name = 'Toto'
// console.log(name);

// Functions
// const annee = 1984

// nommée
// function computeAge(annee) {
//     return new Date().getFullYear() - annee
// }

// console.log(computeAge(1984));

// // anonym
// const computeAgeA = function (annee) {
//     return new Date().getFullYear() - annee
// }
// console.log(computeAgeA(1984));

// // =>
// const computeAgeF = annee => new Date().getFullYear() - annee
// console.log(computeAgeF(1984));

// closure
// function isMajor(annee) {
//     const yearsOld = new Date().getFullYear() - annee
//     if (yearsOld > 17) {
//         return () => console.log('Vous êtes majeur');
//     } else {
//         return () => console.log('Vous êtes mineur');
//     }
// }

// function isMajor(annee) {
//     const yearsOld = new Date().getFullYear() - annee
//     function youRMajor() {
//         console.log('Vous êtes majeur')
//     }
//     function youRMinor() {
//         console.log('Vous êtes mineur')
//     }

//     if (yearsOld > 17) {
//         return youRMajor
//     } else {
//         return youRMinor
//     }
// }

// const noIdea = isMajor(1984)
// noIdea()

// // Timer
// // setTimeout
// // const idBoom = setTimeout(() => {
// //     alert('Boom : '+ idBoom)
// // }, 1000);

// // setInterval
// let count = 10
// const idStopRepeat = setInterval(() => {
//     count--
//     console.log(`Compteur : ${count}`);
//     // console.log('Compteur : '+count);
//     // console.log("Compteur : "+count);
//     if (count == 0) {
//         clearInterval(idStopRepeat)
//     }
// }, 1000);

// Window Object
const message = "Hello"
const name = "Toto"

// alert('Bonjour')
// alert(message)
// alert(`${message} ${name}`)

// const reponse = prompt('êtes-vous sur de vouloir supprimer ce produit?')
// console.log(reponse);

// const reponse = confirm('êtes-vous sur de vouloir supprimer ce produit?')
// console.log(reponse);

// Storage
// User
// const userCurrent = {
//   id : 12,
//   name : "Joe",
//   email : "joe@bar.fr"
// }

// Cart
const cart = {}

// Product
const product = {
  id: 654,
  qtt: 2,
  addToCart: new Date
}
const products = []


// Enregistrement dans la session
// Convert to string
// const dataConverted = JSON.stringify(userCurrent)
// // Set datas
// sessionStorage.setItem('userLogged', dataConverted)

// Add product
// Get User current
// const user = sessionStorage.getItem('userLogged')
// const userID = JSON.parse(user).id

// // Set id
// cart.user = userID
// // Set new product to cart
// cart.products = []
// cart.products.push(product)

// //save Cart
// localStorage.setItem('cart', JSON.stringify(cart))

// Xss 
// const hackMe = <script>alert("Boom")</script>
// const messageFromUser = prompt('Comment allez-vous?', hackMe)
// // Display the script tag to simulate xss
// console.log(messageFromUser);

// document.getElementById('datas').innerHTML = messageFromUser


// JSON datas
fetch('js/datas.json')
.then(response => {
  console.log(response);
  
  return response.json()
})
.then(datas => {
  try {
    if (datas.users) {
      for (const user of datas.users) {
        document.getElementById('datas').insertAdjacentHTML('beforeend', `
          <li>
            ${user.name}
            <p>Id : ${user.id}</p>
          </li>
        `)
      }
    } else {
      throw new Error("Errors : Corruption de fichier");
      
    }
  } catch (error) {
    console.warn(error);
  }



  

  // datas.users
  //   .map(user => 
  //     document.getElementById('datas')
  //       .insertAdjacentHTML('beforeend', `
  //     <li>
  //       ${user.name}
  //       <p>Id : ${user.id}</p>
  //     </li>
  //   `)
  // )
})