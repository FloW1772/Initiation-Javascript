let colorPicker = document.querySelector('#colorPicker');
document.body.className = colorPicker.value;
colorPicker.addEventListener('change', () => {
    document.body.className = colorPicker.value
})