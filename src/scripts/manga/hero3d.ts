// Hero scene: manga ink art on depth planes + toon-shaded, ink-outlined 3D props. Desktop only, lazy-loaded.
import * as THREE from 'three';
import { OutlineEffect } from 'three/addons/effects/OutlineEffect.js';

type Layer = { src: string; z: number };

export function mountHero(canvas: HTMLCanvasElement) {
  const cover = canvas.closest<HTMLElement>('.cover')!;
  const layers: Layer[] = JSON.parse(canvas.dataset.layers || '[]');
  const sceneArt = canvas.dataset.scene === '1'; // illustrated scene already has the character + laptop
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.25));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const effect = new OutlineEffect(renderer, { defaultThickness: 0.006, defaultColor: [0, 0, 0] });

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0a0a);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  // 3-step toon ramp (black / gray / white) — the manga look.
  const ramp = new THREE.DataTexture(new Uint8Array([60, 150, 255]), 3, 1, THREE.RedFormat);
  ramp.minFilter = ramp.magFilter = THREE.NearestFilter;
  ramp.needsUpdate = true;
  const toon = (color: number) => new THREE.MeshToonMaterial({ color, gradientMap: ramp });
  scene.add(new THREE.AmbientLight(0xffffff, 1.1));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(-4, 6, 8);
  scene.add(key);

  // --- ink art planes (backdrop, or generated parallax layers if present) ---
  const loader = new THREE.TextureLoader();
  const planes: { mesh: THREE.Mesh; aspect: number; z: number }[] = [];
  const addPlane = (src: string, z: number, transparent: boolean) => new Promise<void>(res => {
    loader.load(src, tex => {
      tex.colorSpace = THREE.SRGBColorSpace;
      const aspect = tex.image.width / tex.image.height;
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent, opacity: transparent || sceneArt ? 1 : 0.7, depthWrite: !transparent });
      mat.userData.outlineParameters = { visible: false };
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
      mesh.position.z = z;
      scene.add(mesh);
      planes.push({ mesh, aspect, z });
      res();
    }, undefined, () => res());
  });
  // Reuse the optimized image Astro emitted for this viewport.
  const backdrop = cover.querySelector<HTMLImageElement>('.cover-bg img')!;
  const art = layers.length
    ? Promise.all(layers.map((l, i) => addPlane(l.src, l.z, i > 0)))
    : addPlane(backdrop.currentSrc || backdrop.src, -12, false);

  // --- props ---
  const props = new THREE.Group();
  scene.add(props);

  // Laptop with a little terminal on screen.
  const termCanvas = document.createElement('canvas');
  termCanvas.width = 512; termCanvas.height = 320;
  const g = termCanvas.getContext('2d')!;
  const lines = ['$ tisiops plan --env staging', '✓ validated  ✓ approved', '$ terraform apply', '$ docker compose up -d', '✓ deployed to prod'];
  const drawTerm = (n: number, caret: boolean) => {
    g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, 512, 320);
    g.fillStyle = '#0a0a0a'; g.fillRect(0, 0, 512, 34);
    ['#ffffff', '#aaaaaa', '#666666'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(22 + i * 20, 17, 6, 0, 7); g.fill(); });
    g.font = '600 24px "JetBrains Mono", monospace';
    lines.slice(0, n).forEach((l, i) => { g.fillStyle = l.startsWith('✓') ? '#d7192a' : '#0a0a0a'; g.fillText(l, 20, 78 + i * 44); });
    if (caret) { g.fillStyle = '#0a0a0a'; g.fillRect(20, 60 + Math.min(n, lines.length - 1) * 44 + (n >= lines.length ? 44 : 0), 14, 26); }
  };
  drawTerm(0, true);
  const termTex = new THREE.CanvasTexture(termCanvas);
  termTex.colorSpace = THREE.SRGBColorSpace;
  const laptop = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.12, 1.6), toon(0xe8e8e8));
  const lid = new THREE.Group();
  const lidBox = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.55, 0.08), toon(0x2a2a2a));
  lidBox.position.y = 0.78;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.375), new THREE.MeshBasicMaterial({ map: termTex }));
  (screen.material as THREE.Material).userData.outlineParameters = { visible: false };
  screen.position.set(0, 0.78, 0.045);
  lid.add(lidBox, screen);
  lid.position.set(0, 0.06, -0.78);
  lid.rotation.x = -0.28;
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshBasicMaterial({ color: 0xd7192a }));
  led.position.set(1.0, 0.08, 0.7);
  laptop.add(base, lid, led);
  laptop.position.set(0.7, -3.0, 1.0);
  laptop.rotation.set(0.4, -0.35, 0.05);
  laptop.scale.setScalar(0.72);
  if (!sceneArt && canvas.dataset.nolaptop !== '1') props.add(laptop);

  // A floating </> built from five strokes, behind the cover lettering.
  const glyph = new THREE.Group();
  const stroke = new THREE.BoxGeometry(0.085, 0.34, 0.1);
  const paper = toon(0xf4f1ea), red = toon(0xd7192a);
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) {
      const line = new THREE.Mesh(stroke, paper);
      line.rotation.z = side * end * 0.84;
      line.position.set(side * 0.4, end * 0.1, 0);
      glyph.add(line);
    }
  }
  const slash = new THREE.Mesh(stroke, red);
  slash.scale.y = 2;
  slash.rotation.z = -0.34;
  glyph.add(slash);
  glyph.position.set(-1.4, 3.05, -2);
  if (!sceneArt) props.add(glyph);
  const clouds: THREE.Group[] = [];
  const puff = new THREE.SphereGeometry(1, 18, 12);
  [[5.8, 2.7, -5, 1.05], [-6.4, 4.6, -7, 1.5]].forEach(([x, y, z, s]) => {
    const c = new THREE.Group();
    [[0, 0, 0.55], [0.6, 0.12, 0.45], [-0.6, 0.05, 0.42], [0.25, 0.35, 0.4]].forEach(([px, py, r]) => {
      const m = new THREE.Mesh(puff, toon(0xffffff));
      m.position.set(px, py, 0);
      m.scale.setScalar(r);
      c.add(m);
    });
    c.position.set(sceneArt ? -Math.abs(x) : x, y + (sceneArt ? 0.6 : 0), z);
    c.scale.setScalar(s);
    clouds.push(c);
    if (!sceneArt) props.add(c);
  });

  // Stars.
  const starGeo = new THREE.BufferGeometry();
  const pts = new Float32Array(240 * 3);
  for (let i = 0; i < 240; i++) pts.set([(Math.random() - 0.5) * 30, Math.random() * 10 - 1, -8 - Math.random() * 3], i * 3);
  starGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, transparent: true, opacity: 0.85 }));
  (stars.material as THREE.Material).userData.outlineParameters = { visible: false };
  scene.add(stars);

  // --- sizing ---
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    for (const p of planes) {
      const dist = camera.position.z - p.z;
      const viewH = 2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const visH = viewH * (sceneArt ? 1.06 : 1.15);
      const visW = visH * camera.aspect;
      const hh = Math.max(visH, visW / p.aspect);
      p.mesh.scale.set(hh * p.aspect, hh, 1);
      // Keep the top of an illustrated scene (his face) in frame: align plane top with the view top.
      if (sceneArt) p.mesh.position.y = (visH - hh) / 2 + (visH - viewH) / 2 - 0.2;
    }
  };
  new ResizeObserver(resize).observe(canvas);

  // --- loop ---
  const mouse = new THREE.Vector2(), aim = new THREE.Vector2();
  cover.addEventListener('pointermove', e => mouse.set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5));
  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (min-width: 981px)');
  let visible = false, ready = false, raf = 0, frame = 0, last = 0;
  const t0 = performance.now();
  // Keep the decorative canvas at 30 fps, independent of the display refresh rate.
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    if (now - last < 1000 / 30 - 1) return;
    const step = Math.min((now - last) * 0.06, 3);
    last = now;
    const t = (now - t0) / 1000;
    aim.lerp(mouse, 1 - Math.pow(0.95, step));
    const scrollK = Math.min(1, scrollY / innerHeight);
    camera.position.x = aim.x * 1.6;
    camera.position.y = -aim.y * 1.0 - scrollK * 1.5;
    camera.lookAt(0, -scrollK * 0.8, -3);
    laptop.position.y = -3.0 + Math.sin(t * 0.9) * 0.1;
    laptop.rotation.y = -0.35 + Math.sin(t * 0.4) * 0.08;
    glyph.rotation.set(0.12, Math.sin(t * 0.8) * 0.5, 0.23);
    glyph.position.y = 3.05 + Math.sin(t) * 0.12;
    clouds.forEach((c, i) => { c.position.x += 0.0025 * step * (i % 2 ? -1 : 1); const maxX = sceneArt ? 1 : 9; if (c.position.x > maxX) c.position.x = -9; if (c.position.x < -9) c.position.x = maxX; });
    (stars.material as THREE.PointsMaterial).opacity = 0.65 + Math.sin(t * 2) * 0.2;
    const n = Math.floor(t * 1.2) % (lines.length + 4);
    if (laptop.parent && n !== frame) { frame = n; drawTerm(Math.min(n, lines.length), n % 2 === 0); termTex.needsUpdate = true; }
    effect.render(scene, camera);
  };
  const setRunning = () => {
    const enabled = ready && motion.matches;
    cover.classList.toggle('has-3d', enabled && planes.length > 0);
    const should = enabled && visible && !document.hidden && !document.querySelector('dialog[open]');
    if (should && !raf) raf = requestAnimationFrame(tick);
    if (!should && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; setRunning(); }).observe(canvas);
  document.addEventListener('visibilitychange', setRunning);
  motion.addEventListener('change', setRunning);
  document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('toggle', setRunning));

  art.then(() => {
    resize();
    ready = true;
    setRunning();
    canvas.classList.add('ready');
  });
}
