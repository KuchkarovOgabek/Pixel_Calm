// ================= STATE =================

const state = {
  currentLevel: null,
  currentColor: null,
  isMouseDown: false
};

// ================= LEVELS =================

function generateVerticalFlag(size, colorIds) {
  const grid = [];

  for (let y = 0; y < size; y++) {
    const row = [];

    for (let x = 0; x < size; x++) {
      const part = Math.floor(x / (size / colorIds.length));
      row.push(colorIds[part]);
    }

    grid.push(row);
  }

  return grid;
}

const levels = {
  flags: [
    {
      id: 1,
      name: "Флаг Франции",
      size: 18,
      colors: {
        1: "#0055A4",
        2: "#FFFFFF",
        3: "#EF4135"
      },
      data: generateVerticalFlag(18, [1, 2, 3])
    }
  ]
};

// ================= UI =================

function showScreen(screenClass) {

  const allScreens = document.querySelectorAll('.screen');

  allScreens.forEach(screen =>
    screen.classList.add('hidden')
  );

  const target = document.querySelector(`.screen--${screenClass}`);

  if (target) {
    target.classList.remove('hidden');
  }
}

function createLevelScreen(level) {
  const main = document.querySelector(".main");

  // удалить старый экран если есть
  const oldScreen = document.querySelector(".screen--level");
  if (oldScreen) oldScreen.remove();

  const section = document.createElement("section");
  section.className = "screen screen--level";

  // Кнопка назад
  const backBtn = document.createElement("button");
  backBtn.textContent = "← Назад";
  backBtn.dataset.action = "back";
  backBtn.className = "back-btn";

  // Кнопка очистки
  const clearBtn = document.createElement("button");
  clearBtn.textContent = "Очистить";
  clearBtn.id = "clear-btn";

  // Заголовок
  const title = document.createElement("h2");
  title.textContent = level.name;

  // Палитра
  const palette = document.createElement("div");
  palette.className = "palette";

  Object.keys(level.colors).forEach(id => {
    const btn = document.createElement("button");
    btn.textContent = id;
    btn.dataset.color = id;
    btn.style.backgroundColor = level.colors[id];
    palette.appendChild(btn);
  });

  // Игровое поле
  const field = document.createElement("div");
  field.className = "game-field";

  section.append(backBtn, clearBtn, title, palette, field);
  main.appendChild(section);

  renderLevel(level);
}

// ================= GAME =================

function renderLevel(level) {
  state.currentLevel = level;

  const field = document.querySelector('.game-field');
  field.innerHTML = '';
  field.style.gridTemplateColumns = `repeat(${level.size}, 25px)`;

  for (let y = 0; y < level.size; y++) {
    for (let x = 0; x < level.size; x++) {

      const pixel = document.createElement('div');
      pixel.classList.add('pixel');

      pixel.dataset.x = x;
      pixel.dataset.y = y;

      pixel.textContent = level.data[y][x];

      field.appendChild(pixel);
    }
  }
}

function setColor(color) {
  state.currentColor = color;
}

function paintPixel(pixel) {
  if (!state.currentColor || !state.currentLevel) return;

  const x = pixel.dataset.x;
  const y = pixel.dataset.y;

  const correctColorId = state.currentLevel.data[y][x];

  pixel.style.backgroundColor =
    state.currentLevel.colors[state.currentColor];

  pixel.textContent = "";

  if (Number(state.currentColor) !== correctColorId) {
    pixel.style.opacity = "0.5";
  }
}

function clearField() {
  const pixels = document.querySelectorAll(".pixel");

  pixels.forEach(pixel => {
    pixel.style.backgroundColor = "";
    pixel.textContent = getColorNumber(pixel);
  });
}

function getColorNumber(pixel) {
  const x = pixel.dataset.x;
  const y = pixel.dataset.y;

  const correctColor = state.currentLevel.data[y][x];

  return Object.keys(state.currentLevel.colors)
    .find(key => state.currentLevel.colors[key] === correctColor);
}

// ================= EVENTS =================

document.addEventListener('mousedown', () => {
  state.isMouseDown = true;
});

document.addEventListener('mouseup', () => {
  state.isMouseDown = false;
});

document.addEventListener('mouseover', (e) => {
  if (state.isMouseDown && e.target.classList.contains('pixel')) {
    paintPixel(e.target);
  }
});

document.addEventListener('click', (e) => {

  const action = e.target.dataset.action;

  if (action === 'play') {
    createLevelScreen(levels.flags[0]);
    showScreen('level');
  }

  if (action === 'levels') {
    showScreen('categories');
  }

  if (action === 'settings') {
    showScreen('settings');
  }

  if (action === 'back') {
    showScreen('menu');
  }

  if (e.target.dataset.color) {
    state.currentColor = Number(e.target.dataset.color);
  }

  if (e.target.classList.contains('pixel')) {
    paintPixel(e.target);
  }

  if (e.target.id === 'clear-btn') {
    clearField();
  }
});
