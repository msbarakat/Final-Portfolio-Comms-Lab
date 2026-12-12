/* ============================================================
   MARIAM BARAKAT PORTFOLIO: script.js
   What this file does:
     1. settings: my email and the links
     2. the project info + the SVG posters
     3. routing (which page is showing, based on the # in the address)
     4. the home desk: flashlight, lit objects, secrets
     5. the projects film strip + the project case file
     6. about page: skills, socials, contact form
     7. the radio (background music)
   ============================================================ */


/* ---------- 1. SETTINGS ---------- */

// const makes a variable that can't be reassigned (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)
const EMAIL = "msbarakat.08@gmail.com";

// the project and social links
const LINKS = {
  trapped: "https://msbarakat.github.io/project1-trapped-film/",
  comic: "https://irmafirma.github.io/Project2_CommsLab/",
  sound: "https://irmafirma.github.io/Project3_CommsLab/",
  heist: "https://mariam9766.github.io/CommLab-Project4-TheHeist/",
  linkedin: "https://www.linkedin.com/in/mariam-barakat-7a5884380/",
  github: "https://github.com/msbarakat"
};


/* ---------- 2. PROJECTS ---------- */

const PROJECTS = [
  {
    id: "trapped",
    number: "01",
    title: "Trapped",
    tagline: "A horror short film, shown as a found-footage case file.",
    year: "2026",
    role: "Web developer",
    with: "",
    tools: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    blurb: "The website for a short horror film about a student who stays behind in an academic building and finds out the building notices her. The site is a recovered case file: a missing-person notice, an evidence board you search with a flashlight cursor, and the last recording found on a device. Every image is a still from the film.",
    steps: [
      ["Wireframe it", "Sketched two layouts by hand, a multi-page site and a single scrolling page, and went with the multi-page one."],
      ["Use the real footage", "Pulled every still from the film and re-encoded the phone recording into a small MP4 so the Watch page loads quickly."],
      ["Rebuild it as a case file", "After feedback, rebuilt the site around polaroids, typed notes with redactions that show on hover, and a flashlight cursor on the evidence board."]
    ]
  },
  {
    id: "comic",
    number: "02",
    title: "The Brew and the Beak",
    tagline: "An interactive comic where your choice decides the ending.",
    year: "2026",
    role: "Illustrator and developer",
    with: "Irma and Dina",
    tools: ["Ibis Paint X", "HTML", "CSS", "JavaScript"],
    blurb: "Wizard Ethan has to bring a golden owl back to the witch he wants to marry, and then survive a coffee scene where he cannot say he has had enough. Clicks move the story forward, some moments run on a timer, and the choice you make about the owl on page 2 decides which ending you get. The joke comes from a real Gulf coffee custom: the host keeps refilling your cup until you gently shake it.",
    steps: [
      ["Write the story", "We wrote a pitch, a character list and a script together. The two ways of winning the owl became a choice the reader makes."],
      ["Draw the panels", "I drew every panel for pages 1, 2, 3 and 5, both endings and the characters in Ibis Paint X, with the cape on its own layer so it flutters when you hover."],
      ["Make it interactive", "I built the click-through pages, the branching choice and the ending page, which puts its panels together from the path you picked."]
    ]
  },
  {
    id: "sound",
    number: "03",
    title: "The Dinner Party",
    tagline: "A horror walkthrough you mostly hear.",
    year: "2026",
    role: "Visuals, sound and developer",
    with: "Jayden and Irma",
    tools: ["GarageBand", "iMovie", "HTML", "CSS", "JavaScript"],
    blurb: "A 3 minute interactive horror experience set in a house during a dinner party. You move through the rooms one action at a time, and the sounds and small visual clues slowly show that something is wrong, until you reach a silent bedroom.",
    steps: [
      ["Plan the sound", "We planned the story room by room, from the front door to the bedroom, with what you hear and see in each."],
      ["Record and mix", "Jayden and I recorded original sounds, and I mixed them in GarageBand and edited the videos in iMovie."],
      ["Build the last rooms", "I built the staircase with its flickering bulb, the upstairs hallway lit only by a flashlight, and the bedroom."]
    ]
  },
  {
    id: "heist",
    number: "04",
    title: "The Heist",
    tagline: "A short film where you make the decisions.",
    year: "2026",
    role: "Website developer and filmmaker",
    with: "Mariam A., Megan and Hyein",
    tools: ["HTML", "CSS", "JavaScript", "GitHub", "GarageBand", "CapCut", "iMovie", "Premiere"],
    blurb: "A short film shown through an interactive website, inspired by The Office. Three students seem to be on a secret mission, but their problems turn out to be much more relatable, like choosing where to study away. At three points the video stops and you decide what a character does, and your choices fill an investigator's board.",
    steps: [
      ["Script and sketch", "We wrote the script for three characters and their missions and sketched the scenes and interactions before filming."],
      ["Film and edit", "We filmed in a dorm room with separate audio recorders and a slate, then edited the scenes in CapCut."],
      ["Build the website", "Mariam A. and I built the flashlight opening, the clip by clip player with its decisions, the investigator notes and the final board."]
    ]
  }
];

