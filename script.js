// Firebase Realtime Database config for cross-device real-time sync on GitHub Pages
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCJQsMRwWFBDlbxy3YmFyfxOQIg4INCwho",
  authDomain: "sizzy-lexy-birthday.firebaseapp.com",
  databaseURL: "https://sizzy-lexy-birthday-default-rtdb.firebaseio.com",
  projectId: "sizzy-lexy-birthday",
  storageBucket: "sizzy-lexy-birthday.firebasestorage.app",
  messagingSenderId: "483261557810",
  appId: "1:483261557810:web:4df3c1354cb143fc0aa02b"
};

// Default Scrapbook Data for Sizzy Lexy's 21st Birthday
const STORAGE_KEYS = {
  profile: "lexy_bday_profile_v21",
  captions: "lexy_bday_captions_v1",
  wishes: "lexy_bday_wishes_v1",
  reasons: "lexy_bday_reasons_v21",
  capsule: "lexy_bday_time_capsule_22_v1"
};

const DEFAULT_LETTERS = [
  {
    id: "mimim",
    sender: "Mimim 🍓",
    greeting: "Happy, happy birthday to our sweetest and loudest Lexy 🎉❤️",
    dateLabel: "December 14, 2026 • From Mimim",
    body:
      "I know life hasn't always been easy for you and there are days when the weight of everything feels too heavy. You've been through so much especially growing up without your Papa by your side and yet you continue to face life with so much courage and grace.\n\nWhat amazes us most about you is that despite the pain and struggles you've experienced you never let them take away your beautiful heart. You remain kind, generous, compassionate (medjo) and thoughtful. You are always there for us your cousins and most especially to your friends, offering support, understanding, and love even when you might be fighting your own silent battles. (Namujane)\n\nI hope you never forget how special you are. You deserve the same kindness, love, and support that you so freely give to everyone around you and please remember that you don't always have to be strong. It's okay to feel sad, to cry, to rest, and to have days when you don't have everything figured out.\n\nAs you celebrate another year of life, I pray that the coming days bring you more reasons to smile, peace in your heart, healing for the things you don't always talk about and happiness that you've long deserved. May life be gentler with you, and may you always find people who will love and support you just as genuinely as you do them.\n\nKeep that beautiful heart of yours but never forget to take care of it too. I am so proud of you duhh hahahah we appreciate you and we are blessed to have you in our lives.",
    signoffLead: "Happy Birthday! I love you more than you know. Never lose hope because your story is still unfolding and there are so many beautiful chapters waiting for you. Don't forget that mimim is always here for you kabalo kanana anong ara sa lamesa lang ha? 😘",
    signature: "— Mimim 🍓"
  },
  {
    id: "sizzy",
    sender: "Your Sizzy 💖",
    greeting: "Dearest Sizzy Lexy,",
    dateLabel: "December 14, 2026 • Turning 21!",
    body:
      "Happy, happy 21st birthday to my sizzy Lexy! Looking back at all our snapshots—from crazy school days and late-night street hangouts to dress-up celebrations and childhood throwbacks—it's impossible not to smile.\n\nThank you for always bringing warmth, humor, and genuine kindness everywhere you go. May this new chapter bring you endless reasons to laugh until your stomach hurts, dreams that turn into reality, and people who cherish you just as much as we do.",
    signoffLead: "Cheers to more memories, more spontaneous trips, and an amazing year ahead!",
    signature: "— Forever cheering you on, Your Sizzy 💖"
  },
  {
    id: "squad",
    sender: "The Squad ✨",
    greeting: "Hey Birthday Girl Lexy,",
    dateLabel: "Chapter 21 • Squad Note",
    body:
      "Twenty-one looks so good on you! Between chaotic studio booth sessions, random food runs, and late-night chika that stretches way past midnight, every hangout with you turns into a story we bring up for months.\n\nHere's to bigger adventures, zero dull moments, and keeping our core energy strong all year long.",
    signoffLead: "See you at the next celebration—drinks and laughs on us!",
    signature: "— Always in your corner, The Squad 🥂✨"
  },
  {
    id: "family",
    sender: "Family 🎂",
    greeting: "Happy 21st, Sweet Lexy,",
    dateLabel: "December 14 • Family Love",
    body:
      "Watching you grow into such a kind-hearted, resilient, and bright young woman fills our hearts with so much pride. Even as you step into your twenties and chase new goals, you'll always have your home base cheering for you.\n\nMay good health, peace of mind, and genuine joy follow you wherever life takes you.",
    signoffLead: "Wishing you blessings upon blessings on your special day.",
    signature: "— With all our love, Family ❤️"
  }
];

const DEFAULT_PROFILE = {
  heroTitle: "Happy 21st Birthday, Sizzy Lexy!",
  heroBadge: "✨ Chapter 21 • December 14, 2026 ✨",
  letters: DEFAULT_LETTERS,
  activeLetterId: "mimim"
};

const THEN_NOW_PAIRS = [
  {
    thenSrc: "images/photo-15.jpeg",
    nowSrc: "images/photo-05.JPG",
    thenLabel: "THEN • OG DAYS 🎄",
    nowLabel: "NOW • 21 ✨",
    caption: "Same radiant smile—from Christmas tree days to turning 21! 💖"
  },
  {
    thenSrc: "images/photo-14.jpeg",
    nowSrc: "images/photo-10.JPG",
    thenLabel: "THEN • ROAD TRIP 🚗",
    nowLabel: "NOW • SIZZY DUO 💕",
    caption: "From childhood backseat grins to matching energy with your sizzy! ✨"
  }
];

