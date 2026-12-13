:root {
  --bg-cream: #fdf8f3;
  --bg-paper: #fffdf9;
  --ink-dark: #2f2523;
  --ink-muted: #6d5c58;
  --rose-primary: #d95d78;
  --rose-deep: #b8425c;
  --rose-soft: #fce8ed;
  --gold-accent: #e5a93c;
  --sage-soft: #e6f2ea;
  --butter-soft: #fff5d6;
  --lavender-soft: #efe9fa;
  --shadow-polaroid: 0 12px 28px rgba(47, 37, 35, 0.12), 0 2px 6px rgba(47, 37, 35, 0.08);
  --shadow-soft: 0 18px 40px rgba(84, 52, 58, 0.1);
  --radius-card: 20px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: "Nunito", -apple-system, BlinkMacSystemFont, sans-serif;
  background-color: var(--bg-cream);
  background-image:
    radial-gradient(rgba(217, 93, 120, 0.08) 1.2px, transparent 1.2px),
    radial-gradient(rgba(229, 169, 60, 0.08) 1.2px, var(--bg-cream) 1.2px);
  background-size: 32px 32px;
  background-position: 0 0, 16px 16px;
  color: var(--ink-dark);
  line-height: 1.6;
  overflow-x: hidden;
  -webkit-tap-highlight-color: rgba(217, 93, 120, 0.16);
  padding-bottom: env(safe-area-inset-bottom, 0px);
}

/* Ambient Floating Elements */
.ambient-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.floating-item {
  position: absolute;
  bottom: -60px;
  font-size: 1.5rem;
  opacity: 0.45;
  animation: floatUp linear infinite;
}

@keyframes floatUp {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0;
  }
  15% {
    opacity: 0.5;
  }
  85% {
    opacity: 0.45;
  }
  100% {
    transform: translateY(-115vh) rotate(24deg);
    opacity: 0;
  }
}

/* Confetti Canvas */
#confettiCanvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 999;
}

/* Envelope Opening Screen */
.envelope-screen {
  position: fixed;
  inset: 0;
  z-index: 900;
  background: radial-gradient(circle at top, #fff3f6 0%, #f9e6dc 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  transition: opacity 0.7s ease, visibility 0.7s ease, transform 0.7s ease;
}

.envelope-screen.hidden {
  opacity: 0;
  visibility: hidden;
  transform: scale(1.04);
  pointer-events: none;
}

.envelope-wrapper {
  text-align: center;
  max-width: 420px;
  width: 100%;
}

.envelope-eyebrow {
  font-family: "Caveat", cursive;
  font-size: 1.75rem;
  color: var(--rose-deep);
  margin-bottom: 20px;
}

.envelope {
  position: relative;
  width: 310px;
  height: 205px;
  margin: 0 auto 28px;
  cursor: pointer;
  perspective: 900px;
  transition: transform 0.3s ease;
}

.envelope:hover {
  transform: translateY(-4px) scale(1.02);
}

.envelope-back {
  position: absolute;
  inset: 0;
  background: #e89aa9;
  border-radius: 14px;
  box-shadow: 0 22px 45px rgba(145, 59, 77, 0.24);
}

.envelope-letter-preview {
  position: absolute;
  left: 16px;
  right: 16px;
  top: 14px;
  bottom: 14px;
  background: #fffdf9;
  border-radius: 10px;
  padding: 20px 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  z-index: 2;
}

.envelope-letter-preview span {
  font-family: "Caveat", cursive;
  font-size: 1.55rem;
  color: var(--ink-muted);
}

.envelope-letter-preview strong {
  font-family: "Playfair Display", serif;
  font-size: 1.45rem;
  color: var(--rose-primary);
}

.envelope.opened .envelope-letter-preview {
  transform: translateY(-76px);
}

.envelope-front {
  position: absolute;
  inset: 0;
  z-index: 3;
  border-radius: 14px;
  background: linear-gradient(135deg, #f6b6c3 0%, #ee9aaa 100%);
  clip-path: polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%);
}

.envelope-flap {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 118px;
  background: linear-gradient(180deg, #f3a4b4 0%, #e78a9d 100%);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  transform-origin: top center;
  transition: transform 0.6s ease;
  z-index: 4;
  border-top-left-radius: 14px;
  border-top-right-radius: 14px;
}

.envelope.opened .envelope-flap {
  transform: rotateX(180deg);
  z-index: 1;
}

.wax-seal {
  position: absolute;
  top: 86px;
  left: 50%;
  transform: translateX(-50%);
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #d9536f, #9e2640);
  color: #fff6e9;
  font-family: "Playfair Display", serif;
  font-weight: 800;
  font-size: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 14px rgba(120, 24, 45, 0.38);
  border: 2px dashed rgba(255, 240, 220, 0.45);
  z-index: 5;
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.envelope.opened .wax-seal {
  opacity: 0;
  transform: translateX(-50%) scale(0.7);
}

.open-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--rose-primary);
  color: #fff;
  border: none;
  border-radius: 999px;
  padding: 14px 28px;
  font-family: inherit;
  font-size: 1.05rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(217, 93, 120, 0.35);
  transition: transform 0.2s ease, background 0.2s ease;
}

.open-btn:hover {
  background: var(--rose-deep);
  transform: translateY(-2px);
}

/* Sticky Topbar */
.topbar {
  position: sticky;
  top: 0;
  z-index: 100;
  padding-top: env(safe-area-inset-top, 0px);
  background: rgba(255, 253, 249, 0.9);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(217, 93, 120, 0.14);
}

.topbar-inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  font-size: 1.02rem;
  color: var(--rose-deep);
}

