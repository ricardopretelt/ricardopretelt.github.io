const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > window.innerHeight * 0.6) {
    navbar.classList.add('visible');
  } else {
    navbar.classList.remove('visible');
  }
});
