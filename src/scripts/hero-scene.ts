import gsap from 'gsap';
import {
  ACESFilmicToneMapping,
  CatmullRomCurve3,
  Color,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  OrthographicCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from 'three';

const turn = Math.PI * 2;

function createSculpture() {
  const segments = 192;
  const sides = 32;
  const points = Array.from({ length: 96 }, (_, index) => {
    const angle = turn * index / 96;
    const radius = 1.37 + 0.46 * Math.cos(3 * angle + 0.2);
    return new Vector3(
      radius * Math.cos(2 * angle),
      0.94 * radius * Math.sin(2 * angle),
      0.62 * Math.sin(3 * angle + 0.2) + 0.14 * Math.cos(angle),
    );
  });
  const path = new CatmullRomCurve3(points, true);
  const geometry = new TubeGeometry(path, segments, 0.25, sides, true);
  const positions = geometry.getAttribute('position');
  const normals = geometry.getAttribute('normal');
  const center = new Vector3();
  const axisA = new Vector3();
  const axisB = new Vector3();
  const vertex = new Vector3();
  const normal = new Vector3();

  for (let ring = 0; ring <= segments; ring += 1) {
    const progress = ring / segments;
    const twist = turn * progress + 0.48;
    const tangent = geometry.tangents[ring];
    const width = 0.345 + 0.038 * Math.cos(turn * progress);
    const depth = 0.173 + 0.023 * Math.sin(turn * progress * 2);
    path.getPointAt(progress, center);
    axisA.copy(geometry.normals[ring]).applyAxisAngle(tangent, twist);
    axisB.copy(geometry.binormals[ring]).applyAxisAngle(tangent, twist);

    for (let side = 0; side <= sides; side += 1) {
      const angle = turn * side / sides;
      const x = -Math.cos(angle);
      const y = Math.sin(angle);
      const index = ring * (sides + 1) + side;
      vertex.copy(center).addScaledVector(axisA, x * width).addScaledVector(axisB, y * depth);
      normal.copy(axisA).multiplyScalar(x / width).addScaledVector(axisB, y / depth).normalize();
      positions.setXYZ(index, vertex.x, vertex.y, vertex.z);
      normals.setXYZ(index, normal.x, normal.y, normal.z);
    }
  }

  return new Mesh(geometry, new MeshStandardMaterial({
    color: 0xc5c7ca,
    metalness: 1,
    roughness: 0.23,
    envMapIntensity: 1.25,
  }));
}

function createStudioEnvironment(renderer: WebGLRenderer) {
  const studio = new Scene();
  studio.background = new Color('#29292c');
  const panels = [
    { position: [-3, 2.8, 3], size: [3.8, 4.8], light: 3.3 },
    { position: [3, -0.7, 3.2], size: [1.1, 5.3], light: 3.9 },
    { position: [0, 4.1, -1.2], size: [5.8, 2.2], light: 2.8 },
    { position: [-1.8, -3, 0.7], size: [4.4, 1.2], light: 0.9 },
    { position: [1.2, 0.3, -4], size: [2.8, 2.8], light: 1.5 },
  ] as const;

  const lights = panels.map(({ position, size, light }) => {
    const panel = new Mesh(
      new PlaneGeometry(...size),
      new MeshBasicMaterial({ color: new Color().setRGB(light, light, light) }),
    );
    const [x, y, z] = position;
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
    return panel;
  });

  const generator = new PMREMGenerator(renderer);
  try {
    return generator.fromScene(studio, 0.038);
  } finally {
    generator.dispose();
    for (const light of lights) {
      light.geometry.dispose();
      light.material.dispose();
    }
  }
}

interface SceneElements {
  hero: HTMLElement;
  art: HTMLElement;
  canvas: HTMLCanvasElement;
  getScrollProgress: () => number;
}

export function mountHeroScene({ hero, art, canvas, getScrollProgress }: SceneElements) {
  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  if (!context) return;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  let environment: ReturnType<typeof createStudioEnvironment>;
  try {
    environment = createStudioEnvironment(renderer);
  } catch {
    renderer.dispose();
    return;
  }

  const scene = new Scene();
  scene.environment = environment.texture;
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 25);
  camera.position.z = 8;
  const sculpture = createSculpture();
  sculpture.rotation.set(-0.27, 0.4, -0.16);
  scene.add(sculpture);

  const controller = new AbortController();
  const { signal } = controller;
  const pointer = { x: 0, y: 0 };
  let visible = false;
  let running = false;
  let idleTime = 0;

  function render(_time: number, delta: number) {
    const frameTime = Math.min(delta, 50);
    idleTime = Math.min(4.2, idleTime + frameTime / 1000);
    const drift = 1 - idleTime / 4.2;
    const progress = getScrollProgress();
    const ease = 1 - Math.exp(-frameTime / 155);
    const pitch = -0.27 + pointer.y * 0.18 + progress * 0.24;
    const yaw = 0.4 + pointer.x * 0.29 + Math.sin(idleTime * 0.95) * 0.14 * drift + progress * 0.43;
    const roll = -0.16 + Math.sin(idleTime * 0.72) * 0.075 * drift + progress * 0.15;
    const { x, y, z } = sculpture.rotation;
    const largestChange = Math.max(Math.abs(pitch - x), Math.abs(yaw - y), Math.abs(roll - z));

    if (frameTime > 0 && largestChange < 0.00012) return;

    sculpture.rotation.x += (pitch - sculpture.rotation.x) * ease;
    sculpture.rotation.y += (yaw - sculpture.rotation.y) * ease;
    sculpture.rotation.z += (roll - sculpture.rotation.z) * ease;
    renderer.render(scene, camera);
  }

  function resize() {
    const width = art.clientWidth;
    const height = art.clientHeight;
    if (width === 0 || height === 0) return;

    const aspect = width / height;
    const horizontal = Math.max(4.85, aspect * 4.48) * 0.5;
    const vertical = horizontal / aspect;
    camera.left = -horizontal;
    camera.right = horizontal;
    camera.top = vertical;
    camera.bottom = -vertical;
    camera.updateProjectionMatrix();
    sculpture.position.x = aspect > 1.1 ? 0.14 : 0;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5, 1280 / Math.max(width, height)));
    renderer.setSize(width, height, false);

    if (visible) render(0, 0);
  }

  function updateActivity() {
    const shouldRun = visible && !document.hidden;
    if (running === shouldRun) return;

    running = shouldRun;
    if (running) {
      render(0, 0);
      art.setAttribute('data-scene-ready', '');
      gsap.ticker.add(render);
    } else {
      gsap.ticker.remove(render);
    }
  }

  const intersection = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    updateActivity();
  });
  const dimensions = new ResizeObserver(resize);

  function dispose() {
    if (signal.aborted) return;
    controller.abort();
    intersection.disconnect();
    dimensions.disconnect();
    gsap.ticker.remove(render);
    art.removeAttribute('data-scene-ready');
    sculpture.geometry.dispose();
    sculpture.material.dispose();
    environment.dispose();
    renderer.dispose();
  }

  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const bounds = hero.getBoundingClientRect();
    pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    pointer.y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
  }, { signal, passive: true });
  hero.addEventListener('pointerleave', () => {
    pointer.x = 0;
    pointer.y = 0;
  }, { signal });
  document.addEventListener('visibilitychange', updateActivity, { signal });
  canvas.addEventListener('webglcontextlost', dispose, { signal, once: true });

  resize();
  dimensions.observe(art);
  intersection.observe(art);
  return dispose;
}