.brand-badge {
  font-size: 1.35rem;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 14px;
}

.nav-links a {
  text-decoration: none;
  color: var(--ink-muted);
  font-weight: 700;
  font-size: 0.88rem;
  transition: color 0.2s ease;
}

.nav-links a:hover {
  color: var(--rose-primary);
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 1px solid rgba(217, 93, 120, 0.25);
  background: #fff;
  color: var(--ink-dark);
  padding: 8px 14px;
  border-radius: 999px;
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.icon-btn:hover {
  background: var(--rose-soft);
}

.icon-btn.primary-pill {
  background: var(--rose-primary);
  color: #fff;
  border-color: var(--rose-primary);
}

.icon-btn.primary-pill:hover {
  background: var(--rose-deep);
}

/* Main Scrapbook Layout */
.scrapbook-main {
  position: relative;
  z-index: 1;
  max-width: 1160px;
  margin: 0 auto;
  padding: 36px 20px 80px;
  display: flex;
  flex-direction: column;
  gap: 68px;
}

/* Hero Section */
.hero-card {
  position: relative;
  background: var(--bg-paper);
  border-radius: 26px;
  padding: 52px 32px;
  text-align: center;
  box-shadow: var(--shadow-soft);
  border: 1px solid rgba(217, 93, 120, 0.14);
}

.washi-tape {
  position: absolute;
  width: 120px;
  height: 30px;
  background: rgba(242, 166, 182, 0.55);
  border-left: 2px dashed rgba(255, 255, 255, 0.6);
  border-right: 2px dashed rgba(255, 255, 255, 0.6);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
}

.tape-top-left {
  top: -12px;
  left: 28px;
  transform: rotate(-8deg);
}

.tape-top-right {
  top: -12px;
  right: 28px;
  transform: rotate(7deg);
  background: rgba(235, 195, 108, 0.55);
}

.hero-tag {
  display: inline-block;
  background: var(--rose-soft);
  color: var(--rose-deep);
  padding: 6px 16px;
  border-radius: 999px;
  font-weight: 800;
  font-size: 0.88rem;
  margin-bottom: 14px;
}

.hero-title {
  font-family: "Playfair Display", serif;
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  font-weight: 800;
  color: var(--ink-dark);
  line-height: 1.15;
  margin-bottom: 16px;
}

.hero-subtitle {
  max-width: 640px;
  margin: 0 auto 28px;
  font-size: 1.08rem;
  color: var(--ink-muted);
}

.hero-cta-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: 999px;
  font-family: inherit;
  font-size: 0.98rem;
  font-weight: 800;
  text-decoration: none;
  border: none;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.action-btn:hover {
  transform: translateY(-2px);
}

.rose-btn {
  background: var(--rose-primary);
  color: #fff;
  box-shadow: 0 8px 20px rgba(217, 93, 120, 0.28);
}

.rose-btn:hover {
  background: var(--rose-deep);
}

.cream-btn {
  background: var(--butter-soft);
  color: var(--ink-dark);
  border: 1px solid rgba(229, 169, 60, 0.35);
}

.cream-btn:hover {
  background: #ffecb3;
}

/* Handwritten Letter Sheet */
.letter-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-bottom: 22px;
}

