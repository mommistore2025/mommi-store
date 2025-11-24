// Анимация появления карточек (с последовательной задержкой)
// + небольшая оптимизация для мобильных (уменьшаем задержки на слабых устройствах)

document.addEventListener('DOMContentLoaded', () => {
  const cards = Array.from(document.querySelectorAll('.product-card'));

  // Intersection Observer — показывает карточку, когда она видна
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;

        // если задержки ещё нет — назначим последовательную задержку по индексу
        if (!el.dataset.animated) {
          const index = cards.indexOf(el);
          // базовая задержка в миллисекундах
          const baseDelay = 120;
          // уменьшаем задержку на мобильных чтобы не ждать
          const isMobile = window.matchMedia('(max-width: 600px)').matches;
          const delay = isMobile ? Math.max(40, baseDelay - 80) * index : baseDelay * index;
          el.style.transitionDelay = (delay / 1000) + 's';
          el.dataset.animated = '1';
        }

        el.classList.add('show');
        // перестаём наблюдать — достаточно 1-го появления
        obs.unobserve(el);
      }
    });
  }, {
    threshold: 0.18
  });

  cards.forEach(card => observer.observe(card));
});

function setLang(lang) {
    document.querySelectorAll('.lang').forEach((el) => {
        el.classList.remove('active');
    });

    document.getElementById(`lang-${lang}`).classList.add('active');
}