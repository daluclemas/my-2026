import * as T from "three";
import { furnish, lightTexture, pool } from "./exhibition.js";
import { projectImage } from "./projection.js";
import { media } from "./memories.js";

// The visitor walks down the central aisle. Preserve the viewpoint while a story is open.
const visit = { z: 7, yaw: 0, pitch: 0 };
export function mountRoom(stage, entries, open) {
  const renderer = new T.WebGLRenderer({
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  stage.append(renderer.domElement);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(62, 1, 0.08, 100);
  scene.background = new T.Color(0x110b10);
  scene.fog = new T.FogExp2(0x110b10, 0.053);
  const length = entries.length * 8 + 12,
    far = 9 - length;
  const stone = (c) =>
    new T.MeshStandardMaterial({ color: c, roughness: 0.87 });
  const walls = stone(0x45262e),
    floor = stone(0x382a31),
    ceiling = stone(0x281a21),
    metal = stone(0x292930);
  const glow = (c) => new T.MeshBasicMaterial({ color: c });
  const wine = glow(0x613038);
  function box(w, h, d, material, x, y, z, parent = scene) {
    const obj = new T.Mesh(new T.BoxGeometry(w, h, d), material);
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  }
  box(13, 0.12, length, floor, 0, -0.06, 9 - length / 2);
  box(13, 0.2, length, ceiling, 0, 5.7, 9 - length / 2);
  for (const x of [-6.4, 6.4]) {
    box(0.22, 5.7, length, walls, x, 2.85, 9 - length / 2);
    box(0.09, 0.038, length, wine, x * 0.98, 5.32, 9 - length / 2);
    box(0.07, 0.022, length, wine, x * 0.98, 0.12, 9 - length / 2);
  }
  for (const z of [9, far]) box(13, 5.7, 0.18, walls, 0, 2.85, z);
  for (let z = 5; z > far; z -= 8) {
    box(12.8, 0.24, 0.48, ceiling, 0, 5.39, z);
    const light = new T.PointLight(0xe5868b, 25, 13);
    light.position.set(3, 4.9, z);
    scene.add(light);
  }
  scene.add(new T.HemisphereLight(0xe8bcc2, 0x5b4950, 0.84));
  const textures = [],
    hits = [],
    projections = [];
  function lettering(text, w, h, color) {
    const c = document.createElement("canvas");
    c.width = 1200;
    c.height = 250;
    const ctx = c.getContext("2d");
    ctx.fillStyle = color;
    ctx.font = "italic 138px Georgia";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 600, 125, 1150);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    textures.push(tex);
    return new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
      }),
    );
  }
  const signature = lettering("Dalu’s 2026", 8, 1.8, "#e4c8c4");
  signature.position.set(0, 3.3, far + 0.13);
  scene.add(signature);
  const sideTitle = lettering("Dalu’s 2026", 5, 1, "#cc9fa0");
  sideTitle.position.set(-6.26, 3.8, -1);
  sideTitle.rotation.y = Math.PI / 2;
  scene.add(sideTitle);
  const loader = new T.TextureLoader();
  const halo = lightTexture();
  textures.push(halo);
  const grain = document.createElement("canvas");
  grain.width = grain.height = 192;
  const ctx = grain.getContext("2d"),
    pixels = ctx.createImageData(192, 192);
  let seed = 17;
  for (let i = 0; i < pixels.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const shade = 210 + (seed % 44);
    pixels.data.set([shade, shade, shade, 255], i);
  }
  ctx.putImageData(pixels, 0, 0);
  const finish = new T.CanvasTexture(grain);
  finish.wrapS = finish.wrapT = T.RepeatWrapping;
  finish.repeat.set(5, length / 2.6);
  floor.map = finish;
  floor.bumpMap = finish;
  floor.bumpScale = 0.028;
  floor.roughness = 0.49;
  textures.push(finish);
  furnish(scene, far, box, loader, textures, halo);
  let disposed = false;
  entries.forEach((entry, i) => {
    const side = i % 2 === 0 ? -1 : 1,
      group = new T.Group();
    group.position.set(side * 2.55, 0, -2 - i * 8);
    group.rotation.y = -side * 0.34;
    scene.add(group);
    const brass = stone(0xa08061);
    box(2.72, 0.28, 1.65, metal, 0, 0.14, 0, group);
    box(2.76, 0.035, 1.69, brass, 0, 0.298, 0, group);
    box(2.68, 0.04, 1.6, metal, 0, 0.33, 0, group);
    for (const r of [0.46, 0.55]) {
      const ring = new T.Mesh(
        new T.TorusGeometry(r, 0.013, 6, 72),
        glow(0x9fe9d9),
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.359;
      group.add(ring);
    }
    const bloom = pool(group, halo, 2.5, 1.6, 0x84f2df, 0.94);
    bloom.rotation.x = -Math.PI / 2;
    bloom.position.y = 0.367;
    const spill = pool(group, halo, 4.6, 4.6, 0x7bcec3, 0.21);
    spill.rotation.x = -Math.PI / 2;
    spill.position.y = 0.009;
    const slide =
      entry.type === "Film"
        ? entry.slides[entry.slides.length - 1]
        : entry.slides[0];
    const crop = new T.Vector2(1, 1);
    const texture = loader.load(
      media(entry.projectionImage || slide.poster || slide.file),
      (t) => {
        if (disposed) {
          t.dispose();
          return;
        }
        const aspect = t.image.width / t.image.height,
          frameAspect = 3.45 / 4.48;
        crop.set(
          Math.min(1, frameAspect / aspect),
          Math.min(1, aspect / frameAspect),
        );
      },
    );
    textures.push(texture);
    const picture = projectImage(texture, crop, i);
    picture.position.y = 2.98;
    group.add(picture);
    projections.push(picture);
    const target = box(
      3.45,
      4.65,
      0.85,
      new T.MeshBasicMaterial({ visible: false }),
      0,
      2.98,
      0,
      group,
    );
    target.userData.id = entry.id;
    hits.push(target);
    const haze = pool(group, halo, 2.85, 4.2, 0x6ce4db, 0.11);
    haze.position.set(0, 2.85, -0.22);
    // Light filaments start at the lens and fade before reaching the image.
    const coords = [],
      colors = [];
    for (let n = 0; n < 90; n++) {
      const angle = n * 2.39996,
        r = Math.sqrt((n + 0.5) / 90);
      coords.push(
        0.08 * r * Math.cos(angle),
        0.36,
        0.06 * r * Math.sin(angle),
        1.34 * r * Math.cos(angle),
        1.62 + 0.35 * r,
        0.45 * r * Math.sin(angle),
      );
      colors.push(0.2, 0.68, 0.64, 0, 0, 0);
    }
    const rays = new T.BufferGeometry();
    rays.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
    rays.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    group.add(
      new T.LineSegments(
        rays,
        new T.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.22,
          blending: T.AdditiveBlending,
          depthWrite: false,
        }),
      ),
    );
    const light = new T.PointLight(0x88efdc, 12, 5);
    light.position.set(0, 0.47, 0.18);
    group.add(light);
    box(1.65, 0.2, 0.018, brass, 0, 0.15, 0.836, group);
    const title = lettering(entry.title, 1.52, 0.185, "#fff2d4");
    title.position.set(0, 0.15, 0.85);
    group.add(title);
  });
  const abort = new AbortController(),
    listen = (el, name, fn, opts = {}) =>
      el.addEventListener(name, fn, { ...opts, signal: abort.signal });
  const clamp = T.MathUtils.clamp,
    keys = new Set(),
    ray = new T.Raycaster(),
    pointer = new T.Vector2();
  let z = visit.z,
    yaw = visit.yaw,
    pitch = visit.pitch,
    drag = null,
    frame = 0,
    last = 0;
  function advance(n) {
    visit.z = clamp(visit.z - n, far + 1.8, 7.8);
  }
  function nearest() {
    const index = clamp(Math.round(-z / 8), 0, entries.length - 1);
    return entries[index];
  }
  function hit(e) {
    const r = stage.getBoundingClientRect();
    pointer.set(
      ((e.clientX - r.left) / r.width) * 2 - 1,
      1 - ((e.clientY - r.top) / r.height) * 2,
    );
    ray.setFromCamera(pointer, camera);
    return ray.intersectObjects(hits)[0]?.object.userData.id;
  }
  listen(
    stage,
    "wheel",
    (e) => {
      e.preventDefault();
      advance(clamp(e.deltaY * (e.deltaMode ? 16 : 1) * 0.014, -2, 2));
    },
    { passive: false },
  );
  listen(stage, "pointerdown", (e) => {
    stage.focus();
    stage.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, yaw: visit.yaw, pitch: visit.pitch };
  });
  listen(stage, "pointermove", (e) => {
    if (drag) {
      visit.yaw = drag.yaw + (e.clientX - drag.x) * 0.006;
      visit.pitch = clamp(drag.pitch + (e.clientY - drag.y) * 0.003, -0.6, 0.6);
    } else stage.style.cursor = hit(e) ? "pointer" : "grab";
  });
  listen(stage, "pointerup", (e) => {
    if (drag && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) {
      const id = hit(e);
      if (id) open(id);
    }
    drag = null;
  });
  listen(stage, "pointercancel", () => (drag = null));
  listen(window, "keydown", (e) => {
    if (e.target.closest("button") && e.key === "Enter") return;
    const key = e.key.toLowerCase();
    if (
      [
        "arrowup",
        "arrowdown",
        "arrowleft",
        "arrowright",
        "w",
        "s",
        "a",
        "d",
        "enter",
      ].includes(key)
    ) {
      e.preventDefault();
      keys.add(key);
      if (key === "enter" && !e.repeat) open(nearest().id);
    }
  });
  listen(window, "keyup", (e) => keys.delete(e.key.toLowerCase()));
  listen(window, "blur", () => keys.clear());
  stage.parentElement
    .querySelectorAll("[data-step]")
    .forEach((btn) =>
      listen(btn, "click", () => advance(Number(btn.dataset.step) * 2.2)),
    );
  const observer = new ResizeObserver(() => {
    const w = stage.clientWidth,
      h = stage.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });
  observer.observe(stage);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function draw(t) {
    const dt = Math.min(0.06, (t - last) / 1000);
    last = t;
    if (keys.has("w") || keys.has("arrowup")) advance(dt * 4);
    if (keys.has("s") || keys.has("arrowdown")) advance(-dt * 4);
    if (keys.has("a") || keys.has("arrowleft")) visit.yaw += dt * 1.25;
    if (keys.has("d") || keys.has("arrowright")) visit.yaw -= dt * 1.25;
    const k = reduced ? 1 : 1 - Math.exp(-dt * 12);
    z += (visit.z - z) * k;
    yaw += (visit.yaw - yaw) * k;
    pitch += (visit.pitch - pitch) * k;
    camera.position.set(0, 1.75, z);
    camera.rotation.order = "YXZ";
    camera.rotation.set(pitch, yaw, 0);
    projections.forEach((picture, i) => {
      const phase = reduced ? 0 : t * 0.0011 + i * 0.9;
      picture.position.y = 2.98 + (reduced ? 0 : 0.13 * Math.sin(phase));
      picture.rotation.y = reduced ? 0 : 0.045 * Math.sin(phase * 0.65);
      picture.material.uniforms.clock.value = phase;
      picture.material.uniforms.scale.value =
        stage.clientHeight * renderer.getPixelRatio() * 0.9;
    });
    renderer.render(scene, camera);
    frame = requestAnimationFrame(draw);
  }
  frame = requestAnimationFrame(draw);
  return () => {
    disposed = true;
    abort.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
    const used = new Set(textures);
    scene.traverse((o) => {
      if (o.geometry) used.add(o.geometry);
      if (o.material) used.add(o.material);
    });
    used.forEach((r) => r.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