.letter-tab-btn {
  padding: 10px 18px;
  border-radius: 999px;
  border: 1px solid rgba(217, 93, 120, 0.25);
  background: #fff;
  color: var(--ink-dark);
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.letter-tab-btn:hover {
  background: var(--rose-soft);
}

.letter-tab-btn.active {
  background: var(--rose-primary);
  color: #fff;
  border-color: var(--rose-primary);
  box-shadow: 0 6px 16px rgba(217, 93, 120, 0.25);
}

.paper-sheet {
  position: relative;
  max-width: 780px;
  margin: 0 auto;
  background: #fffefb;
  background-image: repeating-linear-gradient(
    to bottom,
    transparent 0px,
    transparent 33px,
    rgba(217, 93, 120, 0.11) 34px
  );
  padding: 44px 36px 40px;
  border-radius: 18px;
  box-shadow: var(--shadow-polaroid);
  border: 1px solid rgba(217, 93, 120, 0.15);
}

.paper-pin {
  position: absolute;
  top: -16px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 2rem;
}

.letter-date {
  display: block;
  font-size: 0.85rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--rose-primary);
  margin-bottom: 6px;
}

.letter-greeting {
  font-family: "Playfair Display", serif;
  font-size: clamp(1.45rem, 2.8vw, 1.95rem);
  color: var(--ink-dark);
  margin-bottom: 14px;
}

.section-heading {
  font-family: "Playfair Display", serif;
  font-size: clamp(1.65rem, 3.2vw, 2.25rem);
  color: var(--ink-dark);
  margin-bottom: 14px;
}

.letter-body p {
  font-family: "Caveat", cursive;
  font-size: 1.62rem;
  line-height: 1.48;
  color: #382c2a;
  margin-bottom: 18px;
}

.letter-signoff {
  margin-top: 22px;
  margin-bottom: 0 !important;
}

/* Section Headers */
.section-title-wrap {
  text-align: center;
  margin-bottom: 28px;
}

.section-kicker {
  display: inline-block;
  font-weight: 800;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--rose-primary);
  margin-bottom: 6px;
}

.section-hint {
  color: var(--ink-muted);
  font-size: 0.96rem;
}

/* Then vs. Now Comparison Slider */
.then-now-switcher {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-bottom: 22px;
}

.pair-btn {
  padding: 10px 18px;
  border-radius: 999px;
  border: 1px solid rgba(217, 93, 120, 0.25);
  background: #fff;
  color: var(--ink-dark);
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pair-btn.active {
  background: var(--rose-primary);
  color: #fff;
  border-color: var(--rose-primary);
  box-shadow: 0 6px 16px rgba(217, 93, 120, 0.25);
}

.compare-frame {
  max-width: 720px;
  margin: 0 auto;
  background: #fff;
  padding: 16px 16px 22px;
  border-radius: 16px;
  box-shadow: var(--shadow-polaroid);
}

.compare-container {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 10px;
  user-select: none;
  background: #f2ebe6;
  touch-action: pan-y;
}

.compare-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.compare-overlay {
  position: absolute;
  inset: 0;
  clip-path: inset(0 50% 0 0);
}

.compare-badge {
  position: absolute;
  top: 14px;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  z-index: 3;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
}

.badge-then {
  left: 14px;
  background: rgba(255, 253, 249, 0.94);
  color: var(--ink-dark);
}

.badge-now {
  right: 14px;
  background: var(--rose-primary);
  color: #fff;
}

.compare-divider {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 3px;
  background: #fff;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.35);
  z-index: 4;
  pointer-events: none;
  transform: translateX(-50%);
}

.compare-handle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--rose-primary);
  color: #fff;
  font-weight: 800;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3px solid #fff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
}