const DEFAULT_REASONS = [
  "Your contagious laugh that instantly brightens any room 😂✨",
  "Always down for spontaneous food trips and late-night chika 🍔🌙",
  "Giving the warmest hugs and best advice whenever we need it 🤗💖",
  "Never failing to serve iconic poses in every group photo 📸✌️",
  "Your loyal, ride-or-die energy as the best sizzy ever 💕",
  "Turning ordinary school or hangout days into core memories 🎒🌟",
  "Your unmatched sense of humor and witty comebacks 🤣💬",
  "Showing up wholeheartedly for the people you love ❤️",
  "Making everyone around you feel welcome and appreciated 🌸",
  "Your fearless confidence stepping into Chapter 21 👑✨",
  "All our chaotic mirror selfies that never miss 🪞🤪",
  "Knowing how to turn any stressful day into a laugh session ☀️",
  "Your kindness and genuine heart that inspires the whole squad 🌷",
  "Being the ultimate hype-woman in every milestone 🎉📣",
  "Keeping our childhood memories alive while making new ones 🎄📷",
  "Your effortless style and glow in every celebration dress-up ✨💃",
  "Listening without judgment whenever life gets overwhelming 🫶",
  "Bringing pure main-character joy wherever you go 🌟",
  "Every inside joke only we understand 😆🤫",
  "Growing stronger, wiser, and kinder every single year 🌱💫",
  "Because there is simply no one else like Sizzy Lexy! 🎂🥂"
];

const POLAROID_PHOTOS = [
  {
    id: "p1",
    src: "images/photo-10.JPG",
    defaultCaption: "Happy birthday to my sizzy Lexy! Always matching energy 💕",
    tilt: "-2.2deg"
  },
  {
    id: "p2",
    src: "images/photo-05.JPG",
    defaultCaption: "Red & white celebration night around your birthday cake 🎂❤️",
    tilt: "1.8deg"
  },
  {
    id: "p3",
    src: "images/photo-01.JPG",
    defaultCaption: "Hallway squad check & cake box surprise! 🍰✨",
    tilt: "-1.5deg"
  },
  {
    id: "p4",
    src: "images/photo-07.JPEG",
    defaultCaption: "Poolside getaway & non-stop sunshine laughs 🌴☀️",
    tilt: "2.4deg"
  },
  {
    id: "p5",
    src: "images/photo-11.jpg",
    defaultCaption: "Gold fringe backdrop & our signature wacky poses ✨✌️",
    tilt: "-2deg"
  },
  {
    id: "p6",
    src: "images/photo-09.JPG",
    defaultCaption: "Studio booth chaos—nobody kept a straight face 😂📸",
    tilt: "1.6deg"
  },
  {
    id: "p7",
    src: "images/photo-03.jpg",
    defaultCaption: "Yellow & black team spirit with the whole crew 💛🖤",
    tilt: "-1.8deg"
  },
  {
    id: "p8",
    src: "images/photo-08.JPG",
    defaultCaption: "Mirror selfie stack—pure chaotic bestie energy 🪞🤪",
    tilt: "2.1deg"
  },
  {
    id: "p9",
    src: "images/photo-12.JPG",
    defaultCaption: "Slumber party pile-up & late-night chika session 🛏️💬",
    tilt: "-1.4deg"
  },
  {
    id: "p10",
    src: "images/photo-16.jpeg",
    defaultCaption: "Sunset heart by the sea with Mama Bing 🌅💖",
    tilt: "1.9deg"
  },
  {
    id: "p11",
    src: "images/photo-17.jpeg",
    defaultCaption: "Golden hour laughs & sweet memories with my sizzy ✨🧡",
    tilt: "-1.7deg"
  },
  {
    id: "p12",
    src: "images/photo-18.jpeg",
    defaultCaption: "Sunset love by the waves—stepping into 21 🌊🫶",
    tilt: "1.5deg"
  }
];

const FILM_PHOTOS = [
  {
    id: "f1",
    src: "images/photo-02.jpg",
    frameLabel: "FRAME 01 • NIGHT CAKE",
    defaultCaption: "Late-night street celebration with a mini chocolate cake 🍫🕯️"
  },
  {
    id: "f2",
    src: "images/photo-04.JPEG",
    frameLabel: "FRAME 02 • PARTY NIGHT",
    defaultCaption: "All-black dress code & VIP passes on the dancefloor 🎶🕶️"
  },
  {
    id: "f3",
    src: "images/photo-06.jpg",
    frameLabel: "FRAME 03 • STREETLIGHT",
    defaultCaption: "Under the streetlights after a long night of laughs 🌙✨"
  },
  {
    id: "f4",
    src: "images/photo-13.jpeg",
    frameLabel: "FRAME 04 • PALM WALK",
    defaultCaption: "Evening stroll under the glowing palm trees 🌴💫"
  },
  {
    id: "f5",
    src: "images/photo-14.jpeg",
    frameLabel: "FRAME 05 • THROWBACK",
    defaultCaption: "Throwback road-trip smile from day one 🚗💖"
  },
  {
    id: "f6",
    src: "images/photo-15.jpeg",
    frameLabel: "FRAME 06 • OG DAYS",
    defaultCaption: "Christmas tree throwback—cute since day one! 🎄🎁"
  }
];

// Empty by default so no starter notes are hardcoded or auto-seeded
const DEFAULT_WISHES = [];

