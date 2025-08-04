let button = document.getElementById("mvtButton");
let input = document.getElementById("input-text");

button.addEventListener("mouseover", function () {
  console.log("Survol du bouton détecté");
  if (input.value === "") {
    console.log("L'input est vide, le bouton va bouger");
    button.style.position = "absolute";
    button.style.left = `${Math.random() * 80}vw`;
    button.style.top = `${Math.random() * 80}vh`;
  }
});

input.addEventListener("input", function () {
  console.log("Changement dans l'input détecté");
  if (input.value !== "") {
    console.log(
      "L'input n'est pas vide, le bouton revient à sa position initiale"
    );
    button.style.position = "relative";
    button.style.left = "0";
    button.style.top = "0";
  }
});