.compare-range {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: ew-resize;
  z-index: 5;
  touch-action: pan-y;
}

.compare-caption {
  margin-top: 14px;
  text-align: center;
  font-family: "Caveat", cursive;
  font-size: 1.55rem;
  color: var(--ink-dark);
}

/* "21 Things We Love About Lexy" Flip Cards */
.reasons-controls {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 24px;
}

.reasons-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 18px;
}

.flip-card {
  height: 178px;
  perspective: 1000px;
  cursor: pointer;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  transform-style: preserve-3d;
}

.flip-card.flipped .flip-card-inner {
  transform: rotateY(180deg);
}

.flip-card-front,
.flip-card-back {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: 18px;
  padding: 18px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  box-shadow: 0 10px 22px rgba(47, 37, 35, 0.09);
}

.flip-card-front {
  background: linear-gradient(145deg, #fffdf9 0%, #fce8ed 100%);
  border: 2px solid rgba(217, 93, 120, 0.22);
}

.flip-card:nth-child(even) .flip-card-front {
  background: linear-gradient(145deg, #fffdf9 0%, #fff5d6 100%);
  border-color: rgba(229, 169, 60, 0.28);
}

.flip-card:nth-child(3n) .flip-card-front {
  background: linear-gradient(145deg, #fffdf9 0%, #e6f2ea 100%);
  border-color: rgba(116, 198, 157, 0.3);
}

.reason-number {
  font-family: "Playfair Display", serif;
  font-size: 2.1rem;
  font-weight: 800;
  color: var(--rose-primary);
  line-height: 1;
}

.reason-tap-hint {
  margin-top: 8px;
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ink-muted);
}

.flip-card-back {
  background: #fff;
  border: 2px solid var(--rose-primary);
  transform: rotateY(180deg);
}

.reason-badge-mini {
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--rose-primary);
  margin-bottom: 6px;
}

.reason-text {
  font-family: "Caveat", cursive;
  font-size: 1.38rem;
  line-height: 1.25;
  color: var(--ink-dark);
  padding: 2px 4px;
  border-radius: 6px;
}

.reason-text:focus {
  background: #fdf2f4;
  outline: 1px dashed var(--rose-primary);
}

/* Polaroid Grid */
.polaroid-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
  align-items: start;
}

.polaroid-card {
  position: relative;
  background: #fff;
  padding: 14px 14px 20px;
  border-radius: 6px;
  box-shadow: var(--shadow-polaroid);
  transform: rotate(var(--tilt, 0deg));
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease;
}

.polaroid-card:hover {
  transform: rotate(0deg) translateY(-6px) scale(1.02);
  box-shadow: 0 20px 38px rgba(47, 37, 35, 0.18);
  z-index: 5;
}

.polaroid-tape {
  position: absolute;
  top: -11px;
  left: 50%;
  transform: translateX(-50%) rotate(-2deg);
  width: 86px;
  height: 24px;
  background: rgba(242, 166, 182, 0.62);
  z-index: 2;
}

.polaroid-card:nth-child(even) .polaroid-tape {
  background: rgba(169, 212, 186, 0.62);
  transform: translateX(-50%) rotate(3deg);
}

.polaroid-card:nth-child(3n) .polaroid-tape {
  background: rgba(238, 202, 122, 0.65);
}

.polaroid-photo-wrap {
  width: 100%;
  overflow: hidden;
  border-radius: 3px;
  background: #f3ece7;
  cursor: zoom-in;
}

.polaroid-photo-wrap img {
  width: 100%;
  height: auto;
  display: block;
  filter: contrast(1.03) saturate(1.05);
  transition: transform 0.35s ease;
}

.polaroid-card:hover .polaroid-photo-wrap img {
  transform: scale(1.04);
}

.polaroid-caption {
  margin-top: 14px;
  font-family: "Caveat", cursive;
  font-size: 1.48rem;
  line-height: 1.25;
  text-align: center;
  color: #362927;
  padding: 4px 6px;
  border-radius: 6px;
  cursor: text;
  transition: background 0.2s ease;
}

.polaroid-caption:hover,
.polaroid-caption:focus {
  background: #fdf2f4;
  outline: 1px dashed var(--rose-primary);
}

