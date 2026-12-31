# My 2026 in Summary

A personal, interactive yearbook for Anukam Chidalu. The sample archive includes a project, a photo essay and two silent motion studies.

## Run locally

Use Node 22 or later. Run `npm ci` and `npm run dev`. Use `npm run build` for production and `npm run preview` to check the build. Deploy the generated `dist` directory to any static host. No environment variables are required.

## Replace the samples

Edit the entries in `src/memories.js`. Place photos, MP4 clips and video posters in `public/media`. Each entry has a permanent ID, a title, a description and an ordered list of slides. A project can also have a project URL. The opening prints use the same collection of photos. Hash routes support direct links on static hosts.

The 3D gallery loads on demand. Scroll, use the up/down arrows or tap the walking controls to move along the aisle. Drag to look around. Select a projection to open its story. Keyboard visitors can turn with left/right and open the nearest memory with Enter. Closing a story restores the room viewpoint. The exhibit links also work without WebGL. Image stories advance every seven seconds and can be paused. Forward video navigation unlocks when the current clip ends. Reduced-motion preferences disable decorative motion and automatic image changes.

## Assets

Local typefaces are Cormorant Garamond and DM Sans. Their SIL Open Font Licenses are in public/fonts. Sample stock photographs are from Unsplash. The two silent video studies are animated crops of the stock photographs. The project screenshots show a fictional notebook prototype. Replace these sample assets and descriptions with personal material before submitting the archive.

Photo sources on images.unsplash.com: photo-1473116763249-2faaef81ccda (coast), photo-1470770841072-f978cf4d019e (lake), photo-1496181133206-80ce9b88a853 (desk), photo-1477959858617-67f85cf4f1df (city), photo-1448375240586-882707db888b (woods).
