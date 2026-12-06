export function initHeader() {


const burger = document.getElementById('burger')
const nav = document.getElementById('nav')

burger.addEventListener('click', () => {
    nav.classList.toggle('is-open')
})
}