// State
let profileData = loadJSON(STORAGE_KEYS.profile, DEFAULT_PROFILE);
if (!Array.isArray(profileData.letters) || profileData.letters.length === 0) {
  profileData = {
    heroTitle: profileData.heroTitle || DEFAULT_PROFILE.heroTitle,
    heroBadge: profileData.heroBadge || DEFAULT_PROFILE.heroBadge,
    letters: [
      {
        ...DEFAULT_LETTERS[0],
        body: profileData.letterText || DEFAULT_LETTERS[0].body,
        signature: profileData.signature || DEFAULT_LETTERS[0].signature
      },
      ...DEFAULT_LETTERS.slice(1)
    ],
    activeLetterId: "sizzy"
  };
}
if (!profileData.activeLetterId) {
  profileData.activeLetterId = profileData.letters[0].id;
}
let savedCaptions = loadJSON(STORAGE_KEYS.captions, {});
let wishesList = loadJSON(STORAGE_KEYS.wishes, DEFAULT_WISHES);
let savedReasons = loadJSON(STORAGE_KEYS.reasons, DEFAULT_REASONS);
let allGalleryItems = [];
let currentLightboxIndex = 0;

// Birthday Song Player — "Happy Birthday" by JJ Heller
const BIRTHDAY_SONG_SRC = "audio/happy-birthday-jj-heller.mp3";
let audioCtx = null;
let isPlayingMelody = false;
let melodyTimer = null;
let songAudioEl = null;
let songListenersAttached = false;

const BIRTHDAY_NOTES = [
  { freq: 261.63, dur: 0.32 }, { freq: 261.63, dur: 0.32 },
  { freq: 293.66, dur: 0.62 }, { freq: 261.63, dur: 0.62 },
  { freq: 349.23, dur: 0.62 }, { freq: 329.63, dur: 1.1 },
  { freq: 261.63, dur: 0.32 }, { freq: 261.63, dur: 0.32 },
  { freq: 293.66, dur: 0.62 }, { freq: 261.63, dur: 0.62 },
  { freq: 392.00, dur: 0.62 }, { freq: 349.23, dur: 1.1 },
  { freq: 261.63, dur: 0.32 }, { freq: 261.63, dur: 0.32 },
  { freq: 523.25, dur: 0.62 }, { freq: 440.00, dur: 0.62 },
  { freq: 349.23, dur: 0.62 }, { freq: 329.63, dur: 0.62 },
  { freq: 293.66, dur: 1.0 },
  { freq: 466.16, dur: 0.32 }, { freq: 466.16, dur: 0.32 },
  { freq: 440.00, dur: 0.62 }, { freq: 349.23, dur: 0.62 },
  { freq: 392.00, dur: 0.62 }, { freq: 349.23, dur: 1.2 }
];

function getSongAudioElement() {
  if (!songAudioEl) {
    songAudioEl = document.getElementById("birthdaySongAudio");
  }
  if (songAudioEl && !songListenersAttached) {
    songListenersAttached = true;
    if (!songAudioEl.getAttribute("src")) {
      songAudioEl.src = BIRTHDAY_SONG_SRC;
    }
    songAudioEl.addEventListener("play", () => {
      isPlayingMelody = true;
      const icon = document.getElementById("musicIcon");
      if (icon) icon.textContent = "🔊";
    });
    songAudioEl.addEventListener("pause", () => {
      isPlayingMelody = false;
      const icon = document.getElementById("musicIcon");
      if (icon) icon.textContent = "🎵";
    });
    songAudioEl.addEventListener("ended", () => {
      isPlayingMelody = false;
      const icon = document.getElementById("musicIcon");
      if (icon) icon.textContent = "🎵";
    });
  }
  return songAudioEl;
}

function playSynthFallbackMelody() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    isPlayingMelody = true;
    const icon = document.getElementById("musicIcon");
    if (icon) icon.textContent = "🔊";

    let time = audioCtx.currentTime + 0.05;
    BIRTHDAY_NOTES.forEach((note) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(note.freq, time);
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.exponentialRampToValueAtTime(0.14, time + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, time + note.dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(time);
      osc.stop(time + note.dur + 0.02);
      time += note.dur * 0.92;
    });

    const totalMs = (time - audioCtx.currentTime) * 1000;
    melodyTimer = setTimeout(() => {
      isPlayingMelody = false;
      const iconAfter = document.getElementById("musicIcon");
      if (iconAfter) iconAfter.textContent = "🎵";
    }, totalMs);
  } catch {
    isPlayingMelody = false;
  }
}

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

// Initialize Everything
document.addEventListener("DOMContentLoaded", () => {
  spawnAmbientBalloons();
  applyProfileData();
  setupThenNowSlider();
  renderReasons();
  renderGallery();
  renderWishes();
  setupEnvelopeReveal();
  setupCakeInteractions();
  setupTimeCapsule();
  setupLightbox();
  setupCustomizeModal();
  setupWishForm();
  setupConfettiCanvas();
  setupMobileShareAndToast();
});

// Floating Ambient Icons
function spawnAmbientBalloons() {
  const container = document.getElementById("ambientBg");
  const icons = ["🎈", "✨", "💖", "🎂", "🌸", "🎊"];
  for (let i = 0; i < 16; i++) {
    const el = document.createElement("span");
    el.className = "floating-item";
    el.textContent = icons[i % icons.length];
    el.style.left = `${(i * 6.5) % 96}%`;
    el.style.animationDuration = `${14 + (i % 7) * 2.5}s`;
    el.style.animationDelay = `${-(i * 1.4)}s`;
    container.appendChild(el);
  }
}

