const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelectorAll('.nav-links a');

/* toggle menu ONLY on hamburger click */
toggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});

/* close menu when a link is clicked */
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});