/* 35mm Film Strip */
.film-strip-container {
  background: #231f20;
  border-radius: 16px;
  padding: 14px 0;
  box-shadow: 0 18px 36px rgba(25, 20, 21, 0.24);
  overflow: hidden;
}

.film-sprockets {
  height: 16px;
  background-image: repeating-linear-gradient(
    to right,
    transparent 0px,
    transparent 14px,
    #fdf8f3 14px,
    #fdf8f3 26px,
    transparent 26px,
    transparent 40px
  );
  opacity: 0.85;
}

.film-sprockets.top {
  margin-bottom: 12px;
}

.film-sprockets.bottom {
  margin-top: 12px;
}

.film-frames-track {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
  padding: 0 18px;
}

.film-frame {
  background: #141213;
  border: 2px solid #3a3436;
  border-radius: 8px;
  padding: 10px;
  cursor: zoom-in;
  transition: transform 0.25s ease, border-color 0.25s ease;
}

.film-frame:hover {
  transform: translateY(-4px);
  border-color: var(--gold-accent);
}

.film-frame img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 4px;
  display: block;
}

.film-frame-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
  font-size: 0.82rem;
  color: #e6c678;
  font-weight: 700;
}

/* Interactive Birthday Cake */
.cake-card {
  background: var(--bg-paper);
  border-radius: 26px;
  padding: 44px 24px;
  text-align: center;
  box-shadow: var(--shadow-soft);
  border: 1px solid rgba(217, 93, 120, 0.14);
}

.cake-stage {
  margin: 34px auto 28px;
  display: flex;
  justify-content: center;
}

.cake-illustration {
  position: relative;
  width: 280px;
  padding-top: 64px;
}

.candles-row {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 28px;
  z-index: 4;
}

