let title = document.querySelector('#title');

title.addEventListener('mouseover', (event) => {
    togglerTitle(event);
});

title.addEventListener('mouseout',(event) => {
    togglerTitle(event);
});

function togglerTitle(event){

    //title.textContent = (event.type == 'mouseover' ? 'Mon nouveau titre' : 'Mon ancien titre');
    let p = document.createElement('p');
    p.id = "sousTitre";

    switch (event.type) {
        case 'mouseover':
            title.textContent = "Mon nouveau titre";
            p.innerHTML = "<b>Sous titre</b>";
            document.body.append(p);
        break;
    
        case 'mouseout':
            title.textContent = "Mon ancien titre";
            document.querySelector('#'+p.id).remove();
        break;
    }
}

