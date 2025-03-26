// команда, которая импортирует слайдерМодуль с badScript.js

import timer from './modules/timer';
import hiMessage from './modules/todayDate';
import menu from './modules/menu';
import modal from './modules/modal';
import scrollAnimation from './modules/scrollAnimation';
import validate from './modules/validate';
import tabs from './modules/tabs';
import slider from './modules/slider';

// не забывай вызвать)
timer('March 27, 2025 10:35:00');
hiMessage();
menu();
modal();
scrollAnimation();
validate();
tabs();
slider()
