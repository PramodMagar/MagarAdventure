
const menu_btn = document.querySlector('.hamburger');
const mobile_menu = document.querySlector('.mobile-nav');

menu_btn.addEventListener('click', function () {
    menu_btn.classList.toggle('is-active');
    menu_menu.classList.toggle('is-active');

})



var div = document.getElementById('main');
var display = 0;

function hideShow() 
{
    if(display == 1)
    {
        div.style.display = 'block';
        display = 0;
    }
    else 
    {
        div.style.display = 'none';
        display = 1;
    }

}






