let button = document.querySelector('#addNewTask');
let template = document.querySelector('#task');

button.addEventListener('click', (event) => {

    // annule le comportement par défaut
    event.preventDefault();

    // clone le noeud <li> du template
    let li = template.content.cloneNode(true);

    // calcule le nouvel indice en comptant le nombre d'élément li dans la ul#tasksList
    let i = document.querySelectorAll('#tasksList li').length + 1;
    
    // assigne les valeurs des attributs des balises
    li.querySelector('input').name = 'task' + i;
    li.querySelector('input').id = 'task' + i;
    li.querySelector('label').setAttribute('for', 'task' + i );
    li.querySelector('label').innerText = document.querySelector('#new').value

    // injecte la <li> dans la <ul>
    document.querySelector('#tasksList').append(li);

});