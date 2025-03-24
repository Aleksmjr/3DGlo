const menu = () => {
  const menuBtn = document.querySelector('.menu'); // Кнопка бургера
  const menu = document.querySelector('menu'); // Само меню

  const toggleMenu = (event) => {
    const isMenuClick = menu.contains(event.target); // Клик внутри меню
    const isMenuBtnClick = menuBtn.contains(event.target); // Клик по бургеру
    const isCloseBtnClick = event.target.classList.contains('close-btn'); // Клик по крестику
    const isMenuItemClick = event.target.closest('ul>li>a'); // Клик по пункту меню

    if (isMenuBtnClick) {
      menu.classList.add('active-menu'); // Открываем меню
    } else if (!isMenuClick || isCloseBtnClick || isMenuItemClick) {
      menu.classList.remove('active-menu'); // Закрываем меню
    }
  };

  document.addEventListener('click', toggleMenu); // Один обработчик на документе
};

export default menu;
