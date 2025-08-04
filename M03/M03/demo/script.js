const toggler = document.querySelector('.toggleMainMenu');
toggler.addEventListener('click', () => {
    
    if(toggler.ariaExpanded == 'false'){
        toggler.ariaExpanded = 'true';
    } else {
        toggler.ariaExpanded = 'false';
    }

    toggler.ariaExpanded = (toggler.ariaExpanded == 'false' ? 'true' : 'false');
})