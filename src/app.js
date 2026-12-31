import "./style.css";
import {review} from "./review.js";
import { memories, media } from "./memories.js";

const app = document.querySelector("#app");
let cleanup = () => {},
  version = 0;
const storyUrl = (id) => "#/memory/" + id;
function opening() {
  const prints = [
    ["volunteer-summit-cert", "My volunteer certificate", ".jpg"],
    ["summit-pic-3", "Me, shining teeth. Lol.", ".jpg"],
    ["mest-1", "Getting ready for MEST", ".jpg"],
    ["portfoilo-1", "One of my two portfolios", ".png"],
    ["summit-studio-1", "SCA Summit shoot", ".jpg"],
    ["x-ray", "My hospital X-ray", ".jpg"],
  ];
  app.innerHTML =
    '<section class="hero"><div class="copy"><div class="byline">My 2026 in summary</div><h1>I <em>survived.</em></h1><p class="quote">My greatest achievement in 2026 was that I survived. As much as I try to downplay it, I went through hell and made it out alive.</p><div class="opening-actions"><a class="review-link" href="#/review">Read my 2026 review</a><a class="cta" href="#/room">Walk with me <span aria-hidden="true">→</span></a></div></div><div class="prints">' +
    prints
      .map(
        ([file, title, extension], i) =>
          '<figure class="print p' +
          (i + 1) +
          '"><img src="' +
          media(file + (extension || ".webp")) +
          '" alt=""><figcaption>' +
          title +
          "</figcaption></figure>",
      )
      .join("") +
    "</div></section>";
}
async function room(current) {
  app.innerHTML = `<section class="room" aria-label="Dalu’s 2026 exhibition"><div class="stage" tabindex="0" aria-label="Walk with W and S or the arrow keys. Drag to look around. Press Enter to open the nearest memory."></div><div class="walk"><p>Scroll to walk · Drag to look · Select a projection</p><div class="walk-controls"><button class="room-back" type="button" aria-label="Back to opening page">← Back</button><button data-step="-1" aria-label="Walk back">↓</button><button data-step="1" aria-label="Walk forward">↑</button></div></div></section>`;
  app.querySelector(".room-back").onclick = () => { location.hash = "#/"; };
  const stage = app.querySelector(".stage");
  try {
    const { mountRoom } = await import("./room.js");
    if (version === current)
      cleanup = mountRoom(
        stage,
        memories,
        (id) => (location.hash = storyUrl(id)),
      );
  } catch {
    if (version !== current) return;
    app.querySelectorAll(".walk p, .walk [data-step]").forEach(el => el.remove());
    stage.innerHTML =
      '<div class="fallback"><h1>Dalu’s 2026</h1>' +
      memories
        .map((m) => '<a href="' + storyUrl(m.id) + '">' + m.title + " ↗</a>")
        .join("") +
      "</div>";
  }
}
function story(m) {
  const film = m.type === "Film",
    reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = 0,
    unlocked = 0,
    timer,
    paused = reduced,
    start = null,
    transition = 0,
    lastWheel = 0;
  app.innerHTML = `<article class="story"><div class="viewport" aria-label="Story carousel"></div><aside class="notes"><a class="back" href="#/room" aria-label="Close story and return to the exhibition">×</a><div class="story-copy"><span class="label">${m.type}</span><h1>${m.title}</h1><p>${m.description}</p>${m.link ? '<a class="project-link" href="' + m.link + '" target="_blank" rel="noopener">View project ↗</a>' : ""}</div><div class="playback"><div class="slide-links"></div><p class="caption"></p><div class="control-row"><span class="count" aria-live="polite"></span>${film ? "" : '<button class="pause"></button>'}<button class="prev" aria-label="Previous slide"><span class="desktop-arrow">↑</span><span class="mobile-arrow">←</span></button><button class="next" aria-label="Next slide"><span class="desktop-arrow">↓</span><span class="mobile-arrow">→</span></button></div></div></aside></article>`;
  const view = app.querySelector(".viewport"),
    prev = app.querySelector(".prev"),
    next = app.querySelector(".next"),
    pause = app.querySelector(".pause");
  function schedule() {
    clearTimeout(timer);
    if (!film && !paused && !document.hidden && index < m.slides.length - 1)
      timer = setTimeout(() => go(1), 7000);
  }
  function controls() {
    prev.disabled = index === 0;
    next.disabled =
      index === m.slides.length - 1 || (film && index >= unlocked);
    next.title =
      film && index >= unlocked ? "Finish this clip to continue" : "Next slide";
    if (pause) {
      pause.textContent = paused ? "Play" : "Pause";
      pause.setAttribute(
        "aria-label",
        paused ? "Resume slideshow" : "Pause slideshow",
      );
    }
    app.querySelector(".count").textContent =
      index + 1 + " / " + m.slides.length;
    const slide = m.slides[index];
    app.querySelector(".caption").textContent = slide.caption;
    const links=app.querySelector(".slide-links");
    links.replaceChildren();
    for(const item of [...(m.resources || []), ...(slide.link ? [{url:slide.link,label:slide.linkLabel || "Open this portfolio"}] : [])]){
      const a=document.createElement("a");a.href=item.url;a.textContent=item.label+" ↗";a.target="_blank";a.rel="noopener";links.append(a);
    }
  }
  function show(direction = 0) {
    const slide = m.slides[index],
      previous = view.lastElementChild,
      layer = document.createElement("div");
    const token = ++transition;
    layer.className = "slide";
    view.querySelectorAll(".slide").forEach((el) => {
      if (el !== previous) el.remove();
    });
    if (previous) {
      previous.setAttribute("inert", "");
      previous.querySelector("video")?.pause();
    }
    if (film) {
      const video = document.createElement("video");
      video.controls = true;
      video.muted = true;
      video.playsInline = true;
      video.poster = media(slide.poster);
      video.setAttribute("aria-label", slide.caption);
      video.onended = () => {
        if (token !== transition) return;
        unlocked = Math.max(unlocked, index + 1);
        controls();
        if (index < m.slides.length - 1) go(1);
      };
      video.src = media(slide.file, true);
      layer.append(video);
      if (!document.hidden) video.play().catch(() => {});
    } else {
      const image = new Image();
      image.src = media(slide.file);
      image.alt = slide.caption;
      layer.append(image);
    }
    view.append(layer);
    if (direction && !reduced) {
      const axis = matchMedia("(max-width:700px)").matches ? "X" : "Y";
      const shift = (value) => "translate" + axis + "(" + value + "%)";
      const options = { duration: 380, easing: "cubic-bezier(.22,.7,.2,1)" };
      layer.animate(
        [{ transform: shift(direction * 100) }, { transform: shift(0) }],
        options,
      );
      if (previous) {
        const out = previous.animate(
          [{ transform: shift(0) }, { transform: shift(-direction * 100) }],
          options,
        );
        out.onfinish = () => previous.remove();
      }
    } else previous?.remove();
    controls();
    schedule();
  }
  function go(step) {
    const target = index + step;
    if (target < 0 || target >= m.slides.length || (film && target > unlocked))
      return;
    index = target;
    show(step);
  }
  prev.onclick = () => go(-1);
  next.onclick = () => go(1);
  if (pause)
    pause.onclick = () => {
      paused = !paused;
      if (!paused && index === m.slides.length - 1) {
        index = 0;
        show(-1);
      } else {
        controls();
        schedule();
      }
    };
  view.ontouchstart = (e) => {
    const t = e.changedTouches[0];
    start = [t.clientX, t.clientY];
  };
  view.ontouchend = (e) => {
    if (!start) return;
    const t = e.changedTouches[0],
      dx = t.clientX - start[0],
      dy = t.clientY - start[1],
      mobile = matchMedia("(max-width:700px)").matches;
    const d = mobile ? dx : dy,
      across = mobile ? dy : dx;
    if (Math.abs(d) > 45 && Math.abs(d) > Math.abs(across)) go(d < 0 ? 1 : -1);
    start = null;
  };
  view.onwheel = (e) => {
    if (Math.abs(e.deltaY) < 12 || Date.now() - lastWheel < 600) return;
    lastWheel = Date.now();
    go(e.deltaY > 0 ? 1 : -1);
  };
  function key(e) {
    if (e.target.tagName === "VIDEO") return;
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (keys[e.key]) {
      e.preventDefault();
      go(keys[e.key]);
    }
  }
  function visibility() {
    if (document.hidden) view.querySelector("video")?.pause();
    schedule();
  }
  document.addEventListener("keydown", key);
  document.addEventListener("visibilitychange", visibility);
  cleanup = () => {
    transition++;
    clearTimeout(timer);
    document.removeEventListener("keydown", key);
    document.removeEventListener("visibilitychange", visibility);
    view.querySelectorAll("video").forEach((v) => {
      v.pause();
      v.removeAttribute("src");
      v.load();
    });
  };
  show();
}
function route() {
  cleanup();
  cleanup = () => {};
  const current = ++version,
    hash = location.hash;
  const memory = memories.find((m) => storyUrl(m.id) === hash),
    inRoom = hash === "#/room",
    inReview = hash === "#/review",
    dark = Boolean(memory || inRoom);
  document.body.classList.toggle("dark", dark);
  document.title =
    (memory?.title || (inRoom ? "The memory room" : inReview ? "My 2026 review" : "My 2026 in Summary")) +
    " · Anukam Chidalu";
  if (memory) story(memory);
  else if (inRoom) room(current);
  else if (inReview) app.innerHTML=review;
  else opening();
  scrollTo(0, 0);
  if (current > 1) app.focus({ preventScroll: true });
}
addEventListener("hashchange", route);
route();
