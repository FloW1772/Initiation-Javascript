let button = document.querySelector('button#move');
let input = document.querySelector('input#texte');

button.addEventListener('mouseover', () => {
    if(input.value == ''){
        //button.style.marginTop = "50px";
        button.style.position = "absolute";
        button.style.top = (Math.random() * 95) + "vh";
        button.style.left = (Math.random() * 95) + "vw";
    } else {
        button.style.position = "initial";
    }
});

input.addEventListener('keypress', () => {
    button.style.position = "initial";
});



