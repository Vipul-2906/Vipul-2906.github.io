const vertexSource = `
  attribute vec2 position;
  varying vec2 uv;
  void main() {
    uv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentSource = `
  precision mediump float;
  varying vec2 uv;
  uniform vec2 pointer;
  uniform float time;

  float hash(vec2 cell) {
    return fract(sin(dot(cell, vec2(27.17, 91.23))) * 437.58);
  }

  void main() {
    vec2 center = vec2(0.53, 0.52) + pointer * 0.12;
    vec2 position = uv - center;
    float edge = 1.0 - smoothstep(0.2, 0.56, length(uv - 0.5));
    float glow = exp(-13.0 * dot(position, position));
    float breathe = 0.86 + 0.14 * sin(time * 0.65);

    vec2 grid = (uv + pointer * 0.021) * vec2(24.0, 21.0);
    vec2 cell = floor(grid);
    float seed = hash(cell);
    vec2 point = 0.18 + 0.64 * vec2(seed, hash(cell + 7.0));
    float radius = length(fract(grid) - point);
    float sparkle = 1.0 - smoothstep(0.015, 0.082, radius);
    sparkle *= step(0.72, seed) * (0.55 + 0.45 * sin(time * 1.1 + seed * 28.0));

    vec3 color = mix(vec3(0.33, 0.14, 0.68), vec3(0.84, 0.72, 1.0), sparkle);
    gl_FragColor = vec4(color, (glow * 0.24 * breathe + sparkle * 0.75) * edge);
  }
`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

function createBackdrop(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false, powerPreference: 'low-power' });
  if (!gl) return null;

  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertex || !fragment) return null;

  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const mesh = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const pointerUniform = gl.getUniformLocation(program, 'pointer');
  const timeUniform = gl.getUniformLocation(program, 'time');

  return (width, height, x, y, time) => {
    if (gl.isContextLost()) return;
    const scale = Math.min(devicePixelRatio, 1.25, 800 / Math.max(width, height));
    const pixelsWide = Math.max(1, Math.round(width * scale));
    const pixelsHigh = Math.max(1, Math.round(height * scale));
    if (canvas.width !== pixelsWide || canvas.height !== pixelsHigh) {
      canvas.width = pixelsWide;
      canvas.height = pixelsHigh;
      gl.viewport(0, 0, pixelsWide, pixelsHigh);
    }
    gl.uniform2f(pointerUniform, x, -y);
    gl.uniform1f(timeUniform, time % 360);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function enableSculpture(stage, motionPreference) {
  const control = stage.querySelector('.sculpture-control');
  const canvas = stage.querySelector('.stage-canvas');
  const hint = stage.querySelector('[data-stage-hint]');
  const coarsePointer = matchMedia('(pointer: coarse)');
  let drawBackdrop = createBackdrop(canvas);
  let width = stage.clientWidth;
  let height = stage.clientHeight;
  let activePointer = null;
  let moved = false;
  let visible = true;
  let animationFrame = 0;
  let tilt = 0;
  let spin = 0;
  let pointerX = 0;
  let pointerY = 0;
  let easedX = 0;
  let easedY = 0;
  let easedTilt = 0;
  let easedSpin = 0;

  function draw(timestamp) {
    animationFrame = 0;
    if (!visible || document.hidden) return;
    const reducedMotion = motionPreference.matches;
    const time = reducedMotion ? 0 : timestamp / 1000;
    const easing = reducedMotion ? 1 : .12;
    easedX += (pointerX - easedX) * easing;
    easedY += (pointerY - easedY) * easing;
    easedTilt += (tilt - easedTilt) * easing;
    easedSpin += (spin - easedSpin) * easing;
    const float = reducedMotion ? 0 : Math.sin(time * 1.25) * 6;
    control.style.setProperty('--shift-x', `${reducedMotion ? 0 : easedX * 13}px`);
    control.style.setProperty('--shift-y', `${float + (reducedMotion ? 0 : easedY * 13)}px`);
    control.style.setProperty('--tilt-x', `${reducedMotion ? 0 : easedY * -9}deg`);
    control.style.setProperty('--tilt-y', `${easedTilt + (reducedMotion ? 0 : easedX * 11)}deg`);
    control.style.setProperty('--spin', `${easedSpin}deg`);
    drawBackdrop?.(width, height, easedX, easedY, time);
    if (!reducedMotion) scheduleDraw();
  }

  function scheduleDraw() {
    if (!animationFrame && visible && !document.hidden) animationFrame = requestAnimationFrame(draw);
  }

  function updateHint() {
    hint.textContent = coarsePointer.matches ? 'SWIPE TO EXPLORE' : 'DRAG TO EXPLORE';
  }

  function rotate(amount) {
    spin = clamp(spin + amount, -35, 35);
    tilt = clamp(tilt + amount * 1.2, -42, 42);
    scheduleDraw();
  }

  stage.addEventListener('pointermove', event => {
    if (!activePointer && (motionPreference.matches || event.pointerType === 'touch')) return;
    const bounds = stage.getBoundingClientRect();
    pointerX = clamp((event.clientX - bounds.left) / bounds.width - .5, -.5, .5);
    pointerY = clamp((event.clientY - bounds.top) / bounds.height - .5, -.5, .5);
    if (activePointer?.id !== event.pointerId) return;
    const delta = event.clientX - activePointer.x;
    moved ||= Math.abs(delta) > 4;
    tilt = clamp(activePointer.tilt + delta * .29, -42, 42);
    spin = clamp(activePointer.spin + delta * .12, -35, 35);
    scheduleDraw();
  });

  stage.addEventListener('pointerleave', () => { pointerX = 0; pointerY = 0; });
  control.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    moved = false;
    activePointer = { id: event.pointerId, x: event.clientX, tilt, spin };
    control.setPointerCapture(event.pointerId);
  });

  control.addEventListener('lostpointercapture', () => {
    activePointer = null;
    pointerX = 0;
    pointerY = 0;
  });

  control.addEventListener('click', event => {
    if (moved && event.detail > 0) return;
    rotate(spin >= 30 ? -45 : 15);
  });

  control.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      rotate(event.key === 'ArrowLeft' ? -12 : 12);
    }
    if (event.key === 'Home') {
      event.preventDefault();
      tilt = 0;
      spin = 0;
      scheduleDraw();
    }
  });

  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    drawBackdrop = null;
  });
  canvas.addEventListener('webglcontextrestored', () => {
    drawBackdrop = createBackdrop(canvas);
    scheduleDraw();
  });

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    scheduleDraw();
  }).observe(stage);

  new ResizeObserver(([entry]) => {
    width = entry.contentRect.width;
    height = entry.contentRect.height;
    scheduleDraw();
  }).observe(stage);

  document.addEventListener('visibilitychange', scheduleDraw);
  motionPreference.addEventListener('change', scheduleDraw);
  coarsePointer.addEventListener('change', updateHint);
  updateHint();
  scheduleDraw();
}
