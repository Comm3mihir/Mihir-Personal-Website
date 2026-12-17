// Packed luminance samples. The display only draws characters.
const ramp = " .:;!+i1xtzvcoX0O8#%M@";
export function mountPortrait(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const ctx = canvas.getContext("2d", { alpha: true })!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0,
    height = 0,
    visible = false,
    frame = 0,
    last = 0,
    start = 0;
  let targetX = 0,
    targetY = 0,
    yaw = 0,
    pitch = 0,
    scroll = 0;
  const map = document.createElement("canvas");
  map.width = 256;
  map.height = 200;
  let dots: {
    x: number;
    y: number;
    depth: number;
    seed: number;
    tone: number;
    release: number;
  }[] = [];
  const atlas = document.createElement("canvas");
  const ink = atlas.getContext("2d")!;
  let tile = 0,
    size = 0;
  const band = canvas.parentElement!.querySelector<HTMLElement>(".eye-band")!;
  function layout() {
    const dpr = Math.min(2, Math.max(1.5, window.devicePixelRatio || 1));
    width = canvas.width = Math.round(canvas.clientWidth * dpr);
    height = canvas.height = Math.round(canvas.clientHeight * dpr);
    if (!width || !height) return;
    const mobile = innerWidth <= 800;
    size = Math.max((mobile ? 4.4 : 5.7) * dpr, height / 138);
    tile = Math.ceil(size * 1.25);
    atlas.width = tile * ramp.length;
    atlas.height = tile * 2;
    ink.textAlign = "center";
    ink.textBaseline = "middle";
    ink.font = "600 " + size * 1.09 + "px monospace";
    for (let i = 1; i < ramp.length; i++) {
      const v = i / ramp.length;
      ink.globalAlpha = Math.min(1, 0.32 + v * 1.25);
      ink.fillStyle =
        "rgb(" +
        Math.round(96 + 159 * v) +
        "," +
        Math.round(134 + 120 * v) +
        ",255)";
      ink.fillText(ramp[i], (i + 0.5) * tile, tile * 0.54);
      ink.fillStyle = "#8bbaff";
      ink.fillText("01<>/{}+"[i % 8], (i + 0.5) * tile, tile * 1.54);
    }
    const mask = document.createElement("canvas");
    const cols = (mask.width = Math.floor(width / (size * 0.61))),
      rows = (mask.height = Math.floor(height / size));
    const g = mask.getContext("2d")!;
    g.scale(cols / width, rows / height);
    const h = Math.min(width / 0.8, height),
      w = h * 0.8;
    g.imageSmoothingQuality = "high";
    g.drawImage(map, (width - w) / 2, (height - h) / 2, w, h);
    const pixels = g.getImageData(0, 0, cols, rows).data;
    dots = [];
    let seed = 91;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const p = 4 * (j * cols + i);
        const tone = (pixels[p] * pixels[p + 3]) / 65025;
        if (tone < 0.025) continue;
        const x = (i + 0.5) / cols - 0.5,
          y = (j + 0.5) / rows - 0.5;
        const u = (x * width) / h,
          v = (y * height) / h;
        // Relative to the center of the portrait, the pupils sit at ±.083, -.14.
        const bowl = (a: number, b: number) => Math.exp(-(a * a + b * b));
        const head = Math.sqrt(
          Math.max(0, 1 - (u / 0.242) ** 2 - ((v + 0.145) / 0.32) ** 2),
        );
        const nose = bowl(u / 0.044, (v + 0.05) / 0.089);
        const eye = bowl((Math.abs(u) - 0.083) / 0.024, (v + 0.14) / 0.017);
        const depth =
          ((0.205 * head +
            0.067 * nose +
            0.031 * eye +
            0.024 * bowl(u / 0.116, (v - 0.045) / 0.065)) *
            h) /
          Math.min(width, height);
        dots.push({
          x,
          y,
          depth,
          tone,
          seed: random(),
          release: random() * 0.65 + 0.24 * (0.5 - y),
        });
      }
    refresh();
  }
  function refresh() {
    if (visible && !document.hidden && !signal.aborted && !frame)
      frame = requestAnimationFrame(draw);
  }
  function draw(now: number) {
    frame = 0;
    if (!visible || document.hidden || signal.aborted) return;
    const still = reduced.matches;
    if (!still && now - last < 30) {
      refresh();
      return;
    }
    const dt = Math.min(100, now - last);
    last = now;
    if (!dots.length) return;
    if (!start) start = now;
    const easing = 1 - Math.exp(-dt / 145);
    yaw += (targetX * 0.19 - yaw) * easing;
    pitch += (targetY * 0.125 - pitch) * easing;
    const rect = canvas.getBoundingClientRect();
    scroll +=
      (Math.min(1, Math.max(0, (innerHeight * 0.14 - rect.top) / rect.height)) -
        scroll) *
      easing;
    const sc = still ? 0 : scroll;
    const turn = still ? 0 : yaw,
      tilt = still ? 0 : pitch;
    const t = still ? 0 : now * 0.001;
    const rise = still ? 1 : Math.min(1, (now - start) / 920);
    ctx.clearRect(0, 0, width, height);
    const radius = Math.min(width, height);
    const ax = Math.sin(turn),
      ay = Math.sin(tilt),
      cx = Math.cos(turn),
      cy = Math.cos(tilt);
    // Match the projected pupil center even when the portrait is width-limited.
    const faceHeight = Math.min(width / 0.8, height);
    const eyeY = -0.14 * faceHeight,
      eyeZ = 0.224 * faceHeight;
    const projected =
      (eyeY * cy + eyeZ * ay) * (1 + ((eyeZ - eyeY * ay) * 0.14) / radius);
    band.style.transform =
      "translateY(calc(-50% + " +
      ((projected / height) * canvas.clientHeight).toFixed(1) +
      "px))";
    band.style.opacity = String(
      Math.min(1, rise * 2) * Math.max(0, 1 - sc * 1.65),
    );
    for (const dot of dots) {
      const { x, y, depth, release, seed, tone } = dot;
      const dissolve = Math.max(0, (sc - release) * 3);
      if (dissolve >= 1 || rise < release * 0.84) continue;
      const z = depth * radius;
      const scale =
        1 + ((z - x * width * ax - y * height * ay) * 0.14) / radius;
      const dx =
        (x * width * cx + z * ax) * scale +
        width * 0.14 * (seed - 0.5) * dissolve;
      const dy =
        (y * height * cy + z * ay) * scale - height * 0.12 * dissolve * seed;
      const wave = Math.sin(t * 1.5 + x * 8 + y * 5);
      const glyph = Math.max(
        1,
        Math.min(
          ramp.length - 1,
          Math.round(
            tone * (ramp.length - 1) + (seed - 0.5) * 3.8 + wave * 0.52,
          ),
        ),
      );
      const flip =
        !still &&
        (rise < release * 0.84 + 0.12 ||
          (t * 0.23 + seed * 19) % 1 < 0.012 + dissolve * 0.25);
      if (dissolve > 0) ctx.globalAlpha = 1 - dissolve;
      ctx.drawImage(
        atlas,
        glyph * tile,
        flip ? tile : 0,
        tile,
        tile,
        Math.round(width * 0.5 + dx - tile * 0.5),
        Math.round(height * 0.5 + dy - tile * 0.5 + (seed - 0.5) * size * 0.22),
        tile,
        tile,
      );
      if (dissolve > 0) ctx.globalAlpha = 1;
    }
    if (!still) refresh();
  }
  fetch("/portrait.bin", { signal })
    .then((r) => r.arrayBuffer())
    .then((buffer) => {
      if (signal.aborted || buffer.byteLength !== map.width * map.height)
        return;
      const ctx = map.getContext("2d")!;
      const pixels = ctx.createImageData(map.width, map.height);
      new Uint8Array(buffer).forEach((v, i) => {
        pixels.data[i * 4] = v;
        pixels.data[i * 4 + 3] = 255;
      });
      ctx.putImageData(pixels, 0, 0);
      layout();
    })
    .catch(() => {});
  const resize = new ResizeObserver(layout);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  resize.observe(canvas);
  observer.observe(canvas);
  reduced.addEventListener("change", refresh, { signal });
  document.addEventListener("visibilitychange", refresh, { signal });
  signal.addEventListener("abort", () => {
    resize.disconnect();
    observer.disconnect();
    cancelAnimationFrame(frame);
  });
  return {
    look(x: number, y: number) {
      targetX = x;
      targetY = y;
    },
  };
}