// a small drawing for each project (inline SVG)
// every poster is 400 x 300 so they all keep the same shape
function poster(id) {
  // an arrow function is a short way to write a function (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
  // text in backticks can have ${values} inside it, called a template literal (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals)
  const frame = (bg, inner) =>
    `<svg viewBox="0 0 400 300" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">` +
    `<rect width="400" height="300" fill="${bg}"/>${inner}</svg>`;

  if (id === "trapped") {
    // a dark room with a door and light under it
    return frame("#120a0a",
      `<rect x="140" y="50" width="120" height="200" fill="#2a1410" stroke="#4a2a20" stroke-width="4"/>
       <circle cx="240" cy="155" r="7" fill="#f0b45a"/>
       <rect x="140" y="246" width="120" height="6" fill="#f0b45a" opacity=".8"/>
       <path d="M140 252l-60 48h240l-60-48z" fill="#f0b45a" opacity=".12"/>
       <text x="200" y="36" text-anchor="middle" font-family="Courier New,monospace" font-size="22" font-weight="700" letter-spacing="8" fill="#b3151a">TRAPPED</text>`);
  }
  if (id === "comic") {
    // comic panels
    return frame("#efe5c9",
      `<rect x="16" y="16" width="170" height="130" fill="#d8cba8" stroke="#2a1f16" stroke-width="5"/>
       <rect x="200" y="16" width="184" height="80" fill="#e6b26a" stroke="#2a1f16" stroke-width="5"/>
       <rect x="200" y="108" width="184" height="176" fill="#c9d6c1" stroke="#2a1f16" stroke-width="5"/>
       <rect x="16" y="158" width="170" height="126" fill="#f0c9c0" stroke="#2a1f16" stroke-width="5"/>
       <ellipse cx="100" cy="82" rx="40" ry="26" fill="#fff" stroke="#2a1f16" stroke-width="4"/>
       <path d="M90 104l-8 18 24-14z" fill="#fff" stroke="#2a1f16" stroke-width="4"/>
       <path d="M250 190c0-30 80-30 80 0v50h-80z" fill="#2a1f16"/>
       <circle cx="290" cy="170" r="22" fill="#2a1f16"/>`);
  }
  if (id === "sound") {
    // sound waves over a small house
    let bars = "";
    for (let i = 0; i < 24; i++) {
      const h = 10 + Math.abs(Math.sin(i * 0.7)) * 70;
      // % gives the remainder of a division, used here to vary the bars (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder)
      bars += `<rect x="${40 + i * 14}" y="${210 - h / 2}" width="8" height="${h}" fill="#f0b45a" opacity="${0.35 + (i % 5) * 0.12}"/>`;
    }
    return frame("#0e1218",
      `<path d="M150 150l50-40 50 40v50h-100z" fill="#1d2733" stroke="#3d5a73" stroke-width="4"/>
       <rect x="188" y="168" width="24" height="32" fill="#f0b45a" opacity=".7"/>${bars}`);
  }
  // heist: a pin board with red string
  return frame("#2a1a10",
    `<rect x="24" y="24" width="352" height="252" fill="#a67a4b" stroke="#4a2d1a" stroke-width="8"/>
     <rect x="60" y="56" width="70" height="86" fill="#efe5c9" transform="rotate(-5 95 99)"/>
     <rect x="240" y="48" width="80" height="70" fill="#efe5c9" transform="rotate(4 280 83)"/>
     <rect x="150" y="170" width="90" height="80" fill="#efe5c9" transform="rotate(-2 195 210)"/>
     <path d="M95 99L280 83L195 210L95 99" fill="none" stroke="#b3151a" stroke-width="3"/>
     <g fill="#b3151a"><circle cx="95" cy="99" r="6"/><circle cx="280" cy="83" r="6"/><circle cx="195" cy="210" r="6"/></g>`);
}


