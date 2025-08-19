const hiMessage = () => {
  let today = new Date();
  let year = today.getFullYear();
  let hour = today.getHours();
  let endOfYear = new Date(year, 11, 31);
  let newYear = Math.ceil((endOfYear - today) / (1000 * 60 * 60 * 24)); // Количество дней до нг

  let timeOfDay = '';

  switch (true) {
    case hour >= 6 && hour < 12:
      timeOfDay = 'Доброе Утро';
      break;
    case hour >= 12 && hour < 18:
      timeOfDay = 'Добрый День';
      break;
    case hour >= 18 && hour < 22:
      timeOfDay = 'Добрый Вечер';
      break;
    default:
      timeOfDay = 'Доброй Ночи';
  }
  const getDayOfWeek = () => {
    const daysOfWeek = [
      'Воскресенье', // 0
      'Понедельник', // 1
      'Вторник', // 2
      'Среда', // 3
      'Четверг', // 4
      'Пятница', // 5
      'Суббота', // 6
    ];
    return daysOfWeek[today.getDay()];
  };
  const dayName = getDayOfWeek();

  const sayMessage = () => {
    console.log(`
      ${timeOfDay}
      Сегодня: ${dayName}
      Текущее время: ${today.toLocaleTimeString()}
      До нового года осталось: ${newYear} дней
      `);
  };
  sayMessage();
};
export default hiMessage;
