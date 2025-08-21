documento.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.querySelector('.menu-toggle');
  const menú = document.querySelector('.menu');

  toggleButton.addEventListener('clic', () => {
    menú.classList.toggle('activo');
  });

  // Cerrar menú al hacer clic fuera (opcional)
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !toggleButton.contains(e.target)) {
      menu.classList.remove('activo');
    }
  });
});