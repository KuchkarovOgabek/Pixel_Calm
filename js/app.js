// app.js

const screens = {
  menu: document.querySelector('.screen--menu'),
  level: document.querySelector('.screen--level'),
  categories: document.querySelector('.screen--categories'),
  settings: document.querySelector('.screen--settings')
};

function showScreen(name) {
  Object.values(screens).forEach(screen =>
    screen.classList.add('hidden')
  );

  screens[name].classList.remove('hidden');
}

document.addEventListener('click', (e) => {

  const action = e.target.dataset.action;

  if (action === 'play') {
    showScreen('level');

    const level = levels.flags[0];
    renderLevel(level);
  }

  if (action === 'levels') {
    showScreen('categories');
  }

  if (action === 'settings') {
    showScreen('settings');
  }

  if (e.target.dataset.color) {
    setColor(e.target.dataset.color);
  }

  if (e.target.classList.contains('pixel')) {
    paintPixel(e.target);
  }
});
