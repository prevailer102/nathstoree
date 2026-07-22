export function hamburgerCode() {
  const hamburger = document.querySelector('.hamburger-js')
const twoHeader = document.querySelector('.secondSide-js')

hamburger.addEventListener('click', () => {
  twoHeader.classList.toggle('active');
  hamburger.classList.toggle('active');
});
};