import * as T from "three";
import { media } from "./memories.js";

// Soft pools of light on the actual wall and floor keep the number of dynamic lights small.
export function lightTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d"),
    gradient = ctx.createRadialGradient(128, 128, 1, 128, 128, 128);
  for (const [radius, alpha] of [
    [0, 1],
    [0.22, 0.63],
    [0.5, 0.24],
    [0.78, 0.045],
    [1, 0],
  ])
    gradient.addColorStop(radius, "rgba(255,255,255," + alpha + ")");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  return new T.CanvasTexture(canvas);
}
export function pool(parent, texture, w, h, color, opacity) {
  const plane = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({
      map: texture,
      color,
      opacity,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  );
  parent.add(plane);
  return plane;
}
export function furnish(scene, far, box, loader, textures, halo) {
  const brass = new T.MeshStandardMaterial({
    color: 0xb39064,
    roughness: 0.36,
    metalness: 0.42,
  });
  const graphite = new T.MeshStandardMaterial({
    color: 0x30282a,
    roughness: 0.6,
  });
  const oak = new T.MeshStandardMaterial({ color: 0x98634e, roughness: 0.57 });
  const matte = new T.MeshBasicMaterial({ color: 0xaca199 });
  const landscapes = ["volunteer-summit-cert", "summit-pic-3", "sca-summit-2", "summit-pic-1"];
  const portraits = ["summit-studio-1", "mest-1", "summit-studio-2"];
  const wallTextures = new Map();
  for (const side of [-1, 1]) {
    for (let i = 0, z = 1.4; z > far + 1; i++, z -= 5.6) {
      if (side === -1 && i === 0) continue;
      const bay = new T.Group();
      bay.position.set(side * 6.23, 0, z);
      bay.rotation.y = (-side * Math.PI) / 2;
      scene.add(bay);
      const wash = pool(bay, halo, 5.2, 5.7, 0xffbc84, 0.36);
      wash.position.set(0, 2.8, 0.016);
      const wide = i % 2 === 0,
        w = wide ? 2.48 : 1.58,
        h = wide ? 1.68 : 2.1;
      box(w + 0.24, h + 0.24, 0.13, graphite, 0, 2.46, 0.1, bay);
      box(w + 0.18, h + 0.18, 0.06, brass, 0, 2.46, 0.18, bay);
      box(w + 0.14, h + 0.14, 0.025, matte, 0, 2.46, 0.22, bay);
      const photos = wide ? landscapes : portraits;
      const index = Math.floor(i / 2) + (side === -1 ? 1 : 0);
      const file = photos[index % photos.length];
      let tex = wallTextures.get(file);
      if (!tex) {
        tex = loader.load(media("wall/" + file + ".webp"), (loaded) => {
          const ratio = (w / h) / (loaded.image.width / loaded.image.height);
          loaded.repeat.set(Math.min(1, ratio), Math.min(1, 1 / ratio));
          loaded.offset.set((1 - loaded.repeat.x) / 2, (1 - loaded.repeat.y) * 0.68);
        });
        tex.colorSpace = T.SRGBColorSpace;
        wallTextures.set(file, tex);
        textures.push(tex);
      }
      const print = new T.Mesh(
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({ map: tex, color: 0xf1e8dc }),
      );
      print.position.set(0, 2.46, 0.242);
      bay.add(print);
      box(0.08, 0.1, 0.47, graphite, 0, 4.08, 0.26, bay);
      box(0.96, 0.07, 0.12, brass, 0, 4.07, 0.52, bay);
      box(
        0.84,
        0.014,
        0.08,
        new T.MeshBasicMaterial({ color: 0xffd7a4 }),
        0,
        4.026,
        0.52,
        bay,
      );
    }
    // Recessed strips and low slatted benches frame the viewing aisle.
    for (let z = -5; z > far + 2; z -= 12) {
      for (const dz of [-0.86, 0.86])
        box(0.67, 0.37, 0.09, graphite, side * 4.85, 0.19, z + dz);
      for (let n = 0; n < 5; n++)
        box(0.119, 0.095, 2.55, oak, side * 4.85 + (n - 2) * 0.145, 0.42, z);
    }
  }
  for (let z = 7; z > far; z -= 2)
    box(12.5, 0.003, 0.014, graphite, 0, 0.002, z);
}
