/* ============================================================
   creator.js — About > "also on camera" sub-section
   ------------------------------------------------------------
   Copy, topics and buttons come from CONFIG.creator. The videos
   are whatever scripts/fetch-youtube.mjs picked (the newest
   uploads plus the most-viewed one, per creator.youtube), stored
   in assets/youtube.json and refreshed daily by the deploy. They
   show as a stack of cards, each with its own title.

   The player is a plain YouTube embed driven over postMessage,
   so there is no extra API script to load. It is only created
   once the card is near the viewport, starts muted (browsers
   only allow muted autoplay), pauses when scrolled away, and
   unmutes from the speaker button.
   ============================================================ */

const ICONS = {
  yt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>',
  muted: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="m23 9-6 6M17 9l6 6"/></svg>',
  sound: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5L7 4.5Z"/></svg>',
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
};

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* **bold** and [[highlight]] — config text is ours, but escape anyway */
function rich(s) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[\[(.+?)\]\]/g, (_, t) =>
      `<mark class="hl">${stopwatch(t)}${t}</mark>`);
}

/* A tiny ring next to "under 60 seconds" that drains over that many real
   seconds — the duration is read from the highlighted text itself */
function stopwatch(text) {
  const secs = (String(text).match(/(\d+)\s*sec/i) || [])[1];
  if (!secs) return "";
  return `<span class="sw" aria-hidden="true" style="--sw-dur:${secs}s"><svg viewBox="0 0 20 20"><circle class="sw-track" cx="10" cy="11" r="7"/><circle class="sw-run" cx="10" cy="11" r="7" pathLength="100"/><path class="sw-crown" d="M8.5 2.5h3M10 2.5V4"/></svg></span>`;
}

/* ---------- Subscribe: app on phones, web on desktop ---------- */
function subscribeLinks(handle) {
  const path = `www.youtube.com/@${handle}`;
  const web = `https://${path}?sub_confirmation=1`;
  return {
    web,
    // Chrome / most Android browsers and in-app webviews understand intent:
    // URLs; if the app is missing, the browser falls back to the web page.
    android: `intent://${path}?sub_confirmation=1#Intent;scheme=https;package=com.google.android.youtube;S.browser_fallback_url=${encodeURIComponent(web)};end`,
  };
}

function wireSubscribe(btn, handle) {
  const links = subscribeLinks(handle);
  btn.href = links.web;   // desktop + iOS: iOS opens youtube.com links straight in the app (universal link)
  btn.addEventListener("click", (e) => {
    if (/Android/i.test(navigator.userAgent)) {
      e.preventDefault();
      window.location.href = links.android;
    }
  });
}

/* ---------- Which videos ----------
   assets/youtube.json holds { videos: [...] } (newest uploads first, then
   the most-viewed). Older files held a single video; both are read. */
function labelFor(v, list) {
  if (v.role === "mostViewed" || v.pick === "mostViewed") return "Most viewed";
  // the newest of the newest gets its own label
  const newest = list.find((x) => x.role === "latest");
  return newest === v && list.filter((x) => x.role === "latest").length > 1 ? "Just dropped" : "Recently dropped";
}

async function loadVideos(yt) {
  try {
    const res = await fetch("assets/youtube.json", { cache: "no-cache" });
    if (res.ok) {
      const d = await res.json();
      const list = Array.isArray(d.videos) ? d.videos : [d];
      const ok = list.filter((v) => v && /^[\w-]{11}$/.test(v.id));
      if (ok.length) return ok;
    }
  } catch {}
  // Before the first deploy has written the file
  if (yt.fallbackVideoId) {
    return [{ id: yt.fallbackVideoId, isShort: true, aspect: "9 / 16", title: "", role: "latest",
              url: `https://www.youtube.com/shorts/${yt.fallbackVideoId}` }];
  }
  if (/^UC[\w-]{22}$/.test(yt.channelId || "")) {
    // YouTube's auto-generated "recent shorts" playlist starts with the newest Short
    return [{ list: "UUSH" + yt.channelId.slice(2), isShort: true, aspect: "9 / 16", title: "", role: "latest",
              url: `https://www.youtube.com/@${yt.handle}/shorts` }];
  }
  return [];
}

