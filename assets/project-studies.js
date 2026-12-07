// Three static illustrations, composed in a 300 × 128 coordinate space.
(() => {
  const ink = '#11191e';
  const slate = '#50646e';
  const copper = '#b28c65';
  const gold = '#dfb38a';

  function drawPath(ctx, shape, stroke, fill, width = 0.8) {
    const path = new Path2D(shape);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(path);
    }
    if (stroke) {
      ctx.lineWidth = width;
      ctx.strokeStyle = stroke;
      ctx.stroke(path);
    }
  }

  function tile(ctx, x, y, size, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x - size / 2, y - size / 2, size, size);
  }

  function processor(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    for (const depth of [10, 5, 0]) {
      ctx.save();
      ctx.translate(0, depth);
      drawPath(ctx, 'M-25 0 L0 -12 L25 0 L0 12 Z', depth ? slate : copper, ink);
      ctx.restore();
    }
    drawPath(ctx, 'M-12 0 L0 -5.8 L12 0 L0 5.8 Z', copper, '#453a31');
    tile(ctx, 0, 0, 2.8, gold);
    ctx.restore();
  }

  function edge(ctx) {
    for (const offset of [-4, 0, 4]) {
      ctx.save();
      ctx.translate(0, offset);
      drawPath(ctx, 'M19 97 H39 L75 77 H104 L134 60 H152 L191 38 H220', offset ? slate : copper);
      drawPath(ctx, 'M134 60 H154 L192 82 H239 L262 96 H280', offset ? slate : copper);
      ctx.restore();
    }
    processor(ctx, 81, 64, 1.15);
    processor(ctx, 213, 30, 0.82);
    processor(ctx, 220, 74, 0.94);
    tile(ctx, 151, 60, 3.6, gold);
    tile(ctx, 280, 96, 3.6, gold);
  }

  function inference(ctx) {
    // Offset loops connect three groups of points through a common belief state.
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.translate(150, 65);
      ctx.rotate(-0.2);
      ctx.beginPath();
      ctx.ellipse(0, 0, 62 - i * 6.5, 35 - i * 5.1, 0, 0, 2 * Math.PI);
      ctx.lineWidth = 0.75;
      ctx.strokeStyle = ['#495660', '#647076', '#8e8170', '#b08d69', '#c69a72'][i];
      ctx.stroke();
      ctx.restore();
    }
    drawPath(ctx, 'M37 64 C63 64 67 34 95 35 S133 64 150 65 S182 46 198 47 S235 73 263 64', copper);
    drawPath(ctx, 'M37 64 C68 65 67 91 103 91 S137 72 150 65 S180 31 200 39 S237 67 263 64', slate);
    drawPath(ctx, 'M37 64 C62 64 75 54 100 58 S133 84 150 65 S177 76 203 71 S235 62 263 64', '#47555a');
    for (const [x, y] of [[37, 64], [96, 35], [103, 91], [198, 47], [263, 64]]) {
      tile(ctx, x, y, 3.2, copper);
    }
    tile(ctx, 150, 65, 5, gold);
  }

  function character(ctx) {
    // A profile built from connected planes, with the original construction lines visible.
    ctx.save();
    ctx.translate(-4, 0);
    drawPath(ctx, 'M63 51 H232 M71 94 H225 M160 9 V118', '#344146');
    const outline = 'M80 114 L115 98 L125 83 L117 70 L113 48 L122 30 L138 19 L159 14 L177 17 L190 29 L194 44 L192 52 L202 65 L195 68 L194 74 L190 77 L191 82 L183 91 L167 94 L164 104 L184 114 Z';
    drawPath(ctx, outline, copper, '#20292d', 1);
    drawPath(ctx, 'M138 19 L151 33 L174 29 L177 17 Z M151 33 L167 48 L174 29 Z M167 48 L186 47 L193 44 L190 29 L174 29 Z M173 56 L190 71 L195 68 L202 65 L192 52 Z', null, '#403b33');
    drawPath(ctx, 'M122 30 L130 48 L113 48 M122 30 L151 33 L138 19 M130 48 L151 33 L174 29 L190 29 M130 48 L149 53 L167 48 L174 29 M151 33 L149 53 L155 69 L167 48 L186 47 L194 44 M167 48 L173 56 L192 52 M173 56 L155 69 L177 80 L190 71 L195 68 M173 56 L190 71 M177 80 L190 77 M177 80 L183 91 M155 69 L144 85 L167 94 L177 80 M144 85 L125 83 L130 64 L117 70 M130 64 L130 48 L149 53 M130 64 L140 60 L144 68 L139 74 L135 72 M144 85 L145 102 L164 104 M125 83 L145 102 L115 98 M145 102 L134 114 M115 98 L110 114', '#708086');
    drawPath(ctx, 'M167 48 L180 51 L189 49 M182 53 L188 52 M192 52 L202 65 L195 68 M190 77 L184 77 M167 94 L183 91 L191 82', copper);
    for (const [x, y] of [[138, 19], [151, 33], [167, 48], [155, 69], [183, 91]]) {
      tile(ctx, x, y, 2, gold);
    }
    ctx.restore();
  }

  const studies = { edge, inference, character };
  const painted = new Set();

  function render(canvas) {
    const study = studies[canvas.dataset.study];
    const { width, height } = canvas.getBoundingClientRect();
    if (!study || !width || !height) return;
    const density = window.devicePixelRatio || 1;
    const pixelWidth = Math.round(width * density);
    const pixelHeight = Math.round(height * density);
    if (painted.has(canvas) && canvas.width === pixelWidth && canvas.height === pixelHeight) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    painted.add(canvas);
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
    ctx.scale(canvas.width / width, canvas.height / height);
    ctx.fillStyle = '#0e151a';
    ctx.fillRect(0, 0, width, height);
    const scale = Math.min(width / 300, height / 128);
    ctx.translate((width - 300 * scale) / 2, (height - 128 * scale) / 2);
    ctx.scale(scale, scale);
    ctx.lineJoin = 'round';
    for (let x = 14; x < 298; x += 16) {
      for (let y = 16; y < 126; y += 16) tile(ctx, x, y, 1, '#344046');
    }
    study(ctx);
  }

  function mount() {
    const canvases = document.querySelectorAll('canvas[data-study]');
    const observer = new ResizeObserver(entries => entries.forEach(({ target }) => render(target)));
    const nearViewport = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          observer.observe(target);
          nearViewport.unobserve(target);
        }
      }
    }, { rootMargin: '256px' });
    canvases.forEach(canvas => nearViewport.observe(canvas));
    const renderPainted = () => painted.forEach(render);
    window.addEventListener('resize', renderPainted);
    function watchResolution() {
      renderPainted();
      window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`)
        .addEventListener('change', watchResolution, { once: true });
    }
    watchResolution();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