/* ---------- helpers ---------- */

// short for document.getElementById (https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById)
const $ = (id) => document.getElementById(id);

let toastTimer;
function toast(message) {
  const t = $("toast");
  t.textContent = message;
  t.classList.add("show");
  // setTimeout runs code after a delay and clearTimeout cancels it (https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout, https://developer.mozilla.org/en-US/docs/Web/API/Window/clearTimeout)
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}


/* ---------- 3. ROUTING ---------- */

// the part after # in the address decides the page: #home, #projects, #projects/heist, #about, #contact, #menu
// hashchange fires when it changes (https://developer.mozilla.org/en-US/docs/Web/API/Window/hashchange_event)
let current = 0; // index of the project shown on the film strip

function showView(name) {
  document.querySelectorAll(".view").forEach((v) => {
    v.hidden = v.dataset.view !== name;
  });
  document.body.dataset.view = name;
}

function route() {
  // location.hash is the part of the address after # (https://developer.mozilla.org/en-US/docs/Web/API/Location/hash)
  // replace swaps some text for other text (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace), split cuts a string into a list (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split)
  const parts = (location.hash.replace("#", "") || "home").split("/");
  const page = parts[0];
  let view = "home";
  let focusEl = null;

  if (page === "projects" && parts[1]) {
    // findIndex gives the position of the first item that matches, or -1 (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex)
    const i = PROJECTS.findIndex((p) => p.id === parts[1]);
    if (i >= 0) {
      current = i;
      renderDetail(i);
      view = "project";
      focusEl = $("detailTitle");
    } else {
      view = "projects";
    }
  } else if (page === "projects") {
    view = "projects";
    renderStrip();
    focusEl = $("projectsTitle");
  } else if (page === "about") {
    view = "about";
    focusEl = $("aboutTitle");
  } else if (page === "contact") {
    view = "contact";
    focusEl = $("contactTitle");
  } else if (page === "menu") {
    view = "menu";
    focusEl = $("menuTitle");
  }

  showView(view);
  if (view === "contact") drawStrings();

  // highlight the current link in the top bar
  document.querySelectorAll("#nav a").forEach((a) => {
    const here = a.dataset.nav === page || (view === "project" && a.dataset.nav === "projects");
    // setAttribute and removeAttribute add and remove an HTML attribute (https://developer.mozilla.org/en-US/docs/Web/API/Element/setAttribute, https://developer.mozilla.org/en-US/docs/Web/API/Element/removeAttribute)
    if (here) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  // scrollTo jumps to a position on the page (https://developer.mozilla.org/en-US/docs/Web/API/Window/scrollTo)
  window.scrollTo(0, 0);
    // moving focus to the new heading helps screen readers and keyboard users
    // focus moves the keyboard focus to an element (https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus)
    if (focusEl) focusEl.focus({ preventScroll: true });
}

window.addEventListener("hashchange", route);


/* ---------- 4. HOME: flashlight + objects ---------- */

const home = $("view-home");
const objs = $("objs");
const beam = $("beam");

// only desktop-style devices with a mouse get the flashlight
// (https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia)
if (window.matchMedia("(hover: hover)").matches) {
  const movables = objs.querySelectorAll(".obj, .decor");

  // pointermove works for mouse and pen (https://developer.mozilla.org/en-US/docs/Web/API/Element/pointermove_event)
  home.addEventListener("pointermove", (e) => {
    const box = home.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;

    // move the hole in the dark layer (style.css reads --x and --y)
    // (https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleDeclaration/setProperty)
    beam.style.setProperty("--x", x + "px");
    beam.style.setProperty("--y", y + "px");

    // each object gets brighter the closer the beam is to its centre
    const reach = Math.min(box.width, box.height) * 0.3;
    movables.forEach((el) => {
      const r = el.getBoundingClientRect();
      const dx = x - (r.left + r.width / 2 - box.left);
      const dy = y - (r.top + r.height / 2 - box.top);
      // Math.hypot gives the straight-line distance from the x and y gaps (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/hypot)
      const dist = Math.hypot(dx, dy);
      // toFixed rounds a number to a set number of decimals (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed)
      el.style.setProperty("--lit", Math.max(0, 1 - dist / reach).toFixed(2));
    });
  });
}

// the three objects are buttons that change the page
objs.querySelectorAll("[data-go]").forEach((b) => {
  b.addEventListener("click", () => {
    location.hash = b.dataset.go;
  });
});

// sound effects. the files go in the assets folder (assets/teacup.mp3 and assets/polaroid.mp3).
// new Audio() loads a sound and .play() plays it (https://developer.mozilla.org/en-US/docs/Web/API/HTMLAudioElement/Audio)
// if a file is missing the catch keeps the page working silently
function playSound(file) {
  const sound = new Audio("assets/" + file);
  sound.play().catch(() => {});
}

// secret 1: the tea cup. each click is a sip and the tea goes down. when it's empty, the next click refills it
const teacup = $("teacup");
const sipLines = ["Sip. Still hot.", "Sip. Getting cold.", "That was the last of it. Click again for a refill."];
teacup.addEventListener("click", () => {
  playSound("teacup.mp3");
  // Number turns the text from data-level into a number (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number)
  const level = Number(teacup.dataset.level);
  if (level === 0) {
    teacup.dataset.level = "3";
    toast("Fresh tea.");
    return;
  }
  teacup.dataset.level = String(level - 1);
  toast(sipLines[3 - level]);
  // restart the steam animation (https://developer.mozilla.org/en-US/docs/Web/API/Element/classList)
  teacup.classList.remove("puff");
  void teacup.offsetWidth;
  teacup.classList.add("puff");
});

// secret 2: the polaroid. each click shows the next photo
const polaroid = $("polaroid");
polaroid.addEventListener("click", () => {
  playSound("polaroid.mp3");
  polaroid.dataset.shot = String((Number(polaroid.dataset.shot) + 1) % 6);
  toast("Say cheese.");
});


/* ---------- 5. PROJECTS ---------- */

function renderStrip() {
  const p = PROJECTS[current];
  const screen = $("filmScreen");
  // innerHTML puts HTML text inside an element (https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML)
  screen.innerHTML = poster(p.id);
  screen.classList.remove("swap");
  void screen.offsetWidth; // forces a restart of the fade animation
  screen.classList.add("swap");

  // thumbnails
  // map makes a new list from the old one, join glues it into one string (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map, https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join)
  $("thumbs").innerHTML = PROJECTS.map((q, i) =>
    `<button class="thumb" data-i="${i}" aria-label="${q.title}" aria-current="${i === current}">${poster(q.id)}</button>`
  ).join("");

  // the sign-post
  $("sign").innerHTML =
    `<p class="num">PROJECT ${p.number}</p>
     <h2>${p.title}</h2>
     <p>${p.tagline}</p>
     <p class="lab">ROLE</p><p class="val">${p.role}</p>
     ${p.with ? `<p class="lab">WITH</p><p class="val">${p.with}</p>` : ""}
     <p class="lab">TOOLS</p>
     <ul class="chips">${p.tools.map((t) => `<li class="chip">${t}</li>`).join("")}</ul>
     <a class="btn" href="#projects/${p.id}">Open the case file</a>`;
}

function step(delta) {
  current = (current + delta + PROJECTS.length) % PROJECTS.length;
  renderStrip();
}

// the left and right buttons make a hit sound
[["prevProj", -1], ["nextProj", 1]].forEach(([id, d]) => $(id).addEventListener("click", () => { playSound("project-switch.mp3"); step(d); }));

$("thumbs").addEventListener("click", (e) => {
  const b = e.target.closest(".thumb");
  if (!b) return;
  current = Number(b.dataset.i);
  renderStrip();
});

// arrow keys flip through the strip, but only while it is showing and you aren't typing
document.addEventListener("keydown", (e) => {
  if ($("view-projects").hidden) return;
  // e.key tells which keyboard key was pressed (https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/key)
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

// swipe on touch screens (https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events)
let startX = null;
$("film").addEventListener("pointerdown", (e) => { startX = e.clientX; });
$("film").addEventListener("pointerup", (e) => {
  if (startX === null) return;
  const moved = e.clientX - startX;
  startX = null;
  if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
});

// the case file for one project
function renderDetail(i) {
  const p = PROJECTS[i];
  const prev = PROJECTS[(i + PROJECTS.length - 1) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  $("detail").innerHTML =
    `<a class="back" href="#projects">&larr; All projects</a>
     <h1 class="detail-title" id="detailTitle" tabindex="-1">${p.title}</h1>
     <div class="detail-grid">
       <div class="detail-media">
         <div class="film"><div class="perf"></div><div class="screen">${poster(p.id)}</div><div class="perf"></div></div>
       </div>
       <div class="casefile">
         <span class="stamp">CASE ${p.number}</span>
         <p class="num">${p.year}</p>
         <p>${p.blurb}</p>
         <p class="lab">ROLE</p><p class="val">${p.role}</p>
         ${p.with ? `<p class="lab">WITH</p><p class="val">${p.with}</p>` : ""}
         <p class="lab">TOOLS</p>
         <ul class="chips">${p.tools.map((t) => `<li class="chip">${t}</li>`).join("")}</ul>
         <a class="btn" href="${LINKS[p.id]}" target="_blank" rel="noopener">Visit the project</a>
       </div>
     </div>
     <h2>How I made it</h2>
     <ol class="steps">${p.steps.map((s, n) =>
       `<li class="step"><span class="n">STEP 0${n + 1}</span><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join("")}</ol>
     <div class="pn">
       <a href="#projects/${prev.id}">&larr; ${prev.title}</a>
       <a href="#projects/${next.id}">${next.title} &rarr;</a>
     </div>`;
}


/* ---------- 6. ABOUT + CONTACT ---------- */

// the tools I have used, grouped by what they are for
const SKILLS = [
  ["Building websites", "HTML, CSS, JavaScript, GitHub Pages"],
  ["Code and teamwork", "VS Code, Git, GitHub"],
  ["Drawing", "Ibis Paint X"],
  ["Video and audio editing", "iMovie, CapCut, Premiere, GarageBand"]
];

$("skills").innerHTML = SKILLS.map((s) => `<li><b>${s[0]}</b>${s[1]}</li>`).join("");

// mailto: links open the visitor's email app (https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes/mailto), startsWith checks how a string begins (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/startsWith)
const socials = [["Email", "mailto:" + EMAIL, EMAIL], ["LinkedIn", LINKS.linkedin, "Mariam Barakat"], ["GitHub", LINKS.github, "msbarakat"]];
// rel="noopener" stops the new tab from controlling this page (https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel/noopener)
$("socials").innerHTML = socials.map((s) =>
  `<a class="note" href="${s[1]}"${s[1].startsWith("mailto") ? "" : ' target="_blank" rel="noopener"'}><i class="pin"></i><b>${s[0]}</b><span>${s[2]}</span></a>`).join("");

// the red string on the contact board: a curved line from each pin to the next one (letter, then each note).
// getBoundingClientRect gives each pin's position, and the lines are drawn as <path> shapes in an svg
// (https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/path, the Q in the path makes the string sag a little)
function drawStrings() {
  const board = $("board");
  if (board.offsetParent === null) return; // the page is hidden, nothing to measure
  const box = board.getBoundingClientRect();
  const pins = board.querySelectorAll(".pin");
  const points = Array.from(pins).map((p) => {
    const r = p.getBoundingClientRect();
    return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top];
  });
  let d = "";
  for (let i = 0; i < points.length - 1; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    d += `<path d="M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + 28} ${x2} ${y2}"/>`;
  }
  $("strings").innerHTML = d;
}
window.addEventListener("resize", drawStrings);
// dragging the corner of the message box changes the height, so the strings are redrawn when the mouse is let go
$("board").addEventListener("pointerup", drawStrings);

// there is no server, so the form opens the visitor's email app with the message filled in
// encodeURIComponent makes text safe to put in a link (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent)
$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("fName").value.trim();
  const from = $("fEmail").value.trim();
  const msg = $("fMsg").value.trim();
  const subject = encodeURIComponent("Message from " + name);
  const body = encodeURIComponent(msg + "\n\n" + name + "\n" + from);
  location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  toast("Opening your email app...");
});


/* ---------- 7. RADIO (background music) ---------- */

// the 8 songs are cut from one mix: assets/music/track-1.mp3 ... track-8.mp3
// the Audio object plays them one at a time (https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement)
const SONGS = 8;
let song = 0;
let userPaused = false;
const music = new Audio();
music.volume = 0.4;

function loadSong(n, autoplay) {
  song = (n + SONGS) % SONGS;
  // src is the sound file the Audio object plays (https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/src)
  music.src = `assets/music/track-${song + 1}.mp3`;
  $("radioLabel").textContent = `Radio ${song + 1}/${SONGS}`;
  if (autoplay) music.play().catch(() => {});
}

// keep the button in step with what the audio is really doing
music.addEventListener("play", () => {
  $("radio").classList.add("playing");
  $("radioPlay").setAttribute("aria-label", "Pause music");
});
music.addEventListener("pause", () => {
  $("radio").classList.remove("playing");
  $("radioPlay").setAttribute("aria-label", "Play music");
});
// when a song ends the next one starts
// the ended event fires when a song finishes (https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/ended_event)
music.addEventListener("ended", () => loadSong(song + 1, true));

$("radioPlay").addEventListener("click", () => {
  if (music.paused) {
    userPaused = false;
    music.play().catch(() => {});
  } else {
    userPaused = true;
    // pause stops the music (https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/pause)
    music.pause();
  }
});

// back: if the song has been playing for a few seconds it restarts, like on a normal music player; otherwise it goes to the previous song
$("radioPrev").addEventListener("click", () => {
  userPaused = false;
  // currentTime is how many seconds into the song we are (https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/currentTime)
  if (music.currentTime > 3) {
    music.currentTime = 0;
    music.play().catch(() => {});
  } else {
    loadSong(song - 1, true);
  }
});

$("radioNext").addEventListener("click", () => {
  userPaused = false;
  loadSong(song + 1, true);
});

// browsers block sound until the visitor has clicked or pressed a key, so we try to start right away
// and, if that is blocked, start on the first click or key press anywhere except on the radio itself
loadSong(0, false);
music.play().catch(() => {
  function startOnFirstTouch(e) {
    if (e.target.closest && e.target.closest("#radio")) return;
    // removeEventListener stops listening, so the start only happens once (https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener)
    document.removeEventListener("pointerdown", startOnFirstTouch);
    document.removeEventListener("keydown", startOnFirstTouch);
    if (!userPaused) music.play().catch(() => {});
  }
  document.addEventListener("pointerdown", startOnFirstTouch);
  document.addEventListener("keydown", startOnFirstTouch);
});


/* ---------- start ---------- */

route();