// Then vs. Now Comparison Slider
function setupThenNowSlider() {
  const range = document.getElementById("compareRange");
  const overlay = document.getElementById("compareOverlay");
  const divider = document.getElementById("compareDivider");
  const thenImg = document.getElementById("compareThenImg");
  const nowImg = document.getElementById("compareNowImg");
  const thenLabel = document.getElementById("compareThenLabel");
  const nowLabel = document.getElementById("compareNowLabel");
  const caption = document.getElementById("compareCaption");
  const pairBtns = document.querySelectorAll(".pair-btn");

  const setPosition = (val) => {
    const pct = Math.max(0, Math.min(100, Number(val)));
    overlay.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    divider.style.left = `${pct}%`;
  };

  range.addEventListener("input", (e) => setPosition(e.target.value));

  pairBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      pairBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      const pair = THEN_NOW_PAIRS[Number(btn.dataset.pair)];
      if (!pair) return;
      thenImg.src = pair.thenSrc;
      nowImg.src = pair.nowSrc;
      thenLabel.textContent = pair.thenLabel;
      nowLabel.textContent = pair.nowLabel;
      caption.textContent = pair.caption;
      range.value = 50;
      setPosition(50);
    });
  });

  setPosition(50);
}

// "21 Things We Love About Lexy" Flip Cards
function renderReasons() {
  const grid = document.getElementById("reasonsGrid");
  grid.innerHTML = "";

  savedReasons.forEach((text, index) => {
    const num = index + 1;
    const card = document.createElement("div");
    card.className = "flip-card";
    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-card-front">
          <span class="reason-number">#${num}</span>
          <span class="reason-tap-hint">Tap to Reveal 💖</span>
        </div>
        <div class="flip-card-back">
          <span class="reason-badge-mini">Reason #${num} of 21</span>
          <div class="reason-text" contenteditable="true" spellcheck="false" data-idx="${index}" title="Click to edit">${escapeHTML(text)}</div>
        </div>
      </div>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.classList.contains("reason-text") && card.classList.contains("flipped")) {
        return;
      }
      card.classList.toggle("flipped");
    });

    const editable = card.querySelector(".reason-text");
    editable.addEventListener("blur", () => {
      const updated = editable.textContent.trim();
      if (updated) {
        savedReasons[index] = updated;
        saveJSON(STORAGE_KEYS.reasons, savedReasons);
      }
    });
    editable.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        editable.blur();
      }
    });

    grid.appendChild(card);
  });

  document.getElementById("flipAllBtn").onclick = () => {
    document.querySelectorAll(".flip-card").forEach((c, i) => {
      setTimeout(() => c.classList.add("flipped"), i * 35);
    });
    launchConfetti(80);
  };

  document.getElementById("resetFlipBtn").onclick = () => {
    document.querySelectorAll(".flip-card").forEach((c) => c.classList.remove("flipped"));
  };
}

function getActiveLetter() {
  return (
    profileData.letters.find((l) => l.id === profileData.activeLetterId) ||
    profileData.letters[0]
  );
}

