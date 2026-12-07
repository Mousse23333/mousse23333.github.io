(() => {
  const canvas = document.getElementById('field');
  const slider = document.getElementById('density');
  const value = document.getElementById('density-value');
  const status = document.getElementById('field-status');
  const densityLabel = slider.labels[0].textContent.trim();
  const percentFormat = new Intl.NumberFormat(document.documentElement.lang, {
    style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2,
  });
  const context = canvas.getContext('2d');
  const columns = 39;
  const rows = 26;
  const size = columns * rows;
  const sequence = Array.from({ length: size }, (_, i) => i);

  // Shuffle once so that increasing the density only opens new cells.
  let seed = 1367093;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  for (let i = size - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [sequence[i], sequence[j]] = [sequence[j], sequence[i]];
  }
  const rank = new Uint16Array(size);
  sequence.forEach((cell, index) => { rank[cell] = index + 1; });

  const neighbors = Array.from({ length: size }, (_, i) => {
    const list = [];
    if (i >= columns) list.push(i - columns);
    if (i < size - columns) list.push(i + columns);
    if (i % columns > 0) list.push(i - 1);
    if (i % columns < columns - 1) list.push(i + 1);
    return list;
  });

  function flood(count) {
    const parent = new Int16Array(size).fill(-2);
    const queue = [];
    for (let i = 0; i < columns; i++) {
      if (rank[i] <= count) {
        parent[i] = -1;
        queue.push(i);
      }
    }
    for (let head = 0; head < queue.length; head++) {
      const current = queue[head];
      for (const next of neighbors[current]) {
        if (rank[next] <= count && parent[next] === -2) {
          parent[next] = current;
          queue.push(next);
        }
      }
    }
    return parent;
  }

  // This sample first reaches the bottom when its 601st cell opens.
  const firstCount = 601;
  const outlet = sequence[firstCount - 1];
  const firstFlood = flood(firstCount);
  const path = new Set();
  for (let i = outlet; i >= 0; i = firstFlood[i]) path.add(i);

  // Fixed variations of the same four materials keep each tile stable while dragging.
  const materials = Array.from({ length: size }, (_, i) => {
    const x = i % columns;
    const y = Math.floor(i / columns);
    const tone = random() * 0.55 + (1 + Math.cos(x * 0.33 - y * 0.23)) * 0.225;
    return [
      `rgb(${12 + 6 * tone} ${19 + 7 * tone} ${23 + 9 * tone})`,
      `rgb(${26 + 12 * tone} ${35 + 13 * tone} ${40 + 16 * tone})`,
      `rgb(${113 + 51 * tone} ${79 + 41 * tone} ${55 + 34 * tone})`,
      `rgb(${175 + 27 * tone} ${137 + 30 * tone} ${98 + 25 * tone})`,
    ];
  });

  let lastCount;
  let parent;
  let spans;
  let drawnCount;

  function render() {
    const count = Math.round(Number(slider.value) * size / 100);
    if (lastCount !== count) {
      lastCount = count;
      parent = count === firstCount ? firstFlood : flood(count);
      spans = parent[outlet] !== -2;
      const percentage = percentFormat.format(count / size);
      const label = spans ? status.dataset.connected : status.dataset.disconnected;
      value.value = percentage;
      if (status.textContent !== label) status.textContent = label;
      slider.setAttribute('aria-valuetext', `${densityLabel} ${percentage} · ${label}`);
    }

    const box = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const width = Math.round(box.width * dpr);
    const height = Math.round(box.height * dpr);
    if (!width || !height || !context) return;
    if (drawnCount === count && canvas.width === width && canvas.height === height) return;
    drawnCount = count;
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    context.fillStyle = '#0a1014';
    context.fillRect(0, 0, width, height);
    const gap = Math.max(1, Math.round(Math.min(width / columns, height / rows) * 0.12));
    for (let i = 0; i < size; i++) {
      const col = i % columns;
      const row = Math.floor(i / columns);
      const x = Math.round(col * width / columns);
      const y = Math.round(row * height / rows);
      const w = Math.round((col + 1) * width / columns) - x - gap;
      const h = Math.round((row + 1) * height / rows) - y - gap;
      let material = rank[i] <= count ? 1 : 0;
      if (parent[i] !== -2) material = 2;
      if (spans && path.has(i)) material = 3;
      context.fillStyle = spans && i === outlet ? '#f6dcb1' : materials[i][material];
      context.fillRect(x, y, w, h);
    }
  }

  slider.value = (100 * firstCount / size).toFixed(1);
  slider.addEventListener('input', render);
  new ResizeObserver(render).observe(canvas);
  window.addEventListener('resize', render);
  function watchResolution() {
    render();
    window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`)
      .addEventListener('change', watchResolution, { once: true });
  }
  watchResolution();
})();
