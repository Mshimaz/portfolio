import {
  CanvasTexture, Color, CylinderGeometry, DirectionalLight, ExtrudeGeometry, Group, Mesh,
  MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry,
  PMREMGenerator, Scene, Shape, ShapeGeometry, SRGBColorSpace, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from './screens';
import { LOGO_BOTTOM, LOGO_TOP } from '../components/logoPaths';

// Sizes are in scene units. The screen keeps the proportions of the screenshots.
const WIDTH = 2;
const BEZEL = .075;
const SCREEN_W = WIDTH - BEZEL * 2;
const SCREEN_H = SCREEN_W * (SCREEN_HEIGHT / SCREEN_WIDTH);
const HEIGHT = SCREEN_H + BEZEL * 2;
const DEPTH = .22;
const BEVEL = .055;
const CORNER = .36;

const REST_YAW = -.38;
const REST_PITCH = .1;
const TURN = Math.PI * 2;
const SLIDE_MS = 420;

function roundedRect(width, height, radius) {
  const x = width / 2;
  const y = height / 2;
  const shape = new Shape();
  shape.moveTo(-x + radius, -y);
  shape.lineTo(x - radius, -y);
  shape.absarc(x - radius, -y + radius, radius, -Math.PI / 2, 0);
  shape.lineTo(x, y - radius);
  shape.absarc(x - radius, y - radius, radius, 0, Math.PI / 2);
  shape.lineTo(-x + radius, y);
  shape.absarc(-x + radius, y - radius, radius, Math.PI / 2, Math.PI);
  shape.lineTo(-x, -y + radius);
  shape.absarc(-x + radius, -y + radius, radius, Math.PI, Math.PI * 1.5);
  return shape;
}

function screenGeometry() {
  const geometry = new ShapeGeometry(roundedRect(SCREEN_W, SCREEN_H, CORNER - BEZEL), 16);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i += 1) {
    uv.setXY(i, position.getX(i) / SCREEN_W + .5, position.getY(i) / SCREEN_H + .5);
  }
  return geometry;
}

function slab(width, height, radius, depth, bevel) {
  const geometry = new ExtrudeGeometry(roundedRect(width - bevel * 2, height - bevel * 2, radius - bevel), {
    depth: depth - bevel * 2, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 6, curveSegments: 20,
  });
  geometry.center();
  return geometry;
}

const easeOut = (t) => 1 - (1 - t) ** 3;

