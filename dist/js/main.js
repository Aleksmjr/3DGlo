/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./index.js":
/*!******************!*\
  !*** ./index.js ***!
  \******************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _modules_timer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/timer */ \"./modules/timer.js\");\n/* harmony import */ var _modules_todayDate__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/todayDate */ \"./modules/todayDate.js\");\n/* harmony import */ var _modules_menu__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/menu */ \"./modules/menu.js\");\n/* harmony import */ var _modules_modal__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./modules/modal */ \"./modules/modal.js\");\n/* harmony import */ var _modules_scrollAnimation__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./modules/scrollAnimation */ \"./modules/scrollAnimation.js\");\n/* harmony import */ var _modules_validate__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./modules/validate */ \"./modules/validate.js\");\n/* harmony import */ var _modules_tabs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./modules/tabs */ \"./modules/tabs.js\");\n/* harmony import */ var _modules_slider__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./modules/slider */ \"./modules/slider.js\");\n// команда, которая импортирует слайдерМодуль с badScript.js\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n// не забывай вызвать)\r\n(0,_modules_timer__WEBPACK_IMPORTED_MODULE_0__[\"default\"])('March 27, 2025 10:35:00');\r\n(0,_modules_todayDate__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\r\n(0,_modules_menu__WEBPACK_IMPORTED_MODULE_2__[\"default\"])();\r\n(0,_modules_modal__WEBPACK_IMPORTED_MODULE_3__[\"default\"])();\r\n(0,_modules_scrollAnimation__WEBPACK_IMPORTED_MODULE_4__[\"default\"])();\r\n(0,_modules_validate__WEBPACK_IMPORTED_MODULE_5__[\"default\"])();\r\n(0,_modules_tabs__WEBPACK_IMPORTED_MODULE_6__[\"default\"])();\r\n(0,_modules_slider__WEBPACK_IMPORTED_MODULE_7__[\"default\"])()\r\n\n\n//# sourceURL=webpack:///./index.js?");

/***/ }),

/***/ "./modules/menu.js":
/*!*************************!*\
  !*** ./modules/menu.js ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst menu = () => {\r\n  const menuBtn = document.querySelector('.menu'); // Кнопка бургера\r\n  const menu = document.querySelector('menu'); // Само меню\r\n\r\n  const toggleMenu = (event) => {\r\n    const isMenuClick = menu.contains(event.target); // Клик внутри меню\r\n    const isMenuBtnClick = menuBtn.contains(event.target); // Клик по бургеру\r\n    const isCloseBtnClick = event.target.classList.contains('close-btn'); // Клик по крестику\r\n    const isMenuItemClick = event.target.closest('ul>li>a'); // Клик по пункту меню\r\n\r\n    if (isMenuBtnClick) {\r\n      menu.classList.add('active-menu'); // Открываем меню\r\n    } else if (!isMenuClick || isCloseBtnClick || isMenuItemClick) {\r\n      menu.classList.remove('active-menu'); // Закрываем меню\r\n    }\r\n  };\r\n\r\n  document.addEventListener('click', toggleMenu); // Один обработчик на документе\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (menu);\r\n\n\n//# sourceURL=webpack:///./modules/menu.js?");

/***/ }),

/***/ "./modules/modal.js":
/*!**************************!*\
  !*** ./modules/modal.js ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst modal = () => {\r\n  const modal = document.querySelector('.popup');\r\n  const buttons = document.querySelectorAll('.popup-btn');\r\n\r\n  modal.style.visibility = 'hidden'; // Скрываем его с помощью visibility\r\n  modal.style.opacity = 0; // Начальная непрозрачность\r\n\r\n  // Проверка на ширину экрана\r\n  if (window.innerWidth < 768) {\r\n    // Если экран меньше 768px, анимация отключается\r\n    modal.style.transition = 'none';\r\n  } else {\r\n    // Иначе, добавляем анимацию\r\n    modal.style.transition = 'opacity 2s ease';\r\n  }\r\n\r\n  buttons.forEach((event) => {\r\n    event.addEventListener('click', () => {\r\n      modal.style.display = 'block';\r\n      setTimeout(() => {\r\n        modal.style.visibility = 'visible';\r\n        modal.style.opacity = 1;\r\n      }, 10);\r\n    });\r\n  });\r\n\r\n  modal.addEventListener('click', (e) => {\r\n    if (\r\n      !e.target.closest('.popup-content') || // Клик вне контентной области\r\n      e.target.classList.contains('popup-close') // Или на кнопку закрытия\r\n    ) {\r\n      modal.style.opacity = 0;\r\n      setTimeout(() => {\r\n        modal.style.visibility = 'hidden';\r\n      }, 500);\r\n    }\r\n  });\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (modal);\r\n\n\n//# sourceURL=webpack:///./modules/modal.js?");

/***/ }),

