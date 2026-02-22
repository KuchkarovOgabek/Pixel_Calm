// game.js

let currentLevel = null;
let currentColor = null;

function renderLevel(level) {
  currentLevel = level;

  const field = document.querySelector('.game-field');
  field.innerHTML = '';

  field.style.gridTemplateColumns = `repeat(${level.size}, 25px)`;

  for (let y = 0; y < level.size; y++) {
    for (let x = 0; x < level.size; x++) {

      const pixel = document.createElement('div');
      pixel.classList.add('pixel');

      pixel.dataset.x = x;
      pixel.dataset.y = y;

      field.appendChild(pixel);
    }
  }
}

function setColor(color) {
  currentColor = color;
}

function paintPixel(pixel) {
  if (!currentColor || !currentLevel) return;

  const x = pixel.dataset.x;
  const y = pixel.dataset.y;

  pixel.style.backgroundColor = currentColor;

  const correctColor = currentLevel.data[y][x];

  if (correctColor !== currentColor) {
    pixel.style.opacity = '0.5';
  }
}