export function createPhoneScene({ container, firstScreen, reducedMotion, onTap }) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  container.append(canvas);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, .04);
  scene.environment = environment.texture;
  room.dispose();
  pmrem.dispose();
  const key = new DirectionalLight('#fff', 2.2);
  key.position.set(-3, 4, 5);
  scene.add(key);
  const camera = new PerspectiveCamera(26, 1, .1, 50);

  const phone = new Group();
  scene.add(phone);

  // Body
  const body = new MeshPhysicalMaterial({ metalness: .35, roughness: .36, clearcoat: .6, clearcoatRoughness: .25 });
  phone.add(new Mesh(slab(WIDTH, HEIGHT, CORNER, DEPTH, BEVEL), body));
  const black = new MeshStandardMaterial({ color: '#050607', roughness: .25 });
  const glass = new Mesh(new ShapeGeometry(roundedRect(WIDTH - .05, HEIGHT - .05, CORNER - .025), 16), black);
  glass.position.z = DEPTH / 2 + .001;
  phone.add(glass);
  const button = (x, y, height) => {
    const mesh = new Mesh(slab(.05, height, .02, .08, .01), body);
    mesh.position.set(x, y, 0);
    phone.add(mesh);
  };
  button(WIDTH / 2 + .005, .75, .62);
  button(-WIDTH / 2 - .005, 1, .38);
  button(-WIDTH / 2 - .005, .52, .38);

  // Screen: the current and next screenshots slide across one shared canvas.
  const surface = document.createElement('canvas');
  surface.width = SCREEN_WIDTH;
  surface.height = SCREEN_HEIGHT;
  const surfaceContext = surface.getContext('2d');
  surfaceContext.drawImage(firstScreen, 0, 0);
  const screenTexture = new CanvasTexture(surface);
  screenTexture.colorSpace = SRGBColorSpace;
  screenTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const screen = new Mesh(screenGeometry(), new MeshBasicMaterial({ map: screenTexture, toneMapped: false }));
  screen.position.z = DEPTH / 2 + .003;
  phone.add(screen);

  // Back: cameras and the logo
  const back = new Group();
  back.rotation.y = Math.PI;
  back.position.z = -DEPTH / 2;
  phone.add(back);
  const cameraPlate = new Mesh(slab(.86, .86, .24, .1, .03), body);
  cameraPlate.position.set(-.47, HEIGHT / 2 - .55, .03);
  back.add(cameraPlate);
  [[-.66, .19], [-.66, -.19], [-.3, 0]].forEach(([x, y]) => {
    const lens = new Mesh(new CylinderGeometry(.155, .155, .06, 40), black);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(x, HEIGHT / 2 - .55 + y, .1);
    back.add(lens);
  });
  const logoCanvas = document.createElement('canvas');
  logoCanvas.width = 256;
  logoCanvas.height = 256;
  const logoTexture = new CanvasTexture(logoCanvas);
  logoTexture.colorSpace = SRGBColorSpace;
  logoTexture.anisotropy = screenTexture.anisotropy;
  const logo = new Mesh(new PlaneGeometry(.95, .95), new MeshBasicMaterial({ map: logoTexture, transparent: true, toneMapped: false }));
  logo.position.set(0, -.1, .004);
  back.add(logo);

  const state = {
    yaw: 0, pitch: 0, targetYaw: REST_YAW, targetPitch: REST_PITCH, leanX: 0, leanY: 0,
    dragging: false, slide: null, current: firstScreen, frame: 0, last: 0, visible: true, disposed: false,
  };

  function drawSlide(now) {
    const { from, to, axis, start } = state.slide;
    const progress = Math.max(0, Math.min((now - start) / SLIDE_MS, 1));
    const offset = easeOut(progress);
    if (axis === 'y') {
      surfaceContext.drawImage(from, 0, 0);
      surfaceContext.drawImage(to, 0, SCREEN_HEIGHT * (1 - offset));
    } else {
      surfaceContext.drawImage(from, -SCREEN_WIDTH * offset, 0);
      surfaceContext.drawImage(to, SCREEN_WIDTH * (1 - offset), 0);
    }
    screenTexture.needsUpdate = true;
    if (progress === 1) state.slide = null;
  }

  function render() {
    phone.rotation.set(state.pitch, state.yaw, 0);
    renderer.render(scene, camera);
  }

  // Frames are drawn only while something is moving.
  function tick(now) {
    state.frame = 0;
    if (state.disposed || !state.visible) return;
    const elapsed = Math.max(0, Math.min((now - state.last) / 1000, .05));
    state.last = now;
    const follow = reducedMotion ? 1 : 1 - Math.exp(-elapsed * (state.dragging ? 24 : 5));
    const goalYaw = state.targetYaw + (state.dragging ? 0 : state.leanX);
    const goalPitch = state.targetPitch + (state.dragging ? 0 : state.leanY);
    state.yaw += (goalYaw - state.yaw) * follow;
    state.pitch += (goalPitch - state.pitch) * follow;
    if (state.slide) drawSlide(now);
    render();
    const moving = Math.abs(goalYaw - state.yaw) + Math.abs(goalPitch - state.pitch) > .0008;
    if (moving || state.slide || state.dragging) wake();
  }

  function wake() {
    if (state.frame || state.disposed) return;
    if (performance.now() - state.last > 100) state.last = performance.now();
    state.frame = requestAnimationFrame(tick);
  }

  // Settle on the front or the back, whichever is closer.
  function settle(yaw) {
    state.targetYaw = Math.round((yaw - REST_YAW) / Math.PI) * Math.PI + REST_YAW;
    state.targetPitch = REST_PITCH;
    wake();
  }

  const isShowingFront = () => Math.cos(state.targetYaw - REST_YAW) > 0;

  // Dragging and tapping
  let pointer = null;
  function onDown(event) {
    if (event.button !== 0 || pointer) return;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, yaw: state.yaw, pitch: state.pitch, moved: 0, speed: 0, time: event.timeStamp, lastX: event.clientX };
    container.setPointerCapture(event.pointerId);
  }
  function onMove(event) {
    if (!pointer || event.pointerId !== pointer.id) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    pointer.moved = Math.max(pointer.moved, Math.hypot(dx, dy));
    if (pointer.moved < 6) return;
    if (!state.dragging) {
      state.dragging = true;
      container.dataset.dragging = 'true';
    }
    const time = Math.max(event.timeStamp - pointer.time, 1);
    pointer.speed = pointer.speed * .6 + ((event.clientX - pointer.lastX) / time) * .4;
    pointer.time = event.timeStamp;
    pointer.lastX = event.clientX;
    state.targetYaw = pointer.yaw + dx * .011;
    if (event.pointerType === 'mouse') state.targetPitch = Math.max(-.6, Math.min(.7, pointer.pitch + dy * .006));
    wake();
  }
  function onUp(event) {
    if (!pointer || event.pointerId !== pointer.id) return;
    const { moved, speed, time } = pointer;
    const cancelled = event.type === 'pointercancel';
    pointer = null;
    state.dragging = false;
    delete container.dataset.dragging;
    if (moved < 6 && !cancelled) {
      onTap(isShowingFront());
      return;
    }
    const throwSpeed = event.timeStamp - time < 80 ? speed : 0;
    settle(state.targetYaw + Math.max(-TURN, Math.min(TURN, throwSpeed * 1.6)));
  }
  container.addEventListener('pointerdown', onDown);
  container.addEventListener('pointermove', onMove);
  container.addEventListener('pointerup', onUp);
  container.addEventListener('pointercancel', onUp);

  // The phone leans slightly toward a mouse.
  function onLean(event) {
    if (event.pointerType !== 'mouse' || reducedMotion || !state.visible) return;
    state.leanX = (event.clientX / window.innerWidth - .5) * .3;
    state.leanY = (event.clientY / window.innerHeight - .5) * .14;
    wake();
  }
  window.addEventListener('pointermove', onLean, { passive: true });

  function resize() {
    const { clientWidth: width, clientHeight: height } = container;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    const spread = 2 * Math.tan((camera.fov * Math.PI) / 360);
    // Leave room for the corners while the phone turns.
    camera.position.z = Math.max((HEIGHT * 1.1) / spread, (WIDTH * 1.2) / (spread * camera.aspect)) + .3;
    camera.updateProjectionMatrix();
    render();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  const visibility = new IntersectionObserver(([entry]) => {
    state.visible = entry.isIntersecting;
    if (state.visible) wake();
  });
  visibility.observe(container);

  function paint() {
    const style = getComputedStyle(document.documentElement);
    const color = (name) => style.getPropertyValue(name).trim();
    body.color = new Color(color('--ink')).lerp(new Color('#fff'), .06);
    const context = logoCanvas.getContext('2d');
    context.clearRect(0, 0, 256, 256);
    context.save();
    context.scale(2.56, 2.56);
    context.lineWidth = 21;
    context.strokeStyle = color('--tint');
    context.stroke(new Path2D(LOGO_TOP));
    context.strokeStyle = color('--spark');
    context.stroke(new Path2D(LOGO_BOTTOM));
    context.restore();
    logoTexture.needsUpdate = true;
    render();
  }
  const themeObserver = new MutationObserver(paint);
  themeObserver.observe(document.documentElement, { attributeFilter: ['data-theme'] });

  paint();
  resize();

  if (import.meta.env.DEV) window.phoneState = Object.assign(state, { render, tick });

  return {
    show(next, axis) {
      if (next === state.current) return;
      if (reducedMotion) {
        surfaceContext.drawImage(next, 0, 0);
        screenTexture.needsUpdate = true;
      } else {
        state.slide = { from: state.current, to: next, axis, start: performance.now() };
      }
      state.current = next;
      if (!isShowingFront()) settle(state.targetYaw + Math.PI);
      wake();
    },
    enter() {
      state.targetYaw = reducedMotion ? REST_YAW : TURN + REST_YAW;
      wake();
    },
    flip() {
      settle(state.targetYaw + Math.PI);
    },
    dispose() {
      state.disposed = true;
      cancelAnimationFrame(state.frame);
      container.removeEventListener('pointerdown', onDown);
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerup', onUp);
      container.removeEventListener('pointercancel', onUp);
      window.removeEventListener('pointermove', onLean);
      resizeObserver.disconnect();
      visibility.disconnect();
      themeObserver.disconnect();
      scene.traverse((object) => {
        object.geometry?.dispose();
        object.material?.dispose();
      });
      screenTexture.dispose();
      logoTexture.dispose();
      environment.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