/***/ "./modules/scrollAnimation.js":
/*!************************************!*\
  !*** ./modules/scrollAnimation.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst scrollAnimation = () => {\r\n  let scrollItems = document.querySelectorAll('ul > li > a');\r\n\r\n  scrollItems.forEach((item) => {\r\n    item.addEventListener('click', (event) => {\r\n      event.preventDefault();\r\n\r\n      const target = document.querySelector(item.getAttribute('href')); // Находим элемент по ID\r\n      if (target) {\r\n        target.scrollIntoView({\r\n          behavior: 'smooth',\r\n          block: 'center',\r\n          inline: 'start',\r\n        });\r\n      }\r\n    });\r\n  });\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (scrollAnimation);\r\n\n\n//# sourceURL=webpack:///./modules/scrollAnimation.js?");

/***/ }),

/***/ "./modules/slider.js":
/*!***************************!*\
  !*** ./modules/slider.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst dotsBlock = document.querySelector('.portfolio-dots');\r\nif (document.querySelectorAll('.portfolio-item').length > 0) {\r\n  dotsBlock.innerHTML = '';\r\n  document.querySelectorAll('.portfolio-item').forEach(() => {\r\n    const dot = document.createElement('li');\r\n    dot.classList.add('dot');\r\n    dotsBlock.appendChild(dot);\r\n  });\r\n}\r\n\r\nconst slider = () => {\r\n  const sliderBlock = document.querySelector('.portfolio-content');\r\n  const slides = document.querySelectorAll('.portfolio-item');\r\n  const dots = document.querySelectorAll('.dot');\r\n\r\n  let currentSlide = 0;\r\n  let interval;\r\n\r\n  const prevSlide = (elems, index, strClass) => {\r\n    elems[index].classList.remove(strClass);\r\n  };\r\n\r\n  const nextSlide = (elems, index, strClass) => {\r\n    elems[index].classList.add(strClass);\r\n  };\r\n\r\n  const autoSlide = () => {\r\n    prevSlide(slides, currentSlide, 'portfolio-item-active');\r\n    prevSlide(dots, currentSlide, 'dot-active');\r\n    currentSlide++;\r\n\r\n    if (currentSlide >= slides.length) {\r\n      currentSlide = 0;\r\n    }\r\n    nextSlide(slides, currentSlide, 'portfolio-item-active');\r\n    nextSlide(dots, currentSlide, 'dot-active');\r\n  };\r\n  const startSlide = (timer = 1500) => {\r\n    interval = setInterval(autoSlide, timer);\r\n  };\r\n  const stopSlide = () => {\r\n    clearInterval(interval);\r\n  };\r\n\r\n  sliderBlock.addEventListener('click', (e) => {\r\n    e.preventDefault();\r\n\r\n    if (!e.target.matches('.dot, .portfolio-btn')) {\r\n      return;\r\n    }\r\n\r\n    prevSlide(slides, currentSlide, 'portfolio-item-active');\r\n    prevSlide(dots, currentSlide, 'dot-active');\r\n    if (e.target.matches('#arrow-right')) {\r\n      currentSlide++;\r\n    } else if (e.target.matches('#arrow-left')) {\r\n      currentSlide--;\r\n    } else if (e.target.classList.contains('dot')) {\r\n      dots.forEach((dot, index) => {\r\n        if (e.target === dot) {\r\n          currentSlide = index;\r\n        }\r\n      });\r\n    }\r\n    if (currentSlide >= slides.length) {\r\n      currentSlide = 0;\r\n    }\r\n    if (currentSlide < 0) {\r\n      currentSlide = slides.length - 1;\r\n    }\r\n    nextSlide(slides, currentSlide, 'portfolio-item-active');\r\n    nextSlide(dots, currentSlide, 'dot-active');\r\n  });\r\n\r\n  sliderBlock.addEventListener(\r\n    'mouseenter',\r\n    (e) => {\r\n      if (e.target.matches('.dot, .portfolio-btn')) {\r\n        stopSlide();\r\n      }\r\n    },\r\n    true,\r\n  );\r\n\r\n  sliderBlock.addEventListener(\r\n    'mouseleave',\r\n    (e) => {\r\n      if (e.target.matches('.dot, .portfolio-btn')) {\r\n        startSlide(2000);\r\n      }\r\n    },\r\n    true,\r\n  );\r\n\r\n  startSlide(2000);\r\n};\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (slider);\r\n\n\n//# sourceURL=webpack:///./modules/slider.js?");

/***/ }),

