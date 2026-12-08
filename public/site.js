const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();

const floating = document.querySelector('.floating-wa');
const buttons = document.querySelectorAll('.hero .btn, .cta .btn');
if (floating && 'IntersectionObserver' in window) {
  const visible = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    floating.hidden = visible.size > 0;
  });
  buttons.forEach(button => observer.observe(button));
}
const comparador = document.querySelector('.supervisorio input');
if (comparador) {
  const atualizar = () => {
    comparador.parentElement.style.setProperty('--pos', (Number(comparador.value) * 1.08 - 4) + '%');
  };
  comparador.addEventListener('input', atualizar);
  atualizar();
}
