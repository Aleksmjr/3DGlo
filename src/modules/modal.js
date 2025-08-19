const modal = () => {
  const modal = document.querySelector('.popup');
  const buttons = document.querySelectorAll('.popup-btn');

  modal.style.visibility = 'hidden'; // Скрываем его с помощью visibility
  modal.style.opacity = 0; // Начальная непрозрачность

  // Проверка на ширину экрана
  if (window.innerWidth < 768) {
    // Если экран меньше 768px, анимация отключается
    modal.style.transition = 'none';
  } else {
    // Иначе, добавляем анимацию
    modal.style.transition = 'opacity 2s ease';
  }

  buttons.forEach((event) => {
    event.addEventListener('click', () => {
      modal.style.display = 'block';
      setTimeout(() => {
        modal.style.visibility = 'visible';
        modal.style.opacity = 1;
      }, 10);
    });
  });

  modal.addEventListener('click', (e) => {
    if (
      !e.target.closest('.popup-content') || // Клик вне контентной области
      e.target.classList.contains('popup-close') // Или на кнопку закрытия
    ) {
      modal.style.opacity = 0;
      setTimeout(() => {
        modal.style.visibility = 'hidden';
      }, 500);
    }
  });
};

export default modal;
