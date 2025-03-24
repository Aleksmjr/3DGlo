const validate = () => {
  // Валидация полей с классом .calc-item
  const calcItems = document.querySelectorAll('.calc-item');
  calcItems.forEach((input) => {
    input.addEventListener('input', (event) => {
      if (input.tagName === 'INPUT') {
        // Удаляем все символы, кроме цифр, но позволяем пользователю вводить цифры
        input.value = input.value.replace(/\D/g, ''); // Удаляем все символы, кроме цифр
      }

      // Валидация будет использовать стандартные механизмы браузера для проверки
      input.reportValidity();
    });
  });

  // Валидация для других типов полей
  const validateInput = () => {
    const textInputs = document.querySelectorAll('input[type="text"]');
    const emailInputs = document.querySelectorAll('input[type="email"]');
    const telInputs = document.querySelectorAll('input[type="tel"]');

    textInputs.forEach((input) => {
      input.addEventListener('input', () => {
        // Разрешаем только кириллицу, пробел и дефис
        input.value = input.value.replace(/[^А-Яа-яЁё\s-]/g, '');
      });
    });

    emailInputs.forEach((input) => {
      input.addEventListener('input', () => {
        // Разрешаем только латиницу, цифры и спецсимволы для email
        input.value = input.value.replace(/[^a-zA-Z0-9._!~*-@]/g, '');
      });
    });

    telInputs.forEach((input) => {
      input.addEventListener('input', () => {
        // Разрешаем только цифры, дефис и скобки для телефона
        input.value = input.value.replace(/[^0-9()-]/g, '');
      });
    });
  };

  // Вызов функции для валидации других полей (text, email, tel)
  validateInput();
};

export default validate;
