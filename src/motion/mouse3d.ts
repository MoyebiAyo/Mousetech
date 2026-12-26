import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * The Mouse Technologies mouse: built in code, so there is no model file to load.
 * It floats, turns towards the pointer and clicks when pressed.
 */

const W = 1.02; // half width
const L = 1.62; // half length (front is -z)
const H = 0.92; // height of the hump

/** Maps (u, v) in [-1, 1] squared onto the top shell. v = -1 is the front. */
function surface(u: number, v: number, target: THREE.Vector3) {
  const x = u * Math.sqrt(1 - (v * v) / 2);
  const z = v * Math.sqrt(1 - (u * u) / 2);
  const r = Math.min(1, Math.sqrt(Math.max(0, u * u + v * v - u * u * v * v)));
  const waist = 1 - 0.075 * Math.cos((z + 0.12) * Math.PI) * (1 - z * z * 0.6);
  const hump = 1 - 0.34 * Math.pow(Math.max(0, 0.28 - z), 1.35) - 0.16 * Math.pow(Math.max(0, z - 0.28), 2);
  const y = H * hump * Math.pow(Math.max(0, 1 - Math.pow(r, 3.1)), 0.5);
  return target.set(x * W * waist, y, z * L);
}

const ease = (t: number) => Math.sin((t * Math.PI) / 2); // denser towards the rim

function patch(u0: number, u1: number, v0: number, v1: number, nu: number, nv: number) {
  const positions: number[] = [];
  const normals: number[] = [];
  const index: number[] = [];
  const p = new THREE.Vector3();
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const d = new THREE.Vector3();
  const e = 0.004;
  const clamp = (n: number) => Math.max(-0.9995, Math.min(0.9995, n));

  for (let j = 0; j <= nv; j++) {
    for (let i = 0; i <= nu; i++) {
      const s = u0 + ((u1 - u0) * i) / nu;
      const t = v0 + ((v1 - v0) * j) / nv;
      const u = ease(s);
      const v = ease(t);
      surface(u, v, p);
      surface(clamp(u + e), clamp(v), a);
      surface(clamp(u - e), clamp(v), b);
      surface(clamp(u), clamp(v + e), c);
      surface(clamp(u), clamp(v - e), d);
      const n = c.sub(d).cross(a.sub(b)).normalize();
      positions.push(p.x, p.y, p.z);
      normals.push(n.x, n.y, n.z);
    }
  }
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const k = j * (nu + 1) + i;
      index.push(k, k + nu + 1, k + 1, k + 1, k + nu + 1, k + nu + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  g.setIndex(index);
  return g;
}

function baseShape(scale: number) {
  const shape = new THREE.Shape();
  const p = new THREE.Vector3();
  const steps = 120;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    // walk the rim of the (u, v) square
    const m = Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
    surface(Math.cos(a) / m, Math.sin(a) / m, p);
    if (i === 0) shape.moveTo(p.x * scale, p.z * scale);
    else shape.lineTo(p.x * scale, p.z * scale);
  }
  return shape;
}

export type Mouse3DOptions = {
  color?: string;
  /** Render one still frame and stop. */
  still?: boolean;
  pose?: { x: number; y: number; z: number };
  cable?: boolean;
};

