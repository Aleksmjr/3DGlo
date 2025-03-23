const scrollAnimation = () => {
  let scrollItems = document.querySelectorAll('ul > li > a');

  scrollItems.forEach((item) => {
    item.addEventListener('click', (event) => {
      event.preventDefault();

      const target = document.querySelector(item.getAttribute('href')); // Находим элемент по ID
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'start',
        });
      }
    });
  });
};

export default scrollAnimation;
