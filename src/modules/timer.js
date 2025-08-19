const timer = (deadline) => {
  const timerHours = document.getElementById('timer-hours');
  const timerMinutes = document.getElementById('timer-minutes');
  const timerSeconds = document.getElementById('timer-seconds');
  const getTimeRemaining = () => {
    let dateStop = new Date(deadline).getTime();
    let dateNow = new Date().getTime();
    let timeRemaining = (dateStop - dateNow) / 1000;
    let hours = Math.floor(timeRemaining / 60 / 60);
    let minutes = Math.floor((timeRemaining / 60) % 60);
    let seconds = Math.floor(timeRemaining % 60);
    // ? 0 + часы, минуты, секунды / иначе просто часы, минуты, секи
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    return {
      // если ключ и передаваемое значение одинаковы по названию, передаем ток значение
      hours,
      minutes,
      seconds,
      timeRemaining,
      dateNow,
    };
  };
  let getTime = getTimeRemaining();
  if (getTime.dateNow < new Date(deadline).getTime()) {
    const updateClock = () => {
      getTime = getTimeRemaining();
      timerHours.textContent = getTime.hours;
      timerMinutes.textContent = getTime.minutes;
      timerSeconds.textContent = getTime.seconds;
      if (getTime.timeRemaining <= 0) {
        clearInterval(intervalId);
      }
    };
    const intervalId = setInterval(updateClock, 1000);
    updateClock();
  }
};

export default timer;
