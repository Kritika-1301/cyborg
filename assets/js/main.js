/* assets/js/main.js */
// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.navbar nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    // animate hamburger
    menuToggle.classList.toggle('open');
  });
}
// Simple reveal-on-scroll using IntersectionObserver
const revealElements = document.querySelectorAll('.section, .hero');
const observerOptions = {
  threshold: 0.1,
};
const revealOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);
revealElements.forEach(el => {
  el.classList.add('invisible'); // start hidden
  revealOnScroll.observe(el);
});
/* Optional CSS classes for animation (add to styles.css)
.invisible { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease-out, transform 0.6s ease-out; }
.visible { opacity: 1; transform: translateY(0); }
*/
