import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const cameraOffset = { x: 0, y: 0 };
export function mountRoom(stage, memories, open) {
  let renderer;
  try {
    renderer = new T.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "low-power",
    });
  } catch {
    stage.innerHTML =
      '<p class="fallback">Choose a memory below to enter its story.</p>';
    return () => {};
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  stage.append(renderer.domElement);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(38, 1, 0.1, 75);
  scene.background = new T.Color(0x14201f);
  scene.fog = new T.FogExp2(0x172422, 0.061);
  const environment = new RoomEnvironment(),
    pmrem = new T.PMREMGenerator(renderer);
  const reflections = pmrem.fromScene(environment, 0.08);
  scene.environment = reflections.texture;
  scene.environmentIntensity = 0.45;
  environment.dispose();
  pmrem.dispose();
  const mat = (color, metalness = 0, roughness = 0.7) =>
    new T.MeshStandardMaterial({ color, metalness, roughness });
  const slate = mat(0x293734, 0.55, 0.32),
    trim = mat(0x48605a, 0.8, 0.23),
    wall = mat(0x293633),
    floor = mat(0x35423e, 0.45, 0.28);
  const lamp = new T.MeshBasicMaterial({ color: 0xa3ffe4 });
  function mesh(parent, geometry, material, x, y, z) {
    const m = new T.Mesh(geometry, material);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  const box = (parent, w, h, d, m, x, y, z) =>
    mesh(parent, new T.BoxGeometry(w, h, d), m, x, y, z);
  box(scene, 28, 0.15, 25, floor, 0, -0.075, 0).receiveShadow = true;
  for (let i = -7; i <= 7; i++) box(scene, 1.96, 7, 0.15, wall, i * 2, 3.4, -4);
  for (const side of [-1, 1]) box(scene, 0.25, 7, 16, wall, side * 8, 3.4, 1);
  const seam = mat(0x1e2a26);
  for (let i = -8; i <= 8; i += 2) {
    box(scene, 0.015, 0.006, 18, seam, i, 0.004, 1);
    box(scene, 20, 0.006, 0.015, seam, 0, 0.004, i);
  }
  scene.add(new T.HemisphereLight(0xc7e7db, 0x736d5a, 2));
  const key = new T.DirectionalLight(0xffe1b1, 2.1);
  key.position.set(-4, 8, 5);
  key.castShadow = true;
  key.shadow.camera.left = -7;
  key.shadow.camera.right = 7;
  scene.add(key);
  const models = [],
    hits = [];
  function hologram(group, geometry, x, y, z, rotation = 0) {
    const p = new T.LineSegments(
      new T.WireframeGeometry(geometry),
      new T.LineBasicMaterial({
        color: 0x88ffe5,
        transparent: true,
        opacity: 0.4,
        blending: T.AdditiveBlending,
      }),
    );
    p.position.set(x, y, z);
    p.rotation.x = rotation;
    group.add(p);
    const skin = mesh(
      group,
      geometry,
      new T.MeshBasicMaterial({
        color: 0x50dabc,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
      x,
      y,
      z,
    );
    skin.rotation.x = rotation;
    const points = new T.Points(
      geometry,
      new T.PointsMaterial({
        size: 0.018,
        color: 0xd3fff0,
        transparent: true,
        opacity: 0.85,
      }),
    );
    points.position.copy(p.position);
    points.rotation.copy(p.rotation);
    group.add(points);
  }
  const textures = [];
  function canvasTexture(w, h, paint) {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    paint(canvas.getContext("2d"));
    const texture = new T.CanvasTexture(canvas);
    texture.colorSpace = T.SRGBColorSpace;
    textures.push(texture);
    return texture;
  }
  const halo = canvasTexture(128, 128, (ctx) => {
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "rgba(87,255,226,.72)");
    gradient.addColorStop(0.26, "rgba(32,234,207,.36)");
    gradient.addColorStop(1, "rgba(0,150,133,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
  });
  memories.forEach((entry, i) => {
    const stand = new T.Group();
    stand.position.set((i - 1) * 3.35, 0, i === 1 ? -0.48 : 0.25);
    scene.add(stand);
    const plinth = box(stand, 1.92, 1.05, 1.24, slate, 0, 0.53, 0);
    plinth.castShadow = true;
    const plate = canvasTexture(512, 132, (ctx) => {
      ctx.fillStyle = "#272f2c";
      ctx.fillRect(0, 0, 512, 132);
      ctx.strokeStyle = "#859185";
      ctx.strokeRect(4, 4, 504, 124);
      ctx.textAlign = "center";
      ctx.fillStyle = "#d8e3d7";
      ctx.font = "20px sans-serif";
      ctx.fillText(entry.type.toUpperCase(), 256, 41);
      ctx.fillStyle = "#faf0d8";
      ctx.font = "46px Georgia";
      ctx.fillText(entry.title, 256, 96);
    });
    mesh(
      stand,
      new T.PlaneGeometry(1.48, 0.38),
      new T.MeshBasicMaterial({ map: plate }),
      0,
      0.67,
      0.623,
    );
    const flare = new T.Sprite(
      new T.SpriteMaterial({
        map: halo,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    );
    flare.position.set(0, 1.25, 0.06);
    flare.scale.set(1.75, 0.8, 1);
    stand.add(flare);
    const haze = flare.clone();
    haze.position.set(0, 2.22, -0.04);
    haze.scale.set(2.35, 1.85, 1);
    stand.add(haze);
    box(stand, 2.02, 0.09, 1.33, trim, 0, 1.1, 0);
    box(stand, 2.04, 0.09, 1.35, slate, 0, 0.055, 0);
    mesh(stand, new T.CylinderGeometry(0.47, 0.47, 0.04, 60), lamp, 0, 1.16, 0);
    const ring = mesh(
      stand,
      new T.TorusGeometry(0.58, 0.011, 6, 64),
      lamp,
      0,
      1.16,
      0,
    );
    ring.rotation.x = Math.PI / 2;
    const beam = mesh(
      stand,
      new T.ConeGeometry(0.63, 1.02, 48, 1, true),
      new T.MeshBasicMaterial({
        color: 0x67ffda,
        transparent: true,
        opacity: 0.075,
        side: T.DoubleSide,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
      0,
      1.67,
      0,
    );
    beam.rotation.z = Math.PI;
    const glow = new T.PointLight(0x5affce, 6, 4);
    glow.position.set(0, 1.4, 0.18);
    stand.add(glow);
    const model = new T.Group();
    model.position.y = 2.24;
    stand.add(model);
    models.push(model);
    if (entry.type === "Project") {
      hologram(
        model,
        new T.BoxGeometry(1.42, 0.88, 0.07, 10, 7, 1),
        0,
        0.12,
        0,
        -0.12,
      );
      hologram(
        model,
        new T.BoxGeometry(1.48, 0.06, 0.88, 12, 1, 7),
        0,
        -0.34,
        0.39,
      );
    } else if (entry.type === "Photographs") {
      hologram(model, new T.BoxGeometry(1.4, 0.85, 0.52, 9, 5, 3), 0, 0, 0);
      hologram(
        model,
        new T.CylinderGeometry(0.32, 0.38, 0.33, 28, 3),
        0.04,
        0,
        0.39,
        Math.PI / 2,
      );
      hologram(model, new T.BoxGeometry(0.44, 0.16, 0.34), -0.25, 0.48, 0);
    } else {
      hologram(
        model,
        new T.BoxGeometry(1.16, 0.55, 0.55, 8, 4, 3),
        0,
        -0.18,
        0,
      );
      for (const x of [-0.32, 0.32])
        hologram(model, new T.TorusGeometry(0.27, 0.067, 6, 22), x, 0.32, 0);
      hologram(
        model,
        new T.CylinderGeometry(0.18, 0.24, 0.3, 18),
        0.61,
        -0.14,
        0.05,
        Math.PI / 2,
      );
    }
    const hit = mesh(
      stand,
      new T.BoxGeometry(2.2, 3, 1.5),
      new T.MeshBasicMaterial({ visible: false }),
      0,
      1.5,
      0.1,
    );
    hit.userData.id = entry.id;
    hits.push(hit);
  });
  const ray = new T.Raycaster(),
    pointer = new T.Vector2();
  let down = null,
    frame = 0,
    camX = 0,
    camY = 0,
    started = performance.now();
  function resize() {
    const { clientWidth: w, clientHeight: h } = stage;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  resize();
  function draw(time) {
    const mobile = stage.clientWidth < 650;
    camX += (cameraOffset.x - camX) * 0.085;
    camY += (cameraOffset.y - camY) * 0.085;
    const z = mobile ? 7.4 : Math.max(6.1, 10.1 / (camera.aspect * 0.68));
    const targetX = mobile ? camX * 3.4 : camX * 0.37;
    camera.position.set(targetX + camX * 0.48, 2.5 + camY * 0.3, z);
    camera.lookAt(targetX, 1.53, -0.1);
    models.forEach((m, i) => {
      const t = reduced ? 0 : (time - started) / 1000;
      m.rotation.y = -0.26 + Math.sin(t * 0.55 + i) * 0.22;
      m.position.y = 2.27 + Math.sin(t * 1.15 + i) * 0.045;
    });
    renderer.render(scene, camera);
    frame = requestAnimationFrame(draw);
  }
  function hitAt(e) {
    const r = stage.getBoundingClientRect();
    pointer.set(
      ((e.clientX - r.left) / r.width) * 2 - 1,
      1 - ((e.clientY - r.top) / r.height) * 2,
    );
    ray.setFromCamera(pointer, camera);
    return ray.intersectObjects(hits)[0]?.object.userData.id;
  }
  stage.onpointerdown = (e) => {
    down = { x: e.clientX, y: e.clientY, start: cameraOffset.x };
    stage.setPointerCapture(e.pointerId);
  };
  stage.onpointermove = (e) => {
    const r = stage.getBoundingClientRect();
    if (e.pointerType === "mouse" && !down && !reduced) {
      cameraOffset.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      cameraOffset.y = 0.5 - (e.clientY - r.top) / r.height;
    }
    if (down)
      cameraOffset.x = T.MathUtils.clamp(
        down.start - ((e.clientX - down.x) / r.width) * 2,
        -1,
        1,
      );
    stage.style.cursor = hitAt(e) ? "pointer" : "grab";
  };
  stage.onpointerup = (e) => {
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8) {
      const id = hitAt(e);
      if (id) open(id);
    }
    down = null;
  };
  stage.onpointercancel = () => {
    down = null;
  };
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    const resources = new Set();
    scene.traverse((o) => {
      if (o.geometry) resources.add(o.geometry);
      if (o.material) resources.add(o.material);
    });
    resources.forEach((r) => r.dispose());
    textures.forEach((texture) => texture.dispose());
    reflections.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