// Apply Header & Handwritten Letters From Multiple People
function applyProfileData() {
  document.getElementById("topbarTitle").textContent = profileData.heroTitle;
  document.getElementById("heroTitle").textContent = profileData.heroTitle;
  document.getElementById("heroBadge").textContent = profileData.heroBadge;

  const tabsContainer = document.getElementById("letterTabs");
  if (tabsContainer) {
    tabsContainer.innerHTML = "";
    profileData.letters.forEach((letter) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `letter-tab-btn${letter.id === profileData.activeLetterId ? " active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", letter.id === profileData.activeLetterId ? "true" : "false");
      btn.textContent = letter.sender;
      btn.addEventListener("click", () => {
        profileData.activeLetterId = letter.id;
        saveJSON(STORAGE_KEYS.profile, profileData);
        applyProfileData();
      });
      tabsContainer.appendChild(btn);
    });
  }

  const active = getActiveLetter();
  document.getElementById("letterDate").textContent = active.dateLabel || "December 14, 2026 • Turning 21!";
  document.getElementById("letterGreeting").textContent = active.greeting || "Dearest Sizzy Lexy,";

  const letterBody = document.getElementById("letterBody");
  const paragraphs = (active.body || "").split(/\n\s*\n/).filter(Boolean);
  const pHtml = paragraphs.map((text) => `<p>${escapeHTML(text)}</p>`).join("");
  const lead = active.signoffLead || "Cheers to more memories and an amazing year ahead!";
  letterBody.innerHTML = `${pHtml}<p class="letter-signoff">${escapeHTML(lead)}<br /><strong id="letterSignature">${escapeHTML(active.signature)}</strong></p>`;
}

// Render Polaroid Wall & 35mm Film Strip
function renderGallery() {
  const polaroidGrid = document.getElementById("polaroidGrid");
  const filmTrack = document.getElementById("filmFramesTrack");
  polaroidGrid.innerHTML = "";
  filmTrack.innerHTML = "";
  allGalleryItems = [];

  POLAROID_PHOTOS.forEach((item) => {
    const caption = savedCaptions[item.id] || item.defaultCaption;
    const galleryIndex = allGalleryItems.length;
    allGalleryItems.push({ id: item.id, src: item.src, caption });

    const card = document.createElement("article");
    card.className = "polaroid-card";
    card.style.setProperty("--tilt", item.tilt);
    card.innerHTML = `
      <div class="polaroid-tape" aria-hidden="true"></div>
      <div class="polaroid-photo-wrap" data-index="${galleryIndex}">
        <img src="${item.src}" alt="${escapeHTML(caption)}" loading="lazy" />
      </div>
      <div class="polaroid-caption" contenteditable="true" spellcheck="false" data-id="${item.id}" title="Click to edit caption">${escapeHTML(caption)}</div>
    `;
    polaroidGrid.appendChild(card);
  });

  FILM_PHOTOS.forEach((item) => {
    const caption = savedCaptions[item.id] || item.defaultCaption;
    const galleryIndex = allGalleryItems.length;
    allGalleryItems.push({ id: item.id, src: item.src, caption });

    const frame = document.createElement("article");
    frame.className = "film-frame";
    frame.dataset.index = galleryIndex;
    frame.innerHTML = `
      <img src="${item.src}" alt="${escapeHTML(caption)}" loading="lazy" />
      <div class="film-frame-meta">
        <span>${item.frameLabel}</span>
        <span>35MM</span>
      </div>
    `;
    filmTrack.appendChild(frame);
  });

  // Inline Caption Editing
  document.querySelectorAll(".polaroid-caption").forEach((el) => {
    el.addEventListener("blur", () => {
      const id = el.dataset.id;
      const newText = el.textContent.trim();
      if (newText) {
        savedCaptions[id] = newText;
        saveJSON(STORAGE_KEYS.captions, savedCaptions);
        const target = allGalleryItems.find((g) => g.id === id);
        if (target) target.caption = newText;
      }
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        el.blur();
      }
    });
  });

  // Lightbox Triggers
  document.querySelectorAll(".polaroid-photo-wrap, .film-frame").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openLightbox(Number(trigger.dataset.index));
    });
  });
}

// Envelope Reveal Interaction
function setupEnvelopeReveal() {
  const screen = document.getElementById("envelopeScreen");
  const envelope = document.getElementById("envelopeCard");
  const openBtn = document.getElementById("openEnvelopeBtn");

  const reveal = () => {
    envelope.classList.add("opened");
    launchConfetti(140);
    playBirthdayMelody();
    setTimeout(() => {
      screen.classList.add("hidden");
    }, 950);
  };

  envelope.addEventListener("click", reveal);
  openBtn.addEventListener("click", reveal);
  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      reveal();
    }
  });

  document.getElementById("celebrateBurstBtn").addEventListener("click", () => {
    launchConfetti(130);
    playChime();
  });

  document.getElementById("musicToggleBtn").addEventListener("click", () => {
    if (isPlayingMelody) {
      stopBirthdayMelody();
    } else {
      playBirthdayMelody();
    }
  });
}

// Play "Happy Birthday" by JJ Heller (with synth fallback if audio file is not yet added)
function playBirthdayMelody() {
  if (isPlayingMelody) return;
  const audioEl = getSongAudioElement();
  if (audioEl && audioEl.src) {
    audioEl
      .play()
      .then(() => {
        isPlayingMelody = true;
        const icon = document.getElementById("musicIcon");
        if (icon) icon.textContent = "🔊";
      })
      .catch(() => {
        playSynthFallbackMelody();
      });
    return;
  }
  playSynthFallbackMelody();
}

function stopBirthdayMelody() {
  isPlayingMelody = false;
  clearTimeout(melodyTimer);
  const icon = document.getElementById("musicIcon");
  if (icon) icon.textContent = "🎵";
  const audioEl = getSongAudioElement();
  if (audioEl) {
    audioEl.pause();
  }
  if (audioCtx) {
    audioCtx.close().catch(() => {});
    audioCtx = null;
  }
}

function playChime() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    let t = audioCtx.currentTime;
    notes.forEach((freq) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.36);
      t += 0.08;
    });
  } catch {
    // Ignore audio restrictions
  }
}

// Interactive Candles (Tap, Button, or Real Microphone Blow-Out)
function setupCakeInteractions() {
  const candles = document.querySelectorAll(".candle");
  const statusText = document.getElementById("cakeStatusText");
  const micBtn = document.getElementById("micBlowBtn");
  const meterWrap = document.getElementById("micMeterWrap");
  const meterFill = document.getElementById("micMeterFill");
  const meterLabel = document.getElementById("micMeterLabel");

  let micStream = null;
  let micAudioCtx = null;
  let micRafId = null;
  let isListeningMic = false;
  let blowHoldFrames = 0;

  const stopMicListening = () => {
    isListeningMic = false;
    blowHoldFrames = 0;
    if (micRafId) {
      cancelAnimationFrame(micRafId);
      micRafId = null;
    }
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    if (micAudioCtx) {
      micAudioCtx.close().catch(() => {});
      micAudioCtx = null;
    }
    micBtn.classList.remove("listening");
    micBtn.textContent = "🎙️ Use Mic to Blow";
    meterWrap.classList.remove("active");
    meterFill.style.width = "0%";
  };

  const checkAllOut = () => {
    const outCount = document.querySelectorAll(".candle.out").length;
    if (outCount === candles.length) {
      statusText.textContent = "🎉 Wish made! Cheers to 21 — may every dream come true, Sizzy Lexy!";
      stopMicListening();
      launchConfetti(160);
      playChime();
    } else {
      statusText.textContent = `${candles.length - outCount} candle(s) still lit — tap a flame or blow them out!`;
    }
  };

  const blowOutSequentially = () => {
    candles.forEach((candle, i) => {
      setTimeout(() => {
        if (!candle.classList.contains("out")) {
          candle.classList.add("out");
        }
        if (i === candles.length - 1) checkAllOut();
      }, i * 160);
    });
  };

  candles.forEach((candle) => {
    const flame = candle.querySelector(".flame");
    flame.addEventListener("click", () => {
      candle.classList.add("out");
      checkAllOut();
    });
  });

  document.getElementById("blowCandlesBtn").addEventListener("click", blowOutSequentially);

  document.getElementById("relightCandlesBtn").addEventListener("click", () => {
    candles.forEach((candle) => candle.classList.remove("out"));
    statusText.textContent = "Tap each flame, use your mic, or hit the button below to blow out your 21 candles";
  });

  micBtn.addEventListener("click", async () => {
    if (isListeningMic) {
      stopMicListening();
      return;
    }

    if (document.querySelectorAll(".candle.out").length === candles.length) {
      candles.forEach((candle) => candle.classList.remove("out"));
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      statusText.textContent = "Microphone access isn't supported in this browser—use the Blow Out button!";
      return;
    }

    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const source = micAudioCtx.createMediaStreamSource(micStream);
      const analyser = micAudioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      isListeningMic = true;
      micBtn.classList.add("listening");
      micBtn.textContent = "⏹️ Stop Mic";
      meterWrap.classList.add("active");
      meterLabel.textContent = "Listening... blow air into your mic! 💨";

      const monitorVolume = () => {
        if (!isListeningMic) return;
        analyser.getByteTimeDomainData(dataArray);

        let sumSquares = 0;
        for (let i = 0; i < dataArray.length; i++) {
          const normalized = (dataArray[i] - 128) / 128;
          sumSquares += normalized * normalized;
        }
        const rms = Math.sqrt(sumSquares / dataArray.length);
        const levelPct = Math.min(100, Math.round(rms * 380));
        meterFill.style.width = `${levelPct}%`;

        if (rms > 0.14) {
          blowHoldFrames++;
          if (blowHoldFrames >= 5) {
            blowOutSequentially();
            return;
          }
        } else {
          blowHoldFrames = Math.max(0, blowHoldFrames - 1);
        }

        micRafId = requestAnimationFrame(monitorVolume);
      };

      monitorVolume();
    } catch {
      stopMicListening();
      statusText.textContent = "Mic permission was blocked—tap the flames or use 'Blow Out Candles' instead!";
    }
  });
}

// Time Capsule For 22
function setupTimeCapsule() {
  const form = document.getElementById("capsuleForm");
  const sealedView = document.getElementById("capsuleSealedView");
  const sealedMeta = document.getElementById("capsuleSealedMeta");
  const countdownEl = document.getElementById("capsuleCountdown");
  const peekBox = document.getElementById("capsulePeekBox");
  const peekMood = document.getElementById("capsulePeekMood");
  const peekText = document.getElementById("capsulePeekText");
  const togglePeekBtn = document.getElementById("togglePeekCapsuleBtn");
  const editBtn = document.getElementById("editCapsuleBtn");

  let capsuleData = loadJSON(STORAGE_KEYS.capsule, null);

  const getCountdownText = () => {
    const target = new Date("2027-12-14T00:00:00");
    const now = new Date();
    const diffDays = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
    if (diffDays <= 0) return "🎉 It's December 14, 2027 — Ready to open!";
    return `🗓️ ${diffDays} day${diffDays === 1 ? "" : "s"} until Chapter 22`;
  };

  const renderCapsuleState = () => {
    if (capsuleData && capsuleData.message) {
      form.hidden = true;
      sealedView.hidden = false;
      sealedMeta.textContent = `Sealed on ${capsuleData.sealedDate || "December 14, 2026"}`;
      countdownEl.textContent = getCountdownText();
      peekMood.textContent = capsuleData.mood
        ? `Mood at 21: ${capsuleData.mood}`
        : "Mood at 21: Stepping into Chapter 21 ✨";
      peekText.textContent = capsuleData.message;
      peekBox.hidden = true;
      togglePeekBtn.textContent = "👁️ Peek Inside";
    } else {
      form.hidden = false;
      sealedView.hidden = true;
    }
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const message = document.getElementById("capsuleMessage").value.trim();
    const mood = document.getElementById("capsuleMood").value.trim();
    if (!message) return;

    const todayStr = new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });

    capsuleData = {
      message,
      mood,
      sealedDate: todayStr
    };
    saveJSON(STORAGE_KEYS.capsule, capsuleData);
    renderCapsuleState();
    launchConfetti(100);
    playChime();
  });

  togglePeekBtn.addEventListener("click", () => {
    const isHidden = peekBox.hidden;
    peekBox.hidden = !isHidden;
    togglePeekBtn.textContent = isHidden ? "🙈 Hide Note" : "👁️ Peek Inside";
  });

  editBtn.addEventListener("click", () => {
    if (capsuleData) {
      document.getElementById("capsuleMessage").value = capsuleData.message || "";
      document.getElementById("capsuleMood").value = capsuleData.mood || "";
    }
    form.hidden = false;
    sealedView.hidden = true;
  });

  renderCapsuleState();
}

// Lightbox Viewer (with Touch Swipe Support)
function setupLightbox() {
  const modal = document.getElementById("lightboxModal");
  const card = modal.querySelector(".lightbox-card");

  document.getElementById("closeLightboxBtn").addEventListener("click", () => modal.classList.remove("active"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("active");
  });

  const showPrev = () => {
    currentLightboxIndex = (currentLightboxIndex - 1 + allGalleryItems.length) % allGalleryItems.length;
    updateLightboxContent();
  };

  const showNext = () => {
    currentLightboxIndex = (currentLightboxIndex + 1) % allGalleryItems.length;
    updateLightboxContent();
  };

  document.getElementById("prevPhotoBtn").addEventListener("click", showPrev);
  document.getElementById("nextPhotoBtn").addEventListener("click", showNext);

  let touchStartX = 0;
  let touchStartY = 0;
  card.addEventListener(
    "touchstart",
    (e) => {
      if (!e.touches || e.touches.length === 0) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  card.addEventListener(
    "touchend",
    (e) => {
      if (!e.changedTouches || e.changedTouches.length === 0) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) showNext();
        else showPrev();
      }
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("active")) return;
    if (e.key === "Escape") modal.classList.remove("active");
    if (e.key === "ArrowLeft") {
      currentLightboxIndex = (currentLightboxIndex - 1 + allGalleryItems.length) % allGalleryItems.length;
      updateLightboxContent();
    }
    if (e.key === "ArrowRight") {
      currentLightboxIndex = (currentLightboxIndex + 1) % allGalleryItems.length;
      updateLightboxContent();
    }
  });
}

function openLightbox(index) {
  currentLightboxIndex = index;
  updateLightboxContent();
  document.getElementById("lightboxModal").classList.add("active");
}

function updateLightboxContent() {
  const item = allGalleryItems[currentLightboxIndex];
  if (!item) return;
  document.getElementById("lightboxImg").src = item.src;
  document.getElementById("lightboxCaption").textContent = item.caption;
}

// Customize Modal
function setupCustomizeModal() {
  const modal = document.getElementById("customizeModal");
  const openBtn = document.getElementById("customizeBtn");
  const closeBtn = document.getElementById("closeCustomizeBtn");
  const resetBtn = document.getElementById("resetCustomizeBtn");
  const form = document.getElementById("customizeForm");

  openBtn.addEventListener("click", () => {
    const active = getActiveLetter();
    document.getElementById("inputLetterSender").value = active.sender;
    document.getElementById("inputLetterGreeting").value = active.greeting;
    document.getElementById("inputHeroTitle").value = profileData.heroTitle;
    document.getElementById("inputHeroBadge").value = profileData.heroBadge;
    document.getElementById("inputLetterText").value = active.body;
    document.getElementById("inputSignature").value = active.signature;
    modal.classList.add("active");
  });

  closeBtn.addEventListener("click", () => modal.classList.remove("active"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("active");
  });

  resetBtn.addEventListener("click", () => {
    profileData = {
      ...DEFAULT_PROFILE,
      letters: DEFAULT_LETTERS.map((l) => ({ ...l })),
      activeLetterId: DEFAULT_LETTERS[0].id
    };
    saveJSON(STORAGE_KEYS.profile, profileData);
    applyProfileData();
    modal.classList.remove("active");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const activeIdx = profileData.letters.findIndex((l) => l.id === profileData.activeLetterId);
    const idx = activeIdx >= 0 ? activeIdx : 0;
    const currentLetter = profileData.letters[idx];

    profileData.heroTitle = document.getElementById("inputHeroTitle").value.trim() || DEFAULT_PROFILE.heroTitle;
    profileData.heroBadge = document.getElementById("inputHeroBadge").value.trim() || DEFAULT_PROFILE.heroBadge;
    profileData.letters[idx] = {
      ...currentLetter,
      sender: document.getElementById("inputLetterSender").value.trim() || currentLetter.sender,
      greeting: document.getElementById("inputLetterGreeting").value.trim() || currentLetter.greeting,
      body: document.getElementById("inputLetterText").value.trim() || currentLetter.body,
      signature: document.getElementById("inputSignature").value.trim() || currentLetter.signature
    };

    saveJSON(STORAGE_KEYS.profile, profileData);
    applyProfileData();
    modal.classList.remove("active");
    launchConfetti(80);
  });
}

// Guestbook Wishes Wall (Real-Time Preview + Cross-Tab + Firebase Realtime Database Sync)
let firebaseWishesRef = null;
let lastKnownWishCount = wishesList.length;
const wishChannel = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("lexy_bday_wishes_live") : null;

function setLiveSyncStatus(text, isCloud = false) {
  const label = document.getElementById("liveSyncLabel");
  const dot = document.getElementById("liveSyncDot");
  if (label) label.textContent = text;
  if (dot) {
    dot.classList.toggle("cloud-connected", Boolean(isCloud));
  }
}

function deleteWish(wish, idx) {
  if (firebaseWishesRef && wish._key) {
    firebaseWishesRef.child(wish._key).remove().catch(() => {
      showMobileToast("Couldn't delete from Firebase—check database rules");
    });
    return;
  }
  wishesList.splice(idx, 1);
  lastKnownWishCount = wishesList.length;
  saveJSON(STORAGE_KEYS.wishes, wishesList);
  renderWishes(false);
  if (wishChannel) {
    wishChannel.postMessage({ wishes: wishesList });
  }
}

function renderWishes(animateFirst = false) {
  const board = document.getElementById("wishesBoard");
  board.innerHTML = "";
  const tilts = ["-1.5deg", "1.4deg", "-0.8deg", "1.8deg"];

  wishesList.forEach((wish, idx) => {
    const note = document.createElement("article");
    const popClass = animateFirst && idx === 0 ? " note-pop-in" : "";
    note.className = `sticky-note ${wish.color || "note-blush"}${popClass}`;
    note.style.setProperty("--note-tilt", tilts[idx % tilts.length]);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "wish-delete-btn";
    delBtn.setAttribute("aria-label", `Delete wish from ${wish.author || "guest"}`);
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", () => deleteWish(wish, idx));

    note.innerHTML = `
      <p>“${escapeHTML(wish.message)}”</p>
      <div class="sticky-note-author">— ${escapeHTML(wish.author)}</div>
    `;
    note.appendChild(delBtn);
    board.appendChild(note);
  });
}

function initRealtimeWishesSync() {
  if (wishChannel) {
    wishChannel.onmessage = (event) => {
      if (event.data && Array.isArray(event.data.wishes)) {
        wishesList = event.data.wishes;
        saveJSON(STORAGE_KEYS.wishes, wishesList);
        renderWishes(true);
        showMobileToast("💌 New birthday wish just arrived!");
      }
    };
  }

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEYS.wishes && e.newValue) {
      try {
        wishesList = JSON.parse(e.newValue);
        renderWishes(true);
      } catch {
        // Ignore malformed storage payload
      }
    }
  });

  if (
    typeof firebase !== "undefined" &&
    FIREBASE_CONFIG &&
    FIREBASE_CONFIG.databaseURL &&
    FIREBASE_CONFIG.databaseURL.trim() !== ""
  ) {
    try {
      if (!firebase.apps.length) {
        firebase.initializeApp(FIREBASE_CONFIG);
      }
      const db = firebase.database();
      firebaseWishesRef = db.ref("sizzy_lexy_21st_wishes");

      firebaseWishesRef.on(
        "value",
        (snapshot) => {
          const val = snapshot.val();
          if (!val) {
            wishesList = [];
            lastKnownWishCount = 0;
            saveJSON(STORAGE_KEYS.wishes, wishesList);
            renderWishes(false);
            setLiveSyncStatus("🟢 Live Connected • 0 wishes synced across all devices", true);
            return;
          }

          const items = Object.entries(val)
            .map(([key, item]) => ({ ...item, _key: key }))
            .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

          const hasNewArrival = items.length > lastKnownWishCount;
          lastKnownWishCount = items.length;
          wishesList = items;
          saveJSON(STORAGE_KEYS.wishes, wishesList);
          renderWishes(hasNewArrival);
          setLiveSyncStatus(`🟢 Live Connected • ${items.length} wishes synced across all devices`, true);

          if (hasNewArrival) {
            showMobileToast("💌 New live birthday wish pinned!");
          }
        },
        (err) => {
          const code = err && err.code ? ` (${err.code})` : "";
          setLiveSyncStatus(`⚠️ Firebase sync error${code} • Using local view`, false);
        }
      );
    } catch {
      setLiveSyncStatus("Live Wall Ready • Instant local & tab sync active", false);
    }
  }
}

function setupWishForm() {
  const form = document.getElementById("wishForm");
  const authorInput = document.getElementById("wishAuthor");
  const colorSelect = document.getElementById("wishColor");
  const messageInput = document.getElementById("wishMessage");

  const previewWrap = document.getElementById("livePreviewWrap");
  const previewNote = document.getElementById("livePreviewNote");
  const previewText = document.getElementById("livePreviewText");
  const previewAuthor = document.getElementById("livePreviewAuthor");

  const updateLivePreview = () => {
    const author = authorInput.value.trim();
    const message = messageInput.value.trim();
    const color = colorSelect.value || "note-blush";

    if (!author && !message) {
      previewWrap.hidden = true;
      return;
    }

    previewWrap.hidden = false;
    previewNote.className = `sticky-note ${color} live-preview-note`;
    previewText.textContent = message ? `“${message}”` : "“Typing your birthday wish...”";
    previewAuthor.textContent = `— ${author || "Your Name"}`;
  };

  authorInput.addEventListener("input", updateLivePreview);
  messageInput.addEventListener("input", updateLivePreview);
  colorSelect.addEventListener("change", updateLivePreview);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = authorInput.value.trim();
    const color = colorSelect.value;
    const message = messageInput.value.trim();
    if (!author || !message) return;

    const newWish = { author, color, message, createdAt: Date.now() };

    if (firebaseWishesRef) {
      firebaseWishesRef.push(newWish).catch((err) => {
        const code = err && err.code ? ` (${err.code})` : "";
        showMobileToast(`Could not save to Firebase${code}`);
      });
    } else {
      wishesList.unshift(newWish);
      lastKnownWishCount = wishesList.length;
      saveJSON(STORAGE_KEYS.wishes, wishesList);
      renderWishes(true);
      if (wishChannel) {
        wishChannel.postMessage({ wishes: wishesList });
      }
    }

    form.reset();
    previewWrap.hidden = true;
    launchConfetti(90);
    playChime();
  });

  initRealtimeWishesSync();
}

// Confetti Engine
let confettiParticles = [];
let confettiAnimId = null;

function setupConfettiCanvas() {
  const canvas = document.getElementById("confettiCanvas");
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);
}

function launchConfetti(count = 100) {
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  const colors = ["#d95d78", "#f4b942", "#74c69d", "#9b87f5", "#ff8fab", "#ffd166"];

  for (let i = 0; i < count; i++) {
    confettiParticles.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 8 + Math.random() * 6,
      h: 5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4,
      vy: 2.5 + Math.random() * 4.5,
      rot: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10
    });
  }

  if (!confettiAnimId) {
    const step = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiParticles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      confettiParticles = confettiParticles.filter((p) => p.y < canvas.height + 30);
      if (confettiParticles.length > 0) {
        confettiAnimId = requestAnimationFrame(step);
      } else {
        confettiAnimId = null;
      }
    };
    confettiAnimId = requestAnimationFrame(step);
  }
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showMobileToast(message) {
  let toast = document.getElementById("mobileToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "mobileToast";
    toast.className = "mobile-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 2400);
}

function setupMobileShareAndToast() {
  const shareBtn = document.getElementById("shareScrapbookBtn");
  if (!shareBtn) return;

  shareBtn.addEventListener("click", async () => {
    const shareUrl = window.location.href;
    const shareTitle = document.title || "Happy 21st Birthday, Sizzy Lexy!";
    const shareText = "Check out Sizzy Lexy's 21st Birthday Scrapbook!";

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl
        });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        showMobileToast("Scrapbook link copied to clipboard!");
        return;
      } catch {
        // Fallback below
      }
    }

    showMobileToast("Copy the link from your browser address bar to share!");
  });
}