/* ---------- Player ----------
   One YouTube embed at a time, in the front card. YouTube draws its own
   overlays (title bar, share / watch-later buttons, "more videos") at the
   player's edges and whenever it isn't playing. Two things keep them out
   of sight: the iframe is much taller than the card, so the video still
   fills the card exactly while those edge overlays fall outside the clip
   (see .yt-iframe), and our own sharp thumbnail covers the player until it
   is really playing and again whenever it pauses. */
function mountPlayer(frame, video, { muted }) {
  const origin = encodeURIComponent(location.origin);
  const base = "https://www.youtube-nocookie.com/embed/";
  const common = `autoplay=1&mute=1&playsinline=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0&enablejsapi=1&origin=${origin}`;
  const src = video.list
    ? `${base}videoseries?list=${video.list}&loop=1&${common}`
    : `${base}${video.id}?loop=1&playlist=${video.id}&${common}`;

  const iframe = document.createElement("iframe");
  iframe.className = "yt-iframe";
  iframe.src = src;
  iframe.title = video.title ? `YouTube: ${video.title}` : "Video on Saif Made Simple";
  iframe.allow = "autoplay; encrypted-media; picture-in-picture";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.setAttribute("tabindex", "-1");
  frame.prepend(iframe);

  // Commands sent before the embed has loaded would be dropped, so they
  // queue until then (e.g. tapping "unmute" the instant the card appears)
  let loaded = false, heard = false;
  const queue = [];
  const post = (msg) => iframe.contentWindow?.postMessage(JSON.stringify(msg), "*");
  const send = (func, args = []) => {
    const msg = { event: "command", func, args };
    loaded ? post(msg) : queue.push(msg);
  };

  const bar = frame.querySelector(".yt-progress i");
  const state = { muted: true, playing: true };
  const timers = [];

  iframe.addEventListener("load", () => {
    loaded = true;
    queue.splice(0).forEach(post);
    // Ask the player to stream its state back; repeat until it answers,
    // as the official API does, since the first ask can arrive too early
    let tries = 0;
    const ask = () => {
      if (heard || tries++ > 20) return;
      post({ event: "listening", id: "msb-yt", channel: "widget" });
      timers.push(setTimeout(ask, 400));
    };
    ask();
    // If the player never reports back, still reveal the video
    timers.push(setTimeout(() => { if (!heard) frame.classList.add("is-live"); }, 6000));
  });

  const onMessage = (e) => {
    if (e.source !== iframe.contentWindow) return;
    let msg;
    try { msg = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch { return; }
    const info = msg?.info;
    if (!info || typeof info !== "object") return;
    heard = true;
    if (typeof info.currentTime === "number" && info.duration > 0 && bar) {
      bar.style.transform = `scaleX(${Math.min(1, info.currentTime / info.duration)})`;
    }
    // Uncover once frames are really moving; cover again on pause / end
    if (info.playerState === 1 && (info.currentTime ?? 1) > 0.25) frame.classList.add("is-live");
    if (info.playerState === 2 || info.playerState === 0) frame.classList.remove("is-live");
  };
  window.addEventListener("message", onMessage);

  if (!muted) { send("unMute"); send("setVolume", [80]); state.muted = false; }

  return {
    state,
    play() { send("playVideo"); state.playing = true; frame.classList.remove("is-paused"); },
    pause() { send("pauseVideo"); state.playing = false; frame.classList.add("is-paused"); },
    setMuted(m) { send(m ? "mute" : "unMute"); if (!m) send("setVolume", [80]); state.muted = m; },
    destroy() {
      timers.forEach(clearTimeout);
      window.removeEventListener("message", onMessage);
      iframe.remove();
      frame.classList.remove("is-live", "is-paused");
      if (bar) bar.style.transform = "";
    },
  };
}

/* ---------- Render ---------- */
export function initCreator(CONFIG, { socialIcons = {}, reduceMotion = false } = {}) {
  const c = CONFIG.creator;
  const root = document.getElementById("creator");
  if (!root) return;
  if (!c || c.enabled === false) { root.remove(); return; }

  const yt = c.youtube || {};
  const handle = (yt.handle || "").replace(/^@/, "");
  const socials = Object.fromEntries((CONFIG.socials || []).map((s) => [s.icon, s.url]));
  const platforms = (c.platforms || [])
    .filter((k) => socials[k])
    .map((k) => `<a href="${esc(socials[k])}" target="_blank" rel="noopener" aria-label="${esc(k === "twitter" ? "X (Twitter)" : k[0].toUpperCase() + k.slice(1))}">${socialIcons[k] || ""}</a>`)
    .join("");

  root.innerHTML = `
    <div class="creator-copy">
      <p class="creator-eyebrow mono">${esc(c.eyebrow || "")}</p>
      <h3 class="creator-title">${rich(c.title || "")}</h3>
      ${(c.paragraphs || []).map((p) => `<p>${rich(p)}</p>`).join("")}
      <div class="chips creator-topics">${(c.topics || []).map((t) => `<span class="chip">#${esc(t.replace(/\s+/g, ""))}</span>`).join("")}</div>
      <div class="creator-cta">
        <a class="btn btn-solid btn-sub" id="creator-subscribe" target="_blank" rel="noopener">
          <span class="btn-sub-icon">${ICONS.yt}</span>${esc(c.subscribeLabel || "Subscribe")}
        </a>
        ${platforms ? `<div class="socials creator-platforms">${platforms}</div>` : ""}
      </div>
    </div>
    <figure class="creator-media">
      <div class="yt-deck" id="yt-deck" role="group" aria-label="Videos from Saif Made Simple"></div>
      <figcaption class="yt-caption">
        <div class="yt-nav" hidden>
          <button type="button" class="yt-nav-btn" data-step="-1" aria-label="Previous video">${ICONS.prev}</button>
          <span class="yt-count mono" aria-live="polite"></span>
          <button type="button" class="yt-nav-btn" data-step="1" aria-label="Next video">${ICONS.next}</button>
        </div>
        <a class="yt-watch mono" target="_blank" rel="noopener" href="https://www.youtube.com/@${esc(handle)}">Watch on YouTube ${ICONS.ext}</a>
      </figcaption>
    </figure>`;

  wireSubscribe(root.querySelector("#creator-subscribe"), handle);

  const media = root.querySelector(".creator-media");
  loadVideos({ ...yt, handle }).then((videos) => {
    if (!videos.length) { root.classList.add("no-video"); media.remove(); return; }
    setupStack(root, videos, reduceMotion);
  });
}

/* ---------- The stack ----------
   Cards are laid like a pile of books: the front card shows its video,
   and each card behind it sticks out above as a "spine" carrying its
   label and title, so every title is readable at a glance. Tap a spine
   (or use the arrows) to bring that video to the front. */
function setupStack(root, videos, reduceMotion) {
  const deck = root.querySelector("#yt-deck");
  const nav = root.querySelector(".yt-nav");
  const count = root.querySelector(".yt-count");
  const watch = root.querySelector(".yt-watch");
  const n = videos.length;

  // One shape for the whole stack: vertical if any of them is a Short
  const landscape = videos.every((v) => v.isShort === false);
  root.classList.toggle("is-landscape", landscape);
  deck.style.setProperty("--n", n);
  deck.style.aspectRatio = landscape ? "16 / 9" : "9 / 16";
  deck.classList.toggle("is-single", n === 1);

  deck.innerHTML = videos.map((v, i) => {
    const label = labelFor(v, videos);
    const thumb = v.thumb || (v.id ? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` : "");
    return `
      <article class="yt-card" data-i="${i}">
        <div class="yt-frame">
          <div class="yt-poster" aria-hidden="true"${thumb ? ` style="background-image:url('${esc(thumb)}')"` : ""}></div>
          <div class="yt-shade" aria-hidden="true"></div>
          <span class="yt-badge mono"><i class="yt-dot"></i>${esc(label)}</span>
          <p class="yt-card-title">${esc(v.title || "")}</p>
          <button type="button" class="yt-play" aria-label="Play video">${ICONS.play}</button>
          <button type="button" class="yt-mute" aria-pressed="false" aria-label="Unmute video">${ICONS.muted}</button>
          <div class="yt-progress" aria-hidden="true"><i></i></div>
          <button type="button" class="yt-spine" tabindex="-1" aria-label="Play ${esc(label)}: ${esc(v.title || "video")}">
            <i class="yt-dot"></i><span class="yt-spine-label mono">${esc(label)}</span><span class="yt-spine-title">${esc(v.title || "")}</span>
          </button>
        </div>
      </article>`;
  }).join("");

  const cards = [...deck.querySelectorAll(".yt-card")];
  let order = videos.map((_, i) => i);      // order[0] is the front card
  let player = null;
  let muted = true;
  let userPaused = !!reduceMotion;           // reduced motion: nothing starts on its own
  let inView = false;

  const front = () => cards[order[0]];
  const frontFrame = () => front().querySelector(".yt-frame");

  function layout() {
    order.forEach((cardIdx, depth) => {
      const c = cards[cardIdx];
      c.style.setProperty("--d", depth);
      c.classList.toggle("is-front", depth === 0);
      c.querySelector(".yt-spine").tabIndex = depth === 0 ? -1 : 0;
    });
    const v = videos[order[0]];
    watch.href = v.url || watch.href;
    count.textContent = `${order[0] + 1} / ${n}`;
    const f = frontFrame();
    const m = f.querySelector(".yt-mute");
    m.innerHTML = muted ? ICONS.muted : ICONS.sound;
    m.setAttribute("aria-label", muted ? "Unmute video" : "Mute video");
    m.setAttribute("aria-pressed", String(!muted));
    f.classList.toggle("is-unmuted", !muted);
    f.classList.toggle("is-paused", userPaused);
  }

  function start() {
    if (player) return;
    player = mountPlayer(frontFrame(), videos[order[0]], { muted });
    frontFrame().classList.remove("is-paused");
  }
  function stop() {
    if (player) { player.destroy(); player = null; }
  }

  function bringToFront(cardIdx) {
    if (order[0] === cardIdx) return;
    stop();
    order = [cardIdx, ...order.filter((x) => x !== cardIdx)];
    userPaused = false;               // picking a video means "play this"
    layout();
    // let the card travel to the front before its video starts
    setTimeout(() => { if (inView) start(); }, reduceMotion ? 0 : 420);
  }
  function step(dir) {
    const pos = (order[0] + dir + n) % n;
    bringToFront(pos);
  }

  cards.forEach((c, i) => {
    const f = c.querySelector(".yt-frame");
    c.querySelector(".yt-spine").addEventListener("click", (e) => { e.stopPropagation(); bringToFront(i); });

    // Front card: tap to play / pause; back card: tap brings it forward
    f.addEventListener("click", (e) => {
      e.stopPropagation();
      if (order[0] !== i) { bringToFront(i); return; }
      if (!player) { userPaused = false; start(); return; }
      player.state.playing ? player.pause() : player.play();
      userPaused = !player.state.playing;
    });
    c.querySelector(".yt-play").addEventListener("click", (e) => {
      e.stopPropagation();
      userPaused = false;
      if (!player) start(); else player.play();
    });
    c.querySelector(".yt-mute").addEventListener("click", (e) => {
      e.stopPropagation();
      muted = !muted;
      if (!player) { userPaused = false; start(); }
      else player.setMuted(muted);
      if (!muted && !player.state.playing) { player.play(); userPaused = false; }
      layout();
    });
  });

  if (n > 1) {
    nav.hidden = false;
    nav.querySelectorAll("[data-step]").forEach((b) =>
      b.addEventListener("click", () => step(Number(b.dataset.step))));
  }

  layout();

  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      inView = en.isIntersecting;
      if (inView) {
        if (userPaused) continue;
        if (!player) start(); else player.play();
      } else if (player && player.state.playing) {
        player.pause();
        frontFrame().classList.remove("is-paused");   // paused by scrolling, not by the visitor
      }
    }
  }, { threshold: 0.35 });
  io.observe(deck);

  document.addEventListener("visibilitychange", () => {
    if (!player) return;
    if (document.hidden) player.pause();
    else if (!userPaused && inView) player.play();
  });
}