.candle {
  position: relative;
  width: 34px;
  height: 66px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.flame {
  width: 16px;
  height: 24px;
  background: radial-gradient(circle at 50% 70%, #fff7b2 0%, #ffb703 55%, #fb5607 100%);
  border-radius: 50% 50% 50% 50% / 65% 65% 35% 35%;
  box-shadow: 0 0 14px #ffb703, 0 0 28px rgba(251, 86, 7, 0.55);
  cursor: pointer;
  animation: flicker 0.9s infinite alternate ease-in-out;
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.candle.out .flame {
  opacity: 0;
  transform: scale(0.2);
  pointer-events: none;
}

.smoke {
  position: absolute;
  top: -14px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(160, 150, 150, 0.65);
  opacity: 0;
  pointer-events: none;
}

.candle.out .smoke {
  animation: smokeRise 1.2s ease-out forwards;
}

@keyframes flicker {
  0% {
    transform: scale(1) rotate(-2deg);
  }
  100% {
    transform: scale(1.08) rotate(3deg);
  }
}

@keyframes smokeRise {
  0% {
    opacity: 0.8;
    transform: translateY(0) scale(0.8);
  }
  100% {
    opacity: 0;
    transform: translateY(-28px) scale(2.1);
  }
}

.wick {
  width: 2px;
  height: 6px;
  background: #3a2e2c;
}

.number-digit {
  font-family: "Playfair Display", serif;
  font-weight: 800;
  font-size: 2.6rem;
  line-height: 1;
  color: var(--rose-primary);
  text-shadow:
    0 2px 0 #fff,
    0 4px 10px rgba(217, 93, 120, 0.35);
  background: linear-gradient(180deg, #fffdf9 0%, #ffe3ea 100%);
  border: 2px solid var(--rose-primary);
  border-radius: 10px;
  padding: 2px 8px 4px;
  box-shadow: 0 4px 10px rgba(47, 37, 35, 0.14);
}

.cake-top-tier {
  position: relative;
  width: 200px;
  height: 68px;
  margin: 0 auto;
  background: #ffd6e0;
  border-radius: 16px 16px 6px 6px;
  box-shadow: inset 0 -6px 0 rgba(217, 93, 120, 0.18);
  z-index: 3;
}

.frosting-drips {
  display: flex;
  justify-content: space-around;
}

.frosting-drips span {
  width: 24px;
  height: 22px;
  background: #fffdf9;
  border-radius: 0 0 14px 14px;
}

.cake-bottom-tier {
  position: relative;
  width: 256px;
  height: 82px;
  margin: -4px auto 0;
  background: #f7a8b8;
  border-radius: 16px 16px 10px 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 -8px 0 rgba(184, 66, 92, 0.22);
  z-index: 2;
}

.cake-ribbon {
  background: #fffdf9;
  color: var(--rose-deep);
  font-family: "Caveat", cursive;
  font-size: 1.45rem;
  font-weight: 700;
  padding: 2px 18px;
  border-radius: 999px;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);
}

.cake-plate {
  width: 292px;
  height: 16px;
  margin: 0 auto;
  background: #e9dfd8;
  border-radius: 999px;
  box-shadow: 0 8px 18px rgba(47, 37, 35, 0.14);
}

.cake-controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

/* Microphone Blow-Out Button & Meter */
.mic-btn {
  background: #fff;
  color: var(--rose-deep);
  border: 2px solid var(--rose-primary);
}

.mic-btn:hover {
  background: var(--rose-soft);
}

.mic-btn.listening {
  background: var(--rose-deep);
  color: #fff;
  animation: pulseMic 1.2s infinite ease-in-out;
}

@keyframes pulseMic {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(217, 93, 120, 0.45);
  }
  50% {
    box-shadow: 0 0 0 10px rgba(217, 93, 120, 0);
  }
}

.mic-meter-wrap {
  max-width: 340px;
  margin: 18px auto 0;
  display: none;
  flex-direction: column;
  gap: 6px;
}

.mic-meter-wrap.active {
  display: flex;
}

.mic-meter-label {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--rose-deep);
}

.mic-meter-bar {
  width: 100%;
  height: 10px;
  background: var(--rose-soft);
  border-radius: 999px;
  overflow: hidden;
  border: 1px solid rgba(217, 93, 120, 0.25);
}

.mic-meter-fill {
  width: 0%;
  height: 100%;
  background: linear-gradient(90deg, var(--gold-accent), var(--rose-primary));
  border-radius: 999px;
  transition: width 0.08s linear;
}

/* Time Capsule For 22 */
.capsule-card {
  max-width: 720px;
  margin: 0 auto;
  background: linear-gradient(160deg, #fffdf9 0%, #fff4f7 100%);
  border: 2px dashed rgba(217, 93, 120, 0.35);
  border-radius: 24px;
  padding: 32px 28px;
  box-shadow: var(--shadow-soft);
}

.capsule-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.capsule-badge-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.capsule-pill {
  background: #fff;
  border: 1px solid rgba(217, 93, 120, 0.22);
  color: var(--rose-deep);
  font-size: 0.82rem;
  font-weight: 800;
  padding: 5px 12px;
  border-radius: 999px;
}

.capsule-label span {
  display: block;
  font-family: "Playfair Display", serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--ink-dark);
  margin-bottom: 8px;
}

.capsule-form textarea,
.capsule-form input {
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid rgba(109, 92, 88, 0.25);
  font-family: inherit;
  font-size: 16px;
  background: #fff;
  color: var(--ink-dark);
}

.capsule-form textarea {
  font-family: "Caveat", cursive;
  font-size: 1.52rem;
  line-height: 1.4;
}

.capsule-form textarea:focus,
.capsule-form input:focus {
  outline: 2px solid rgba(217, 93, 120, 0.35);
  border-color: var(--rose-primary);
}

.capsule-bottom-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 12px;
  align-items: center;
}

.capsule-sealed-view {
  text-align: center;
  padding: 10px 6px;
}

.capsule-wax-emblem {
  width: 64px;
  height: 64px;
  margin: 0 auto 14px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #e05a77, #9e2640);
  color: #fff;
  font-size: 1.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 20px rgba(158, 38, 64, 0.3);
}

.capsule-sealed-title {
  font-family: "Playfair Display", serif;
  font-size: 1.65rem;
  color: var(--ink-dark);
  margin-bottom: 4px;
}

.capsule-sealed-meta {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--ink-muted);
}

