console.log('jai shree ram.');

const container = document.getElementById('container');
const resisterBtn = document.getElementById('resister');

const loginBtn = document.getElementById('login');

resisterBtn.addEventListener('click' , () => {
    container.classList.add('active');
});

loginBtn.addEventListener('click' , () => {
    container.classList.remove('active');
});