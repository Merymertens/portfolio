// Hace aparecer suavemente los bloques al llegar a ellos
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('visible'); observador.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.aparece').forEach((el) => observador.observe(el));
