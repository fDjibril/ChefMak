
const boutonHome = document.getElementById('homebtn');
const boutonMenus = document.getElementById('menusbtn');
const boutonContact = document.getElementById('contactbtn');

const section1 = document.getElementById('section1home');
const section2 = document.getElementById('section2menus');
const section3 = document.getElementById('section3contact');

boutonHome.addEventListener('click', function(){
    section1.style.display = 'block';
    section2.style.display = 'none';
    section3.style.display = 'none';
});
boutonMenus.addEventListener('click', function(){
    section1.style.display = 'none';
    section2.style.display = 'block';
    section3.style.display = 'none';
});
boutonContact.addEventListener('click', function(){
    section1.style.display = 'none';
    section2.style.display = 'none';
    section3.style.display = 'block';
});