/***/ "./modules/tabs.js":
/*!*************************!*\
  !*** ./modules/tabs.js ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst tabs = () => {\r\n  const tabPanel = document.querySelector('.service-header');\r\n  const tabContent = document.querySelectorAll('.service-tab');\r\n  const tabs = document.querySelectorAll('.service-header-tab');\r\n\r\n  tabPanel.addEventListener('click', (e) => {\r\n    if (e.target.closest('.service-header-tab')) {\r\n      const tabBtn = e.target.closest('.service-header-tab');\r\n\r\n      tabs.forEach((tab, index) => {\r\n        if (tab === tabBtn) {\r\n          tab.classList.add('active');\r\n          tabContent[index].classList.remove('d-none');\r\n        } else {\r\n          tab.classList.remove('active');\r\n          tabContent[index].classList.add('d-none');\r\n        }\r\n      });\r\n    }\r\n  });\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (tabs);\r\n\n\n//# sourceURL=webpack:///./modules/tabs.js?");

/***/ }),

/***/ "./modules/timer.js":
/*!**************************!*\
  !*** ./modules/timer.js ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst timer = (deadline) => {\r\n  const timerHours = document.getElementById('timer-hours');\r\n  const timerMinutes = document.getElementById('timer-minutes');\r\n  const timerSeconds = document.getElementById('timer-seconds');\r\n  const getTimeRemaining = () => {\r\n    let dateStop = new Date(deadline).getTime();\r\n    let dateNow = new Date().getTime();\r\n    let timeRemaining = (dateStop - dateNow) / 1000;\r\n    let hours = Math.floor(timeRemaining / 60 / 60);\r\n    let minutes = Math.floor((timeRemaining / 60) % 60);\r\n    let seconds = Math.floor(timeRemaining % 60);\r\n    // ? 0 + часы, минуты, секунды / иначе просто часы, минуты, секи\r\n    hours = hours < 10 ? '0' + hours : hours;\r\n    minutes = minutes < 10 ? '0' + minutes : minutes;\r\n    seconds = seconds < 10 ? '0' + seconds : seconds;\r\n\r\n    return {\r\n      // если ключ и передаваемое значение одинаковы по названию, передаем ток значение\r\n      hours,\r\n      minutes,\r\n      seconds,\r\n      timeRemaining,\r\n      dateNow,\r\n    };\r\n  };\r\n  let getTime = getTimeRemaining();\r\n  if (getTime.dateNow < new Date(deadline).getTime()) {\r\n    const updateClock = () => {\r\n      getTime = getTimeRemaining();\r\n      timerHours.textContent = getTime.hours;\r\n      timerMinutes.textContent = getTime.minutes;\r\n      timerSeconds.textContent = getTime.seconds;\r\n      if (getTime.timeRemaining <= 0) {\r\n        clearInterval(intervalId);\r\n      }\r\n    };\r\n    const intervalId = setInterval(updateClock, 1000);\r\n    updateClock();\r\n  }\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (timer);\r\n\n\n//# sourceURL=webpack:///./modules/timer.js?");

/***/ }),