.capsule-countdown {
  display: inline-block;
  margin-top: 10px;
  padding: 6px 16px;
  border-radius: 999px;
  background: var(--butter-soft);
  color: var(--ink-dark);
  font-weight: 800;
  font-size: 0.88rem;
}

.capsule-peek-box {
  margin: 20px auto 0;
  max-width: 580px;
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  text-align: left;
  border: 1px solid rgba(217, 93, 120, 0.2);
  box-shadow: 0 6px 16px rgba(47, 37, 35, 0.06);
}

.capsule-peek-mood {
  font-size: 0.84rem;
  font-weight: 800;
  color: var(--rose-primary);
  margin-bottom: 8px;
}

.capsule-peek-text {
  font-family: "Caveat", cursive;
  font-size: 1.52rem;
  line-height: 1.4;
  color: var(--ink-dark);
  white-space: pre-wrap;
}

.capsule-sealed-actions {
  margin-top: 20px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

/* Guestbook / Wishes Wall */
.wishes-section {
  text-align: center;
}

.wishes-section .wish-form,
.wishes-section .wishes-board {
  text-align: left;
}

.live-sync-bar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 0 auto 14px;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(217, 93, 120, 0.22);
  font-size: 0.84rem;
  font-weight: 700;
  color: #6b4c57;
  box-shadow: 0 4px 12px rgba(217, 93, 120, 0.08);
}

.live-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #2ec4b6;
  box-shadow: 0 0 0 0 rgba(46, 196, 182, 0.6);
  animation: livePulse 2s infinite;
}

.live-dot.cloud-connected {
  background: #10b981;
}

@keyframes livePulse {
  0% { box-shadow: 0 0 0 0 rgba(46, 196, 182, 0.65); }
  70% { box-shadow: 0 0 0 7px rgba(46, 196, 182, 0); }
  100% { box-shadow: 0 0 0 0 rgba(46, 196, 182, 0); }
}

.live-preview-wrap {
  max-width: 560px;
  margin: 0 auto 22px;
  text-align: left;
}

.live-preview-note {
  position: relative;
  border: 2px dashed rgba(217, 93, 120, 0.45);
  transform: rotate(-0.6deg);
  transition: background-color 0.25s ease, transform 0.2s ease;
}

.live-preview-badge {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #d95d78;
  background: rgba(255, 255, 255, 0.85);
  padding: 2px 9px;
  border-radius: 999px;
  margin-bottom: 8px;
}

.wish-form {
  max-width: 680px;
  margin: 0 auto 36px;
  background: var(--bg-paper);
  padding: 24px;
  border-radius: 20px;
  box-shadow: var(--shadow-soft);
  border: 1px solid rgba(217, 93, 120, 0.15);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.wish-inputs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.wish-form input,
.wish-form select,
.wish-form textarea,
.customize-form input,
.customize-form textarea {
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid rgba(109, 92, 88, 0.25);
  font-family: inherit;
  font-size: 16px;
  background: #fff;
  color: var(--ink-dark);
}

.wish-form input:focus,
.wish-form select:focus,
.wish-form textarea:focus {
  outline: 2px solid rgba(217, 93, 120, 0.35);
  border-color: var(--rose-primary);
}

.wishes-board {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 22px;
}

.sticky-note {
  position: relative;
  padding: 22px 20px 18px;
  border-radius: 14px;
  box-shadow: 0 10px 22px rgba(47, 37, 35, 0.1);
  transform: rotate(var(--note-tilt, -1deg));
  transition: transform 0.22s ease;
}

.sticky-note:hover {
  transform: rotate(0deg) translateY(-4px);
}

.sticky-note::before {
  content: "📍";
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 1.2rem;
}

.sticky-note.note-pop-in {
  animation: notePopIn 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes notePopIn {
  0% {
    opacity: 0;
    transform: translateY(-14px) scale(0.94);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1) rotate(var(--note-tilt, 0deg));
  }
}

.note-blush {
  background: var(--rose-soft);
}

.note-butter {
  background: var(--butter-soft);
}

.note-sage {
  background: var(--sage-soft);
}

.note-lavender {
  background: var(--lavender-soft);
}

.sticky-note p {
  font-family: "Caveat", cursive;
  font-size: 1.48rem;
  line-height: 1.32;
  color: var(--ink-dark);
  margin-bottom: 12px;
}

.sticky-note-author {
  font-size: 0.85rem;
  font-weight: 800;
  color: var(--ink-muted);
}

/* Modals (Lightbox & Customize) */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 950;
  background: rgba(26, 20, 21, 0.82);
  backdrop-filter: blur(6px);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-backdrop.active {
  display: flex;
}

.lightbox-card {
  position: relative;
  max-width: 860px;
  width: 100%;
  background: #fff;
  padding: 16px 16px 22px;
  border-radius: 14px;
  text-align: center;
  touch-action: pan-y;
}

.lightbox-figure img {
  max-height: 72vh;
  width: auto;
  max-width: 100%;
  border-radius: 8px;
  display: block;
  margin: 0 auto;
}

.lightbox-figure figcaption {
  margin-top: 14px;
  font-family: "Caveat", cursive;
  font-size: 1.75rem;
  color: var(--ink-dark);
}

.modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: rgba(47, 37, 35, 0.1);
  color: var(--ink-dark);
  font-size: 1.1rem;
  font-weight: 800;
  cursor: pointer;
}

