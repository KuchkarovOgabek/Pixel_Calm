// levels.js
  function generateFranceFlag(size) {
    const grid = [];

    for (let y = 0; y < size; y++) {
      const row = [];

      for (let x = 0; x < size; x++) {
        if (x < size / 3) row.push('blue');
        else if (x < size * 2 / 3) row.push('white');
        else row.push('red');
      }

      grid.push(row);
    }

    return grid;
  }
  const levels = {
    flags: [
      {
        id: 1,
        name: 'Флаг Франции',
        size: 16,
        data: generateFranceFlag(16)
      }
    ]
  };