export function createMouse3D(host: HTMLElement, options: Mouse3DOptions = {}) {
  const { color = "#ff5a00", still = false, cable = true } = options;
  const pose = options.pose ?? { x: 0.86, y: 2.62, z: -0.08 };

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
  camera.position.set(0, 0, 10);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.03);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.3;

  const key = new THREE.DirectionalLight("#ffe9d6", 1.9);
  key.position.set(-3, 5, 6);
  const rim = new THREE.DirectionalLight("#ff8a45", 5);
  rim.position.set(5, 1.5, -3);
  const fill = new THREE.PointLight("#ff7a1a", 16, 14);
  fill.position.set(-4, -3, 2);
  scene.add(key, rim, fill);

  const shell = new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.27,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.09,
    side: THREE.DoubleSide,
  });
  const dark = new THREE.MeshStandardMaterial({ color: "#0c0c0d", roughness: 0.5, metalness: 0.2 });
  const rubber = new THREE.MeshStandardMaterial({ color: "#151517", roughness: 0.72 });
  const bone = new THREE.MeshPhysicalMaterial({ color: "#f4efe6", roughness: 0.35, clearcoat: 0.7 });
  const glow = new THREE.MeshBasicMaterial({ color: "#ffd2b0" });

  const body = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const add = (g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D = body) => {
    geometries.push(g);
    const mesh = new THREE.Mesh(g, m);
    parent.add(mesh);
    return mesh;
  };

  // Shell, cut into palm rest and two buttons with a groove between them
  const split = -0.04;
  const gap = 0.012;
  add(patch(-1, 1, split + gap, 1, 72, 56), shell);
  const buttons = [new THREE.Group(), new THREE.Group()];
  add(patch(-1, -gap, -1, split - gap, 44, 48), shell, buttons[0]);
  add(patch(gap, 1, -1, split - gap, 44, 48), shell, buttons[1]);
  buttons.forEach((b) => body.add(b));

  // Dark core shows through the grooves
  const core = add(patch(-1, 1, -1, 1, 48, 48), dark);
  core.scale.set(0.985, 0.972, 0.99);

  // Skirt and sole
  const skirt = new THREE.ExtrudeGeometry(baseShape(0.985), { depth: 0.16, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 4 });
  skirt.rotateX(Math.PI / 2);
  add(skirt, dark).position.y = -0.03;
  const trim = new THREE.ExtrudeGeometry(baseShape(1.004), { depth: 0.045, bevelEnabled: false });
  trim.rotateX(Math.PI / 2);
  add(trim, bone).position.y = 0.012;

  // Wheel slot and scroll wheel
  const slot = add(new THREE.CapsuleGeometry(0.135, 0.36, 8, 20), dark);
  slot.rotation.x = Math.PI / 2 - 0.42;
  slot.position.set(0, 0.6, -0.8);
  slot.scale.set(1, 1, 0.62);
  const wheel = new THREE.Group();
  wheel.position.set(0, 0.55, -0.8);
  const tyre = add(new THREE.CylinderGeometry(0.215, 0.215, 0.15, 40), rubber, wheel);
  tyre.rotation.z = Math.PI / 2;
  const hub = add(new THREE.CylinderGeometry(0.219, 0.219, 0.045, 40), glow, wheel);
  hub.rotation.z = Math.PI / 2;
  const ridge = new THREE.BoxGeometry(0.152, 0.022, 0.022);
  geometries.push(ridge);
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    const m = new THREE.Mesh(ridge, dark);
    m.position.set(0, Math.cos(a) * 0.217, Math.sin(a) * 0.217);
    m.rotation.x = a;
    wheel.add(m);
  }
  body.add(wheel);

  // Side buttons
  for (const z of [0.22, 0.62]) {
    const s = add(new THREE.CapsuleGeometry(0.055, 0.26, 6, 14), dark);
    s.rotation.x = Math.PI / 2;
    s.position.set(-W * 0.93, 0.36, z);
  }

  // Cable
  const cableMaterial = new THREE.MeshPhysicalMaterial({ color: "#f4efe6", roughness: 0.5, clearcoat: 0.4 });
  let cableMesh: THREE.Mesh | null = null;
  const boot = add(new THREE.CylinderGeometry(0.085, 0.115, 0.3, 20), dark);
  boot.rotation.x = Math.PI / 2;
  boot.position.set(0, 0.1, -L - 0.1);
  const drawCable = (t: number) => {
    const w = Math.sin(t * 0.9) * 0.22;
    const q = Math.cos(t * 0.7) * 0.16;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.1, -L - 0.15),
      new THREE.Vector3(0.05, 0.12, -L - 0.75),
      new THREE.Vector3(0.75 + w, 0.35 + q, -L - 1.7),
      new THREE.Vector3(0.1 - w, 0.7, -L - 2.9),
      new THREE.Vector3(-1.5, 1.1 + q, -L - 3.6),
      new THREE.Vector3(-1.1 + w, 1.5, -L - 5.4),
      new THREE.Vector3(1.4, 2.2, -L - 8.4),
    ]);
    const g = new THREE.TubeGeometry(curve, 110, 0.056, 9);
    if (cableMesh) {
      cableMesh.geometry.dispose();
      cableMesh.geometry = g;
    } else {
      cableMesh = new THREE.Mesh(g, cableMaterial);
      body.add(cableMesh);
    }
  };
  if (cable) drawCable(0);

  body.position.y = -0.3;
  const rig = new THREE.Group();
  rig.add(body);
  rig.rotation.set(pose.x, pose.y, pose.z);
  scene.add(rig);

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = camera.aspect < 0.9 ? 10 / Math.max(camera.aspect, 0.62) : 10;
    camera.updateProjectionMatrix();
    if (still) renderer.render(scene, camera);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  const pointer = { x: 0, y: 0 };
  const spin = { scroll: 0, press: [0, 0], pressTo: [0, 0], turn: 0, turnTo: 0 };

  const onMove = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    pointer.x = Math.max(-1.2, Math.min(1.2, ((e.clientX - r.left) / r.width) * 2 - 1));
    pointer.y = Math.max(-1.2, Math.min(1.2, ((e.clientY - r.top) / r.height) * 2 - 1));
  };

  let side = 0;
  /** Presses a button: left for the left half of the mouse, right for the right. */
  const click = (right = false) => {
    side = right ? 1 : 0;
    spin.pressTo[side] = 1;
    window.setTimeout(() => (spin.pressTo[0] = spin.pressTo[1] = 0), 130);
  };

  let frame = 0;
  let visible = true;
  const clock = new THREE.Clock();
  const io = new IntersectionObserver(([entry]) => {
    const was = visible;
    visible = entry.isIntersecting;
    if (visible && !was && !still) loop();
  });

  let lastScroll = window.scrollY;
  function loop() {
    cancelAnimationFrame(frame);
    if (!visible) return;
    frame = requestAnimationFrame(loop);
    const t = clock.getElapsedTime();
    const scrolled = window.scrollY - lastScroll;
    lastScroll = window.scrollY;
    wheel.rotation.x += scrolled * 0.02 + 0.004;
    const k = 0.06;
    rig.rotation.x += (pose.x + pointer.y * 0.3 + Math.sin(t * 0.8) * 0.05 - rig.rotation.x) * k;
    rig.rotation.y += (pose.y + pointer.x * 0.55 + window.scrollY * 0.0009 - rig.rotation.y) * k;
    rig.rotation.z += (pose.z - pointer.x * 0.14 - rig.rotation.z) * k;
    rig.position.y = Math.sin(t * 1.1) * 0.09;
    for (const i of [0, 1]) {
      spin.press[i] += (spin.pressTo[i] - spin.press[i]) * 0.45;
      buttons[i].rotation.x = -spin.press[i] * 0.055;
      buttons[i].position.y = -spin.press[i] * 0.03;
    }
    if (cable) drawCable(t);
    renderer.render(scene, camera);
  }

  if (still) {
    renderer.render(scene, camera);
  } else {
    io.observe(host);
    window.addEventListener("pointermove", onMove, { passive: true });
    loop();
  }

  return {
    click,
    destroy() {
      cancelAnimationFrame(frame);
      visible = false;
      observer.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      geometries.forEach((g) => g.dispose());
      cableMesh?.geometry.dispose();
      [shell, dark, rubber, bone, glow, cableMaterial].forEach((m) => m.dispose());
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