.lightbox-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.92);
  color: var(--ink-dark);
  font-size: 1.8rem;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.lightbox-nav.prev {
  left: -14px;
}

.lightbox-nav.next {
  right: -14px;
}

.customize-card {
  position: relative;
  max-width: 520px;
  width: 100%;
  background: var(--bg-paper);
  padding: 28px;
  border-radius: 22px;
  box-shadow: var(--shadow-soft);
}

.customize-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.customize-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.customize-form label span {
  display: block;
  font-weight: 800;
  font-size: 0.88rem;
  margin-bottom: 5px;
  color: var(--ink-muted);
}

.customize-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 6px;
}

.scrapbook-footer {
  text-align: center;
  padding: 28px 16px;
  color: var(--ink-muted);
  font-size: 0.95rem;
}

/* Mobile Dock & Toast */
.mobile-bottom-dock {
  display: none;
}

.mobile-toast {
  position: fixed;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%) translateY(16px);
  background: rgba(47, 37, 35, 0.94);
  color: #fffdf9;
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 700;
  z-index: 980;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease, transform 0.25s ease;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.22);
  white-space: nowrap;
}

.mobile-toast.visible {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

@media (max-width: 860px) {
  .nav-links {
    display: none;
  }

  .icon-btn .btn-label {
    display: none;
  }

  .icon-btn {
    padding: 8px 11px;
    min-height: 38px;
  }

  .scrapbook-main {
    padding-bottom: calc(96px + env(safe-area-inset-bottom, 0px));
  }

  .scrapbook-footer {
    padding-bottom: calc(88px + env(safe-area-inset-bottom, 0px));
  }

  .mobile-bottom-dock {
    position: fixed;
    left: 10px;
    right: 10px;
    bottom: calc(10px + env(safe-area-inset-bottom, 0px));
    z-index: 250;
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 4px;
    background: rgba(255, 253, 249, 0.95);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(217, 93, 120, 0.22);
    border-radius: 20px;
    padding: 6px 6px;
    box-shadow: 0 12px 28px rgba(47, 37, 35, 0.16);
  }

  .dock-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    color: var(--ink-muted);
    font-size: 0.7rem;
    font-weight: 800;
    padding: 5px 2px;
    border-radius: 14px;
    min-height: 44px;
    transition: background 0.18s ease, color 0.18s ease;
  }

  .dock-item span:first-child {
    font-size: 1.05rem;
    line-height: 1.1;
  }

  .dock-item:active {
    background: var(--rose-soft);
    color: var(--rose-deep);
  }

  .mobile-toast {
    bottom: calc(78px + env(safe-area-inset-bottom, 0px));
  }
}

@media (max-width: 680px) {
  .wish-inputs {
    grid-template-columns: 1fr;
  }
  .capsule-bottom-row {
    grid-template-columns: 1fr;
  }
  .paper-sheet {
    padding: 36px 22px 30px;
  }
  .lightbox-nav.prev {
    left: 8px;
  }
  .lightbox-nav.next {
    right: 8px;
  }
}