/***/ "./modules/todayDate.js":
/*!******************************!*\
  !*** ./modules/todayDate.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst hiMessage = () => {\r\n  let today = new Date();\r\n  let year = today.getFullYear();\r\n  let hour = today.getHours();\r\n  let endOfYear = new Date(year, 11, 31);\r\n  let newYear = Math.ceil((endOfYear - today) / (1000 * 60 * 60 * 24)); // Количество дней до нг\r\n\r\n  let timeOfDay = '';\r\n\r\n  switch (true) {\r\n    case hour >= 6 && hour < 12:\r\n      timeOfDay = 'Доброе Утро';\r\n      break;\r\n    case hour >= 12 && hour < 18:\r\n      timeOfDay = 'Добрый День';\r\n      break;\r\n    case hour >= 18 && hour < 22:\r\n      timeOfDay = 'Добрый Вечер';\r\n      break;\r\n    default:\r\n      timeOfDay = 'Доброй Ночи';\r\n  }\r\n  const getDayOfWeek = () => {\r\n    const daysOfWeek = [\r\n      'Воскресенье', // 0\r\n      'Понедельник', // 1\r\n      'Вторник', // 2\r\n      'Среда', // 3\r\n      'Четверг', // 4\r\n      'Пятница', // 5\r\n      'Суббота', // 6\r\n    ];\r\n    return daysOfWeek[today.getDay()];\r\n  };\r\n  const dayName = getDayOfWeek();\r\n\r\n  const sayMessage = () => {\r\n    console.log(`\r\n      ${timeOfDay}\r\n      Сегодня: ${dayName}\r\n      Текущее время: ${today.toLocaleTimeString()}\r\n      До нового года осталось: ${newYear} дней\r\n      `);\r\n  };\r\n  sayMessage();\r\n};\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (hiMessage);\r\n\n\n//# sourceURL=webpack:///./modules/todayDate.js?");

/***/ }),

/***/ "./modules/validate.js":
/*!*****************************!*\
  !*** ./modules/validate.js ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst validate = () => {\r\n  // Валидация полей с классом .calc-item\r\n  const calcItems = document.querySelectorAll('.calc-item');\r\n  calcItems.forEach((input) => {\r\n    input.addEventListener('input', (event) => {\r\n      if (input.tagName === 'INPUT') {\r\n        // Удаляем все символы, кроме цифр, но позволяем пользователю вводить цифры\r\n        input.value = input.value.replace(/\\D/g, ''); // Удаляем все символы, кроме цифр\r\n      }\r\n\r\n      // Валидация будет использовать стандартные механизмы браузера для проверки\r\n      input.reportValidity();\r\n    });\r\n  });\r\n\r\n  // Валидация для других типов полей\r\n  const validateInput = () => {\r\n    const textInputs = document.querySelectorAll('input[type=\"text\"]');\r\n    const emailInputs = document.querySelectorAll('input[type=\"email\"]');\r\n    const telInputs = document.querySelectorAll('input[type=\"tel\"]');\r\n\r\n    textInputs.forEach((input) => {\r\n      input.addEventListener('input', () => {\r\n        // Разрешаем только кириллицу, пробел и дефис\r\n        input.value = input.value.replace(/[^А-Яа-яЁё\\s-]/g, '');\r\n      });\r\n    });\r\n\r\n    emailInputs.forEach((input) => {\r\n      input.addEventListener('input', () => {\r\n        // Разрешаем только латиницу, цифры и спецсимволы для email\r\n        input.value = input.value.replace(/[^a-zA-Z0-9._!~*-@]/g, '');\r\n      });\r\n    });\r\n\r\n    telInputs.forEach((input) => {\r\n      input.addEventListener('input', () => {\r\n        // Разрешаем только цифры, дефис и скобки для телефона\r\n        input.value = input.value.replace(/[^0-9()-]/g, '');\r\n      });\r\n    });\r\n  };\r\n\r\n  // Вызов функции для валидации других полей (text, email, tel)\r\n  validateInput();\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (validate);\r\n\n\n//# sourceURL=webpack:///./modules/validate.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./index.js");
/******/ 	
/******/ })()
;