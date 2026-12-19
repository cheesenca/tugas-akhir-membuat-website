let search = document.querySelector('.search-box');
let navbar = document.querySelector('.navbar');

document.querySelector('#search-icon').onclick = () => {
    search.classList.toggle('active');
    navbar.classList.remove('active');
}

document.querySelector('#menu-icon').onclick = () => {
    navbar.classList.toggle('active');
    search.classList.remove('active');
}

window.onscroll = () => {
    navbar.classList.remove('active');
    search.classList.remove('active');
}

let header = document.querySelector('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('shadow', window.scrollY > 0);
});

let news = document.querySelector('.news');

function positionNews() {
    news.style.top = header.offsetHeight + 'px';
    news.style.height = `calc(100vh - ${header.offsetHeight}px)`;
}
positionNews();
window.addEventListener('resize', positionNews);

document.querySelector('#news-icon').onclick = () => {
    positionNews();
    news.classList.toggle('active');
    navbar.classList.remove('active');
    search.classList.remove('active');
}

document.querySelector('#news-close').onclick = () => {
    news.classList.remove('active');
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') news.classList.remove('active');
});
