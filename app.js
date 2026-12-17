/* =====================================================================
   ALVISUELS — UNIFIED SCROLL & INTERACTION ENGINE
   GSAP + ScrollTrigger + Lenis Smooth Scroll
   ===================================================================== */

/* =====================================================================
   ⚙  BOOT-UP / TERMINAL INTRO TIMING CONTROLS (Tweak in seconds)
   ===================================================================== */
const BOOT_TIMING = {
  PHASE1_BOOT_DURATION: 1.5,
  PHASE2_FREEZE_HOLD: 0.14,
  PHASE2_DISSOLVE: 0.38,
  PHASE3_LOGO_REVEAL: 0.85,
  PHASE4_UI_FADE_IN: 0.65,
};

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

/* ---------------------------------------------------------------------
   1. GLOBAL SMOOTH SCROLL — Lenis synced directly to GSAP ticker & ScrollTrigger
   --------------------------------------------------------------------- */
function initSmoother() {
  if (reduceMotion || typeof Lenis === "undefined") return null;
  const lenis = new Lenis({
    lerp: 0.08,
    smoothWheel: true,
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
  window.__lenis = lenis;
  return lenis;
}

/* ---------------------------------------------------------------------
   SHARED 22-SLICE 3D EXTRUDED VECTOR "AL" RING LOGO BUILDER (Hero + The Lab)
   Pure vector SVG 22-slice crystal-chrome 3D engine inspired by the Y2K
   chrome/green/purple emblem: segmented cyber outer ring, inner purple ring,
   recessed Y2K 8-point cyber starburst, and sharp flared Y2K "AL" monogram.
   --------------------------------------------------------------------- */
function buildAlLogoSlices(prefix = "cap", depthPx = 36) {
  // Exact segmented Cyberpunk Blade/Mech Ring traced from the reference silhouette (with vent cutouts via evenodd)
  const RING_PATH =
    "M92.2,4.2 L111.7,4.6 L127.2,7.8 L133.2,10.3 L137.0,18.7 L152.4,27.8 L165.4,27.1 L174.8,36.4 L185.7,52.2 L192.1,66.0 L195.8,79.6 L191.4,80.6 L185.2,62.3 L184.1,61.2 L176.1,58.5 L170.8,50.0 L165.4,43.6 L156.6,43.5 L146.4,45.0 L135.6,37.8 L125.4,33.0 L110.6,29.1 L97.0,28.4 L87.4,19.3 L92.9,17.7 L94.5,15.6 L94.1,14.7 L83.0,15.7 L77.1,12.6 L65.5,16.4 L63.4,18.6 L60.1,28.1 L45.8,37.9 L46.7,27.0 L49.0,18.6 L58.6,13.2 L69.2,9.0 L81.4,5.6 Z " +
    "M101.6,14.2 L98.6,17.7 L114.4,18.9 L117.9,16.7 L113.3,15.2 Z " +
    "M125.6,18.4 L122.6,20.9 L137.5,26.7 L141.4,25.2 L132.9,20.7 Z " +
    "M41.5,30.8 L44.3,31.1 L30.5,44.9 L21.4,59.3 L17.5,61.8 L13.4,71.6 L10.6,73.6 L14.3,62.3 L23.4,46.3 L27.3,41.2 L31.6,39.6 L38.5,32.7 Z " +
    "M29.8,51.6 L31.5,51.9 L23.4,66.0 L18.2,81.7 L15.4,84.7 L14.1,95.7 L11.6,98.7 L11.5,93.1 L13.1,81.9 L18.0,66.0 L19.7,62.9 L23.3,60.7 L27.6,53.2 Z " +
    "M180.2,61.8 L183.6,63.9 L187.4,73.9 L190.6,89.4 L191.0,98.7 L188.6,95.7 L186.9,81.9 Z " +
    "M9.0,101.3 L11.4,103.8 L13.1,118.1 L19.8,138.2 L16.4,136.1 L12.6,125.6 L9.9,113.8 Z " +
    "M188.1,101.3 L188.5,107.5 L187.4,115.4 L182.0,134.0 L180.3,137.1 L176.4,139.6 L172.1,147.1 L168.4,148.8 L177.2,132.9 L181.8,118.3 L184.6,115.3 L185.9,104.3 Z " +
    "M7.4,119.4 L8.6,119.4 L9.2,120.4 L10.4,126.1 L14.8,137.7 L15.9,138.8 L23.9,141.5 L29.2,150.0 L34.6,156.4 L43.4,156.5 L53.6,155.0 L64.4,162.2 L76.2,167.6 L89.4,170.9 L103.0,171.6 L112.6,180.7 L107.6,182.3 L105.6,185.2 L117.0,184.3 L122.4,187.4 L135.9,182.8 L139.9,171.9 L154.2,162.1 L153.8,169.3 L151.6,180.9 L146.8,184.1 L134.0,190.0 L123.4,193.3 L112.2,195.4 L106.9,196.0 L88.3,195.4 L81.4,194.4 L67.6,190.5 L63.0,181.3 L47.2,172.0 L41.3,173.0 L34.6,172.9 L25.7,164.1 L18.6,154.8 L10.0,139.3 L4.1,120.8 L4.7,119.9 Z " +
    "M189.2,126.3 L189.6,127.2 L186.2,136.6 L181.4,146.2 L173.2,158.3 L168.1,160.7 L160.6,168.1 L158.1,169.3 L155.7,169.2 L169.5,155.1 L179.1,140.2 L183.0,137.7 L186.6,128.4 Z " +
    "M62.5,173.3 L58.6,175.0 L73.4,181.6 L77.4,179.8 L77.0,179.0 Z " +
    "M85.1,181.1 L82.1,183.6 L90.4,185.3 L98.4,185.9 L99.6,185.5 L101.5,182.7 Z";

  // Y2K Cyberpunk Sweeping Blade "AL" Monogram centered inside the segmented Cyberpunk ring
  const AL_PATH =
    "M 36.0,134.0 L 39.7,129.5 L 43.3,124.6 L 46.9,119.4 L 50.5,114.0 L 54.2,108.5 L 57.9,102.8 L 61.7,97.1 L 65.6,91.4 L 69.5,85.8 L 73.6,80.2 L 77.7,74.9 L 82.1,69.9 L 86.6,65.1 L 91.2,60.7 L 96.1,56.7 L 101.2,53.3 L 106.5,50.3 L 112.0,48.0 L 115.0,52.0 L 113.3,57.6 L 111.8,63.4 L 110.3,69.1 L 108.9,75.0 L 107.7,80.8 L 106.5,86.7 L 105.5,92.5 L 104.6,98.3 L 103.8,103.9 L 103.2,109.5 L 102.7,114.9 L 102.3,120.1 L 102.1,125.2 L 102.0,130.0 L 81.0,136.0 L 85.0,127.0 L 87.0,109.0 L 83.7,108.7 L 80.4,108.6 L 77.2,108.7 L 74.1,108.9 L 71.1,109.2 L 68.0,109.7 L 65.0,110.3 L 62.0,111.0 L 59.8,114.6 L 57.9,118.0 L 56.2,121.1 L 54.8,124.0 L 53.6,126.7 L 52.7,129.3 L 52.2,131.7 L 52.0,134.0 L 36.0,134.0 Z " +
    "M 96.0,65.0 L 93.1,67.5 L 90.3,70.1 L 87.6,72.7 L 85.0,75.3 L 82.6,77.9 L 80.3,80.6 L 78.1,83.3 L 76.0,86.0 L 74.1,88.8 L 72.3,91.5 L 70.6,94.3 L 69.0,97.0 L 71.6,96.7 L 74.2,96.4 L 76.8,96.3 L 79.4,96.3 L 81.9,96.3 L 84.3,96.4 L 86.7,96.7 L 89.0,97.0 L 89.6,93.4 L 90.2,89.9 L 90.8,86.5 L 91.5,83.1 L 92.1,79.9 L 92.8,76.7 L 93.5,73.6 L 94.3,70.6 L 95.1,67.8 L 96.0,65.0 Z " +
    "M 121.0,56.0 L 141.0,47.0 L 138.0,56.0 L 136.5,61.1 L 135.1,66.2 L 133.8,71.1 L 132.5,76.0 L 131.4,80.9 L 130.3,85.6 L 129.3,90.3 L 128.3,94.8 L 127.5,99.3 L 126.8,103.6 L 126.2,107.9 L 125.7,112.0 L 125.3,116.1 L 125.0,120.0 L 129.5,120.2 L 133.9,120.3 L 138.1,120.3 L 142.3,120.0 L 146.4,119.5 L 150.3,118.8 L 154.0,117.8 L 157.5,116.5 L 160.9,114.9 L 164.0,113.0 L 153.0,137.0 L 147.0,133.0 L 142.5,132.8 L 138.1,132.6 L 133.8,132.6 L 129.5,132.8 L 125.4,133.0 L 121.3,133.4 L 117.3,133.8 L 113.4,134.4 L 109.7,135.2 L 106.0,136.0 L 110.0,127.0 L 110.7,121.7 L 111.3,116.3 L 112.1,111.1 L 112.8,105.8 L 113.6,100.6 L 114.3,95.5 L 115.1,90.4 L 115.9,85.3 L 116.8,80.3 L 117.6,75.3 L 118.4,70.4 L 119.3,65.5 L 120.1,60.7 L 121.0,56.0 Z";

  const SLICE_COUNT = 22;
  let html = `<div class="logo-turntable__aura" aria-hidden="true"></div>`;

  for (let i = 0; i < SLICE_COUNT; i++) {
    const t = i / (SLICE_COUNT - 1);
    const z = ((t - 0.5) * depthPx).toFixed(2);
    const isCap = i === 0 || i === SLICE_COUNT - 1;
    const isCoreBand = Math.abs(t - 0.5) < 0.18;

    if (isCap) {
      const gid = `${prefix}-grad-${i}`;
      const rimId = `${prefix}-rim-${i}`;
      html += `
        <div class="logo-slice" style="transform: translateZ(${z}px)">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="${gid}" x1="12%" y1="88%" x2="88%" y2="12%">
                <stop offset="0%" stop-color="#00E5FF" stop-opacity="0.34" />
                <stop offset="28%" stop-color="#DF6BFF" stop-opacity="0.24" />
                <stop offset="52%" stop-color="#120E1E" stop-opacity="0.16" />
                <stop offset="78%" stop-color="#DF6BFF" stop-opacity="0.28" />
                <stop offset="100%" stop-color="#F4F7FA" stop-opacity="0.38" />
              </linearGradient>
              <linearGradient id="${rimId}" x1="8%" y1="92%" x2="92%" y2="8%">
                <stop offset="0%" stop-color="#00E5FF" />
                <stop offset="32%" stop-color="#F4F7FA" />
                <stop offset="68%" stop-color="#DF6BFF" />
                <stop offset="100%" stop-color="#00E5FF" />
              </linearGradient>
            </defs>
            <path d="${RING_PATH}" fill="url(#${gid})" stroke="url(#${rimId})" stroke-width="2.1" stroke-linejoin="round" fill-rule="evenodd" />
            <path d="${AL_PATH}" fill="url(#${gid})" stroke="url(#${rimId})" stroke-width="2.2" stroke-linejoin="round" fill-rule="evenodd" />
          </svg>
        </div>`;
    } else {
      const edgeFill = isCoreBand ? "rgba(18, 14, 30, 0.03)" : "rgba(5, 7, 11, 0.03)";
      const edgeStroke = isCoreBand ? "rgba(0, 229, 255, 0.54)" : "rgba(223, 107, 255, 0.58)";
      html += `
        <div class="logo-slice" style="transform: translateZ(${z}px)">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path d="${RING_PATH}" fill="${edgeFill}" stroke="${edgeStroke}" stroke-width="1.55" stroke-linejoin="round" fill-rule="evenodd" />
            <path d="${AL_PATH}" fill="${edgeFill}" stroke="${edgeStroke}" stroke-width="1.55" stroke-linejoin="round" fill-rule="evenodd" />
          </svg>
        </div>`;
    }
  }
  return html;
}

/* ---------------------------------------------------------------------
   2. ALVISUELS 4-PHASE BOOT-UP INTRO + HERO 3D AL LOGO ENGINE
   --------------------------------------------------------------------- */
function initHero() {
  const heroBg = document.querySelector(".hero__bg");
  const turntable = document.getElementById("logo-turntable");
  const logoStage = document.querySelector(".logo-stage");
  const hero = document.querySelector(".hero");
  const bootLoader = document.getElementById("boot-loader");
  const bootCanvas = document.getElementById("boot-matrix-canvas");
  const bootHud = document.getElementById("boot-hud");
  const bootPct = document.getElementById("boot-pct");
  const bootBarFill = document.getElementById("boot-bar-fill");
  const bootLog = document.getElementById("boot-log");
  const bootHex = document.getElementById("boot-hex");
  const bootStatusTag = document.getElementById("boot-status-tag");

  if (!turntable || !hero) return;

  // Build the exact 22-slice 3D crystal-glass AL ring logo
  turntable.innerHTML = buildAlLogoSlices("hero-cap", 34);

  // Set initial hidden states for Phase 3 (Logo Reveal) & Phase 4 (Pill Nav UI Fade-In)
  gsap.set(".logo-stage", { opacity: 0, scale: 0.68, filter: "blur(18px)" });
  gsap.set([".pill-nav", ".brand", ".hero__cue"], { opacity: 0, y: -14 });

  // -------------------------------------------------------------------
  // PHASE 1 & 2 ENGINE: Cyberpunk Y2K Chromatic Data Stream + BIOS HUD
  // -------------------------------------------------------------------
  let matrixFrozen = false;
  let matrixGlitching = false;
  let matrixStopped = false;

  const disposeBootLoader = () => {
    matrixStopped = true;
    if (bootCanvas) {
      bootCanvas.width = 0;
      bootCanvas.height = 0;
    }
    if (bootLoader) {
      bootLoader.remove();
    }
  };

  if (bootLoader && bootCanvas && !reduceMotion) {
    const ctx = bootCanvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const cw = (bootCanvas.width = Math.round(window.innerWidth * dpr));
    const ch = (bootCanvas.height = Math.round(window.innerHeight * dpr));
    const fontSize = Math.round(14 * dpr);
    const cols = Math.ceil(cw / fontSize);
    const drops = Array.from({ length: cols }, () => Math.random() * -22);
    const colPalette = Array.from({ length: cols }, (_, i) =>
      i % 7 === 0 ? "#DF6BFF" : i % 11 === 0 ? "#6EFF4A" : "#00E5FF"
    );
    const glyphs = "ALVISUELS01<>[]{}/*+#$¥¤§≡∆Ω9876543210";

    const bootLines = [
      { cmd: "INIT ALVISUELS_CORE // NEURAL_SYNTH_V4.2", tag: "[OK]" },
      { cmd: "MOUNT 22-SLICE_CRYSTAL_EMBLEM_SHADER", tag: "[OK]" },
      { cmd: "CALIBRATE Y2K_CHROMATIC_HUD_PIPELINE", tag: "[OK]" },
      { cmd: "SYNC CH_01–05 REEL_DECODER [16:9 // 9:16]", tag: "[OK]" },
      { cmd: "DECRYPTING AL_HOLOGRAPHIC_STAGE", tag: "[READY]" },
    ];

    let renderedLineCount = 0;

    function renderMatrix() {
      if (matrixStopped) return;

      if (!matrixFrozen) {
        // Translucent obsidian trail for cyberpunk cyan / orchid / signal data streams
        ctx.fillStyle = "rgba(5, 7, 11, 0.22)";
        ctx.fillRect(0, 0, cw, ch);
        ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;

        for (let i = 0; i < drops.length; i++) {
          const char = glyphs[Math.floor(Math.random() * glyphs.length)];
          const x = i * fontSize;
          const y = drops[i] * fontSize;

          ctx.fillStyle = Math.random() > 0.84 ? "#F4F7FA" : colPalette[i];
          ctx.fillText(char, x, y);

          if (y > ch && Math.random() > 0.94) {
            drops[i] = 0;
          }
          drops[i] += 1.35 + (i % 3) * 0.42;
        }
      } else if (matrixGlitching) {
        // Phase 2: Horizontal slice fragmentation on the frozen canvas
        for (let s = 0; s < 6; s++) {
          const sy = Math.random() * ch;
          const sh = (8 + Math.random() * 28) * dpr;
          const dx = (Math.random() - 0.5) * 46 * dpr;
          ctx.drawImage(bootCanvas, 0, sy, cw, sh, dx, sy, cw, sh);
        }
      }

      requestAnimationFrame(renderMatrix);
    }
    requestAnimationFrame(renderMatrix);

    // Master 4-Phase GSAP Intro Timeline
    const bootState = { progress: 0 };
    const introTl = gsap.timeline({
      defaults: { ease: "power3.out" },
    });

    // --- PHASE 1: Cyberpunk Y2K BIOS Boot-up (0.0s -> 1.5s) ---
    introTl.to(bootState, {
      progress: 100,
      duration: BOOT_TIMING.PHASE1_BOOT_DURATION,
      ease: "none",
      onUpdate: () => {
        const p = Math.round(bootState.progress);
        if (bootPct) bootPct.textContent = String(p).padStart(3, "0") + "%";
        if (bootBarFill) bootBarFill.style.transform = `scaleX(${p / 100})`;
        if (bootHex) {
          const addr = (0x9f4a00 + p * 0x104).toString(16).toUpperCase();
          bootHex.textContent = `0x${addr.slice(0, 4)}_${addr.slice(4, 6)}`;
        }
        if (bootStatusTag && p >= 96) {
          bootStatusTag.textContent = "UPLINK_READY";
        }
        if (bootLog) {
          const lineCount = Math.min(
            bootLines.length,
            Math.floor((p / 100) * bootLines.length) + 1
          );
          if (lineCount !== renderedLineCount) {
            renderedLineCount = lineCount;
            bootLog.innerHTML = bootLines
              .slice(0, lineCount)
              .map(
                (l) =>
                  `<div class="boot-log-line"><span class="boot-log-line__cmd"><em>&gt;</em>${l.cmd}</span><span class="boot-log-line__ok">${l.tag}</span></div>`
              )
              .join("");
          }
        }
      },
    });

    // --- PHASE 2: The Freeze, Glitch/Fragment & Dissolve ---
    introTl
      .call(() => {
        matrixFrozen = true;
        bootLoader.classList.add("is-glitching");
      })
      .to(
        bootHud,
        {
          skewX: 14,
          scaleX: 1.06,
          scaleY: 0.92,
          duration: BOOT_TIMING.PHASE2_FREEZE_HOLD,
          ease: "steps(3)",
          onStart: () => {
            matrixGlitching = true;
          },
        }
      )
      .to(
        bootHud,
        {
          scale: 1.25,
          opacity: 0,
          duration: BOOT_TIMING.PHASE2_DISSOLVE * 0.85,
          ease: "expo.in",
        },
        "dissolve"
      )
      .to(
        bootLoader,
        {
          opacity: 0,
          scale: 1.04,
          duration: BOOT_TIMING.PHASE2_DISSOLVE,
          ease: "power2.inOut",
          onComplete: disposeBootLoader,
        },
        "dissolve+=0.05"
      );

    // --- PHASE 3: The Reveal (Massive central glowing 3D "AL" logo) ---
    introTl.to(
      ".logo-stage",
      {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: BOOT_TIMING.PHASE3_LOGO_REVEAL,
        ease: "expo.out",
        onComplete: () => {
          if (logoStage) {
            gsap.set(logoStage, { clearProps: "filter" });
            logoStage.classList.add("is-pulsing");
          }
        },
      },
      "dissolve+=0.08"
    );

    // --- PHASE 4: UI Fade In (Top-right "WORK - CONTACT" pill-nav smoothly fades in) ---
    introTl.to(
      [".pill-nav", ".brand", ".hero__cue"],
      {
        opacity: 1,
        y: 0,
        duration: BOOT_TIMING.PHASE4_UI_FADE_IN,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "y",
      },
      `>-${BOOT_TIMING.PHASE3_LOGO_REVEAL * 0.55}`
    );
  } else {
    disposeBootLoader();
    gsap.set([".logo-stage", ".pill-nav", ".brand", ".hero__cue"], {
      opacity: 1,
      scale: 1,
      y: 0,
      clearProps: "filter",
    });
    if (logoStage) logoStage.classList.add("is-pulsing");
  }

  // Compute exact local (x, y) on .logo-wrap that locks the ghosted 3D AL emblem
  // concentric inside .about__holo-reticle once Hero's exit transform (scale: 0.92, y: -40) settles
  const getReticleLock = () => {
    const aboutEl = document.querySelector(".about");
    const reticleEl = document.querySelector(".about__holo-reticle");
    if (!aboutEl) {
      return { x: window.innerWidth * 0.088, y: window.innerHeight * 1.05 };
    }
    const exitScale = reduceMotion ? 1 : 0.92;
    const exitY = reduceMotion ? 0 : -40;
    const heroCX = hero.offsetLeft + hero.offsetWidth * 0.5;
    const heroCY = hero.offsetTop + hero.offsetHeight * 0.5 + exitY;
    const retCX = aboutEl.offsetLeft + (reticleEl ? reticleEl.offsetLeft : aboutEl.offsetWidth * 0.585);
    const retCY = aboutEl.offsetTop + (reticleEl ? reticleEl.offsetTop : aboutEl.offsetHeight * 0.5);
    return {
      x: (retCX - heroCX) / exitScale,
      y: (retCY - heroCY) / exitScale,
    };
  };

  // Travel from Hero center into the exact center of .about__holo-reticle as 01 / ABOUT enters,
  // then clamp/hold that exact position while Manifesto is in view (no upward drift or top clipping)
  gsap.to(".logo-wrap", {
    x: () => getReticleLock().x,
    y: () => getReticleLock().y,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      endTrigger: ".about",
      end: "top top",
      scrub: 1,
      invalidateOnRefresh: true,
    },
  });

  // Scale down into Manifesto framing and hide cleanly once covered underneath .work
  const followTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      endTrigger: ".work",
      end: "top 6%",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  followTl
    .to(
      ".logo-exit",
      {
        scale: 0.78,
        opacity: 0.7,
        ease: "none",
        duration: 0.45,
      },
      0
    )
    // Once fully covered underneath the .work transition gate, hide cleanly
    .to(".logo-exit", { scale: 0.74, opacity: 0, ease: "power1.in", duration: 0.08 }, 0.92);


  // 1) Rapidly fade out "3D ANIMATION // MOTION STUDIO" subtitle & bottom "SCROLL" cue
  //    during the first 15% of scrolling out of Hero so they never collide with the spinning AL emblem
  const heroMicroEls = gsap.utils.toArray(".hero__subtitle, .hero__cue");
  if (heroMicroEls.length && !reduceMotion) {
    gsap.fromTo(
      heroMicroEls,
      { opacity: 1, y: 0 },
      {
        opacity: 0,
        y: -15,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "15% top",
          scrub: true,
        },
      }
    );
  }

  // 2) Auto-collapse & fade downward (opacity: 0, y: 40, pointer-events: none) the bottom-right
  //    holographic phone widget as the user scrolls past 25% of Hero so it never slides behind .pill-nav
  const directorCallEl = document.getElementById("director-call");
  if (directorCallEl && !reduceMotion) {
    gsap.fromTo(
      directorCallEl,
      { opacity: 1, y: 0 },
      {
        opacity: 0,
        y: 40,
        ease: "power1.inOut",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".hero",
          start: "6% top",
          end: "25% top",
          scrub: 0.35,
          onUpdate: (self) => {
            const hideHits = self.progress > 0.2;
            directorCallEl.classList.toggle("is-scroll-hidden", hideHits);
            if (self.progress >= 0.65 && directorCallEl.dataset.state === "active") {
              if (typeof window.__collapseDirectorCall === "function") {
                window.__collapseDirectorCall();
              }
            }
          },
          onLeave: () => {
            directorCallEl.classList.add("is-scroll-hidden");
            if (directorCallEl.dataset.state === "active" && typeof window.__collapseDirectorCall === "function") {
              window.__collapseDirectorCall();
            }
          },
          onEnterBack: () => {
            directorCallEl.classList.remove("is-scroll-hidden");
          },
        },
      }
    );
  }

  // 3) Smooth depth-tunnel warp on Hero shader background as user flies out of Hero into Crafting
  if (heroBg && !reduceMotion) {
    gsap.fromTo(
      heroBg,
      { scale: 1, opacity: 1 },
      {
        scale: 1.07,
        opacity: 0.12,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  }

  // Scroll-driven 3D spin across Hero → About (sleeps automatically once covered by .work)
  let scrollProgress = 0;
  let scrollVelocityBoost = 0;
  let heroLogoVisible = true;
  ScrollTrigger.create({
    trigger: ".hero",
    start: "top top",
    endTrigger: ".work",
    end: "top 4%",
    onToggle: (self) => {
      heroLogoVisible = self.isActive || self.progress === 0;
    },
    onUpdate: (self) => {
      scrollProgress = self.progress;
      const v = self.getVelocity();
      scrollVelocityBoost = gsap.utils.clamp(-1.8, 1.8, v / 900);
    },
  });

  // Pointer interactive tilt (passive listener, skipped when Hero/About offscreen)
  let pointerNX = 0, pointerNY = 0;
  window.addEventListener(
    "pointermove",
    (e) => {
      if (!heroLogoVisible) return;
      pointerNX = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      pointerNY = e.clientY / Math.max(1, window.innerHeight) - 0.5;
    },
    { passive: true }
  );

  let curRY = -12;
  let curRX = 5;
  let curRZ = -1;

  gsap.ticker.add((time) => {
    if (!heroLogoVisible || document.hidden) return;

    scrollVelocityBoost *= 0.92;

    const idleRY = Math.sin(time * 0.85) * 8;
    const idleRX = Math.cos(time * 0.65) * 4;

    const targetRY = -10 + scrollProgress * 720 + scrollVelocityBoost * 28 + pointerNX * 38 + idleRY;
    const targetRX = 5 - pointerNY * 24 + idleRX;
    const targetRZ = -1 + pointerNX * 5;

    curRY += (targetRY - curRY) * 0.09;
    curRX += (targetRX - curRX) * 0.09;
    curRZ += (targetRZ - curRZ) * 0.09;

    turntable.style.transform = `rotateX(${curRX.toFixed(2)}deg) rotateY(${curRY.toFixed(2)}deg) rotateZ(${curRZ.toFixed(2)}deg)`;
  });
}

/* ---------------------------------------------------------------------
   2B. ABOUT — CLEAN Y2K LASER-SCAN BRIDGE & STAGGERED BOOT REVEAL
   --------------------------------------------------------------------- */
function initAbout() {
  const section = document.querySelector(".about");
  if (!section) return;

  const bgImg = section.querySelector(".about__bg-img");
  const bridgeGlow = document.getElementById("y2k-bridge-glow");
  const lineL = document.getElementById("y2k-line-l");
  const lineR = document.getElementById("y2k-line-r");
  const bridgeStar = document.getElementById("y2k-bridge-star");
  const bridgeHud = document.getElementById("y2k-bridge-hud");
  const syncPct = document.getElementById("y2k-sync-pct");

  const eyebrow = section.querySelector(".about__eyebrow");
  const cleanLines = gsap.utils.toArray(".about__headline--clean .about__line", section);
  const lineInners = gsap.utils.toArray(".about__line-inner", section);
  const consoleCard = section.querySelector(".about__copy");
  const pills = gsap.utils.toArray(".about__intro", section);
  const cleanBlocks = gsap.utils.toArray(".about__copy--clean .about__block", section);

  // 1) Scrubbed Y2K Laser-Scan Horizon Bridge (Hero 00 -> Crafting 01)
  if (!reduceMotion && lineL && lineR) {
    const bridgeTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 96%",
        end: "top 12%",
        scrub: 0.45,
        onUpdate: (self) => {
          if (syncPct) {
            const pct = Math.min(100, Math.round(self.progress * 118));
            syncPct.textContent = String(pct).padStart(3, "0") + "%";
          }
        },
      },
    });

    // Draw dual laser filaments outward from center star & bloom softly across the seam
    bridgeTl
      .fromTo(
        [lineL, lineR],
        { scaleX: 0.03, opacity: 0.2 },
        { scaleX: 1, opacity: 1, duration: 0.65, ease: "power2.out" },
        0
      )
      .fromTo(
        bridgeStar,
        { scale: 0.5, rotation: -90, opacity: 0 },
        { scale: 1, rotation: 90, opacity: 1, duration: 0.65, ease: "power2.out" },
        0
      )
      .fromTo(
        bridgeGlow,
        { opacity: 0, scaleX: 0.4 },
        { opacity: 1, scaleX: 1, duration: 0.5, ease: "sine.out" },
        0.05
      )
      .fromTo(
        bridgeHud,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
        0.18
      )
      // Once the bridge reaches the top header zone, settle softly so it never competes with .pill-nav
      .to(
        [bridgeGlow, bridgeHud, lineL, lineR, bridgeStar],
        { opacity: 0.22, duration: 0.3, ease: "power1.inOut" },
        0.72
      );
  }

  // 2) Smooth depth reveal & parallax on Manifesto cyberpunk background image
  if (bgImg && !reduceMotion) {
    gsap.fromTo(
      bgImg,
      { yPercent: -6, scale: 1.06, opacity: 0.2 },
      {
        yPercent: 5,
        scale: 1,
        opacity: 0.88,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top 95%", end: "bottom top", scrub: true },
      }
    );
  }

  // Subtle horizontal scrub drift on headline lines
  cleanLines.forEach((line, i) => {
    gsap.fromTo(
      line,
      { xPercent: (i - 1) * -3.2 },
      {
        xPercent: (i - 1) * 3.2,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
      }
    );
  });

  if (reduceMotion) return;

  // 3) Crisp staggered upward reveal (0.08s stagger) right behind the sweeping laser-scan line
  const staggerSequence = [eyebrow, ...lineInners, consoleCard, ...pills].filter(Boolean);

  const aboutTl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 78%",
      toggleActions: "play none none reverse",
    },
  });

  if (staggerSequence.length) {
    aboutTl.from(
      staggerSequence,
      {
        y: 32,
        opacity: 0,
        stagger: 0.08,
        duration: 0.76,
        ease: "power3.out",
      },
      0
    );
  }

  if (cleanBlocks.length) {
    aboutTl.from(
      cleanBlocks,
      {
        y: 18,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
      },
      0.22
    );
  }
}

/* ---------------------------------------------------------------------
   2C. SCRUBBED CINEMATIC DEPTH TRANSITIONS (No New Pins)
       CRITICAL: Never apply transform, scale, or filter to .work itself.
       Only animate inner content wrappers of Hero, Manifesto, Contact, THE LAB.
   --------------------------------------------------------------------- */
function initSectionDepthTransitions() {
  if (reduceMotion) return;

  // Exit Dissolve: bottom 75% -> bottom top, scrub: 1 (scale 0.92, y -40, opacity 0.15)
  const exitTargets = [
    { trigger: "#hero", inner: "#hero-inner" },
    { trigger: "#about", inner: "#about-inner" },
  ];

  exitTargets.forEach(({ trigger, inner }) => {
    const triggerEl = document.querySelector(trigger);
    const innerEl = document.querySelector(inner);
    if (!triggerEl || !innerEl) return;

    gsap.fromTo(
      innerEl,
      { scale: 1, y: 0, opacity: 1 },
      {
        scale: 0.92,
        y: -40,
        opacity: 0.15,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: triggerEl,
          start: "bottom 75%",
          end: "bottom top",
          scrub: 1,
        },
      }
    );
  });

  // Note: 01 / ABOUT -> 02 / WORK scroll-entry choreography is handled cleanly once
  // via IntersectionObserver (threshold: 0.15) inside initWork() so #work-stage never flattens preserve-3d.
}

/* ---------------------------------------------------------------------
   3. WORK — Curved 3×3 Cyberpunk CRT Broadcast Wall + Director's Showcase
      Single-viewport (no scroll-pinning), 5 interactive Project Channels
      (CH // 01 – CH // 05) + 4 Aux Studio Monitors + Full-Screen Modal.
   --------------------------------------------------------------------- */
function initWork() {
  const section = document.querySelector(".work");
  if (!section) return;

  // Collect & sort the 5 Cyber-Y2K PVM Monitors by channel index (CH // 01 -> CH // 05)
  const rawProjectTvs = Array.from(section.querySelectorAll(".crt-tv--project"));
  const projectTvs = rawProjectTvs.sort(
    (a, b) => parseInt(a.dataset.ch || "0", 10) - parseInt(b.dataset.ch || "0", 10)
  );

  // Viewport-aware video playback: only decode/play the 5 1080p card videos while #work is near view and modal is closed
  const resolvedVideoMap = new Map();
  const cardVideos = [];
  let workNearView = false;
  let modalOpen = false;

  const syncWorkCardVideos = () => {
    const shouldPlay = workNearView && !modalOpen && !document.hidden;
    for (let i = 0; i < cardVideos.length; i++) {
      const entry = cardVideos[i];
      if (!entry.vid || entry.failed) continue;
      if (shouldPlay) {
        if (entry.vid.paused) {
          if (entry.vid.ended) entry.vid.currentTime = 0;
          entry.vid.play().catch(() => {});
        }
      } else if (!entry.vid.paused) {
        entry.vid.pause();
      }
    }
  };

  projectTvs.forEach((tv) => {
    const vid = tv.querySelector(".crt-tv__video");
    if (!vid) return;

    vid.muted = true;
    vid.loop = true;
    vid.playsInline = true;

    let stage = 0;
    const initialSrc = vid.getAttribute("src") || "";
    const fallbackVid = vid.dataset.fallbackVideo || tv.dataset.fallbackVideo || "";
    const previewStart = parseFloat(vid.dataset.previewStart || "0");
    let previewSeeked = false;
    const entry = { tv, vid, failed: false };
    cardVideos.push(entry);

    const markReady = () => {
      vid.classList.remove("is-fallback");
      resolvedVideoMap.set(tv, vid.currentSrc || vid.getAttribute("src") || "");
      if (!previewSeeked && Number.isFinite(previewStart) && previewStart > 0) {
        previewSeeked = true;
        try {
          if (!Number.isFinite(vid.duration) || previewStart < vid.duration) {
            vid.currentTime = previewStart;
          }
        } catch (_) {}
      }
      if (workNearView && !modalOpen && !document.hidden) {
        vid.play().catch(() => {});
      } else if (!vid.paused) {
        vid.pause();
      }
    };

    if (vid.readyState >= 2) {
      markReady();
    } else {
      vid.addEventListener("loadeddata", markReady, { once: true });
    }

    vid.addEventListener("error", () => {
      if (stage === 0 && initialSrc.startsWith("/")) {
        stage = 1;
        vid.src = initialSrc.slice(1);
        return;
      }
      if (stage <= 1 && fallbackVid) {
        stage = 2;
        vid.src = fallbackVid;
        return;
      }
      stage = 3;
      entry.failed = true;
      vid.classList.add("is-fallback");
      resolvedVideoMap.set(tv, "");
    });
  });

  if (typeof IntersectionObserver !== "undefined") {
    const workVideoObserver = new IntersectionObserver(
      (entries) => {
        workNearView = entries.some((e) => e.isIntersecting);
        syncWorkCardVideos();
      },
      { rootMargin: "260px 0px" }
    );
    workVideoObserver.observe(section);
  } else {
    workNearView = true;
    syncWorkCardVideos();
  }
  document.addEventListener("visibilitychange", syncWorkCardVideos);

  // 3) Re-Triggering Scroll-Entry Observer (.work-active at threshold: 0.25)
  //    + Interactive 3D Card Tilt & Ambient 3D Float
  let workInView = false;
  const seamLabel = document.getElementById("work-seam-label");
  let decodeRaf = 0;

  const runSeamDecode = (el, durationMs = 260) => {
    if (!el) return;
    if (decodeRaf) cancelAnimationFrame(decodeRaf);
    const finalStr = el.dataset.decode || "02 // SELECTED PROJECTS";
    const glyphs = "0123456789ABCDEF/_>:";
    const startTs = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTs) / durationMs);
      if (progress >= 1) {
        el.textContent = finalStr;
        decodeRaf = 0;
        return;
      }
      const resolvedCount = Math.floor(progress * finalStr.length);
      let out = "";
      for (let i = 0; i < finalStr.length; i++) {
        const ch = finalStr[i];
        if (ch === " " || i < resolvedCount) {
          out += ch;
        } else {
          out += glyphs[(i * 7 + Math.floor((now - startTs) * 0.08)) % glyphs.length];
        }
      }
      el.textContent = out;
      decodeRaf = requestAnimationFrame(step);
    };

    decodeRaf = requestAnimationFrame(step);
  };

  if (typeof IntersectionObserver === "undefined") {
    section.classList.add("work-active");
  } else {
    const workObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.classList.add("work-active");
            runSeamDecode(seamLabel, 260);
          } else {
            section.classList.remove("work-active");
          }
        });
      },
      { threshold: 0.25 }
    );
    workObserver.observe(section);
  }

  ScrollTrigger.create({
    trigger: section,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => {
      workInView = self.isActive;
    },
  });

  // 02 / WORK Z-Depth Pull-Back: pure GPU transform + opacity (no per-frame blur across 5 live video cards)
  const workStage = document.getElementById("work-stage");
  if (workStage && !reduceMotion) {
    let lastExitP = -1;
    let exitRaf = 0;
    const syncWorkExitDepth = () => {
      exitRaf = 0;
      const rect = section.getBoundingClientRect();
      const total = Math.max(1, rect.height * 0.65);
      const rawP = rect.top < 0 ? -rect.top / total : 0;
      const p = Math.max(0, Math.min(1, rawP));
      if (Math.abs(p - lastExitP) < 0.003) return;
      lastExitP = p;

      if (p <= 0.001) {
        workStage.style.transform = "";
        workStage.style.opacity = "";
      } else {
        const sc = 1 - 0.12 * p;
        const op = 1 - 0.8 * p;
        const ty = -28 * p;
        workStage.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
        workStage.style.opacity = op.toFixed(3);
      }
    };
    const scheduleWorkExitDepth = () => {
      if (!exitRaf) exitRaf = requestAnimationFrame(syncWorkExitDepth);
    };

    if (window.__lenis) {
      window.__lenis.on("scroll", scheduleWorkExitDepth);
    } else {
      window.addEventListener("scroll", scheduleWorkExitDepth, { passive: true });
    }
    window.addEventListener("resize", scheduleWorkExitDepth, { passive: true });
    syncWorkExitDepth();
  }

  const desktop3dMedia = window.matchMedia("(min-width: 961px)");
  if (rawProjectTvs.length) {
    const cardStates = rawProjectTvs
      .map((slot, idx) => {
        const panel = slot.querySelector(".holo-panel");
        if (!panel) return null;
        if (desktop3dMedia.matches) panel.classList.add("is-3d-live");

        // Slight inward straightening bias when hovering angled wing cards
        let straightenBias = 0;
        if (slot.classList.contains("holo-slot--far-l")) straightenBias = -9;
        else if (slot.classList.contains("holo-slot--mid-l")) straightenBias = -6;
        else if (slot.classList.contains("holo-slot--mid-r")) straightenBias = 6;
        else if (slot.classList.contains("holo-slot--far-r")) straightenBias = 9;

        const st = {
          slot,
          panel,
          phase: idx * 1.15,
          straightenBias,
          hovered: false,
          targetNX: 0,
          targetNY: 0,
          curNX: 0,
          curNY: 0,
          targetRX: 0,
          targetRY: 0,
          curRX: 0,
          curRY: 0,
          targetZ: 0,
          curZ: 0,
          targetScale: 1,
          curScale: 1,
          targetGlareO: 0,
          curGlareO: 0,
          glareX: 50,
          glareY: 50,
        };

        const isFlagship = slot.classList.contains("holo-slot--flagship");
        const hoverZ = isFlagship ? 28 : 24;
        const hoverScale = isFlagship ? 1.015 : 1.045;
        const focusScale = isFlagship ? 1.015 : 1.04;
        const yawRange = isFlagship ? 14 : 22;

        slot.addEventListener("pointerenter", () => {
          if (!desktop3dMedia.matches) return;
          st.hovered = true;
          st.targetZ = hoverZ;
          st.targetScale = hoverScale;
          st.targetGlareO = 1;
        });

        slot.addEventListener("pointermove", (e) => {
          if (!desktop3dMedia.matches) return;
          const r = slot.getBoundingClientRect();
          const nx = gsap.utils.clamp(-0.5, 0.5, (e.clientX - r.left) / Math.max(1, r.width) - 0.5);
          const ny = gsap.utils.clamp(-0.5, 0.5, (e.clientY - r.top) / Math.max(1, r.height) - 0.5);
          st.hovered = true;
          st.targetNX = nx;
          st.targetNY = ny;
          st.targetRY = st.straightenBias + nx * yawRange;
          st.targetRX = -ny * 18;
          st.targetZ = hoverZ;
          st.targetScale = hoverScale;
          st.targetGlareO = 1;
          st.glareX = (nx + 0.5) * 100;
          st.glareY = (ny + 0.5) * 100;
        });

        const resetCard = () => {
          st.hovered = false;
          st.targetNX = 0;
          st.targetNY = 0;
          st.targetRX = 0;
          st.targetRY = 0;
          st.targetZ = 0;
          st.targetScale = 1;
          st.targetGlareO = 0;
        };

        slot.addEventListener("pointerleave", resetCard);
        slot.addEventListener("blur", resetCard);
        slot.addEventListener("focus", () => {
          if (!desktop3dMedia.matches) return;
          st.hovered = true;
          st.targetRY = st.straightenBias;
          st.targetZ = hoverZ;
          st.targetScale = focusScale;
          st.targetGlareO = 0.65;
          st.glareX = 50;
          st.glareY = 35;
        });

        return st;
      })
      .filter(Boolean);

    desktop3dMedia.addEventListener?.("change", (ev) => {
      cardStates.forEach((st) => {
        st.panel.classList.toggle("is-3d-live", ev.matches);
      });
    });

    gsap.ticker.add((time) => {
      if (!workInView || modalOpen || document.hidden || !desktop3dMedia.matches) return;

      for (let i = 0; i < cardStates.length; i++) {
        const st = cardStates[i];
        // Subtle idle 3D breathing float when not hovered so depth layers stay visibly 3D
        const idleRY = st.hovered ? 0 : Math.sin(time * 1.15 + st.phase) * 1.8;
        const idleRX = st.hovered ? 0 : Math.cos(time * 0.9 + st.phase) * 1.3;
        const idleZ = st.hovered ? 0 : Math.sin(time * 1.3 + st.phase) * 3.5;

        const goalRX = st.targetRX + idleRX;
        const goalRY = st.targetRY + idleRY;
        const goalZ = st.targetZ + idleZ;

        st.curRX += (goalRX - st.curRX) * 0.11;
        st.curRY += (goalRY - st.curRY) * 0.11;
        st.curZ += (goalZ - st.curZ) * 0.11;
        st.curScale += (st.targetScale - st.curScale) * 0.11;
        st.curNX += (st.targetNX - st.curNX) * 0.12;
        st.curNY += (st.targetNY - st.curNY) * 0.12;
        st.curGlareO += (st.targetGlareO - st.curGlareO) * 0.1;

        const s = st.panel.style;
        s.setProperty("--tilt-rx", `${st.curRX.toFixed(2)}deg`);
        s.setProperty("--tilt-ry", `${st.curRY.toFixed(2)}deg`);
        s.setProperty("--lift-z", `${st.curZ.toFixed(2)}px`);
        s.setProperty("--lift-scale", st.curScale.toFixed(4));
        s.setProperty("--tilt-nx", st.curNX.toFixed(3));
        s.setProperty("--tilt-ny", st.curNY.toFixed(3));
        s.setProperty("--glare-o", st.curGlareO.toFixed(3));
        s.setProperty("--glare-x", `${st.glareX.toFixed(1)}%`);
        s.setProperty("--glare-y", `${st.glareY.toFixed(1)}%`);
      }
    });
  }

  // 4) Director's Showcase Full-Screen Modal (#project-modal)
  const modal = document.getElementById("project-modal");
  const pmBackdrop = document.getElementById("pm-backdrop");
  const pmShell = document.getElementById("pm-shell");
  const pmTube = document.getElementById("pm-tube");
  const pmClose = document.getElementById("pm-close");
  const pmPrev = document.getElementById("pm-prev");
  const pmNext = document.getElementById("pm-next");
  const pmSoundToggle = document.getElementById("pm-sound-toggle");
  const pmSoundLabel = document.getElementById("pm-sound-label");
  const pmCrtToggle = document.getElementById("pm-crt-toggle");
  const pmCrtLabel = document.getElementById("pm-crt-label");
  const pmCode = document.getElementById("pm-code");
  const pmTitle = document.getElementById("pm-title");
  const pmSubline = document.getElementById("pm-subline");
  const pmStamp = document.getElementById("pm-stamp");
  const pmImg = document.getElementById("pm-img");
  const pmVideo = document.getElementById("pm-video");
  const pmInquire = document.getElementById("pm-inquire");

  // Hover-Reveal Floating Custom Video Controls
  const pmVctrl = document.getElementById("pm-vctrl");
  const pmPlayBtn = document.getElementById("pm-play-btn");
  const pmScrubber = document.getElementById("pm-scrubber");
  const pmTimecode = document.getElementById("pm-timecode");
  const pmFsBtn = document.getElementById("pm-fs-btn");

  // Unified Cinema Stage & Pure Left-Click / Touch "HOLD TO SHOWCASE" Elements
  const pmStageWrap = document.getElementById("pm-stage-wrap");
  const pmPeriph = document.getElementById("pm-periph");
  const pmInspectCue = document.getElementById("pm-inspect-cue");
  const pmReticleDock = document.getElementById("pm-reticle-dock");
  const pmHoldTrigger = document.getElementById("pm-hold-trigger");
  const pmHoldRing = document.getElementById("pm-hold-ring");
  const pmHoldScrim = document.getElementById("pm-hold-scrim");
  const pmHudOverlay = document.getElementById("pm-hud-overlay");
  const pmHudSlot1 = document.getElementById("pm-hud-slot-1");
  const pmHudSlot2 = document.getElementById("pm-hud-slot-2");
  const pmBdCard1 = document.getElementById("pm-bd-card-1");
  const pmBdCard2 = document.getElementById("pm-bd-card-2");
  const pmBdTitle1 = document.getElementById("pm-bd-title-1");
  const pmBdTitle2 = document.getElementById("pm-bd-title-2");
  const pmBdImg1 = document.getElementById("pm-bd-img-1");
  const pmBdImg2 = document.getElementById("pm-bd-img-2");
  const pmHudPath1 = document.getElementById("pm-hud-path-1");
  const pmHudTick1 = document.getElementById("pm-hud-tick-1");
  const pmHudDot1 = document.getElementById("pm-hud-dot-1");
  const pmHudTelem1 = document.getElementById("pm-hud-telem-1");
  const pmHudPath2 = document.getElementById("pm-hud-path-2");
  const pmHudTick2 = document.getElementById("pm-hud-tick-2");
  const pmHudDot2 = document.getElementById("pm-hud-dot-2");
  const pmHudTelem2 = document.getElementById("pm-hud-telem-2");

  const pmStaggerItems = modal ? gsap.utils.toArray(".pm-stagger", modal) : [];
  const HOLD_RING_CIRCUMFERENCE = 245.04;

  // Exact cubic-bezier(0.16, 1, 0.3, 1) GPU spring solver
  function makeCubicBezier(x1, y1, x2, y2) {
    const cx = 3 * x1;
    const bx = 3 * (x2 - x1) - cx;
    const ax = 1 - cx - bx;
    const cy = 3 * y1;
    const by = 3 * (y2 - y1) - cy;
    const ay = 1 - cy - by;
    const sampleX = (t) => ((ax * t + bx) * t + cx) * t;
    const sampleY = (t) => ((ay * t + by) * t + cy) * t;
    const sampleDerivX = (t) => (3 * ax * t + 2 * bx) * t + cx;
    return (x) => {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let t = x;
      for (let i = 0; i < 6; i++) {
        const dx = sampleX(t) - x;
        if (Math.abs(dx) < 1e-5) break;
        const d = sampleDerivX(t);
        if (Math.abs(d) < 1e-6) break;
        t -= dx / d;
      }
      return sampleY(Math.max(0, Math.min(1, t)));
    };
  }
  const showcaseSpringEase = makeCubicBezier(0.16, 1, 0.3, 1);
  const hudGlideEase = makeCubicBezier(0.22, 1, 0.36, 1);

  let modalIndex = 0;
  let isUnmuted = false;
  let crtFxEnabled = true;
  let isScrubbing = false;

  // Shared 2.2s Mouse-Inactivity Auto-Hide State (Scrubber + Bottom Overlays + Scrim)
  const MODAL_UI_IDLE_MS = 2200;
  let modalUiIdleTimer = null;
  let wokeFromTouchIdleTap = false;

  function clearModalUiIdleTimer() {
    if (modalUiIdleTimer !== null) {
      window.clearTimeout(modalUiIdleTimer);
      modalUiIdleTimer = null;
    }
  }

  function isModalVideoActivelyPlaying() {
    return Boolean(
      modalOpen &&
        pmVideo &&
        !pmVideo.hidden &&
        !pmVideo.paused &&
        !pmVideo.ended &&
        pmVideo.getAttribute("src")
    );
  }

  function setModalOverlayIdle(idle) {
    if (!pmStageWrap) return;
    pmStageWrap.classList.toggle("is-ui-idle", Boolean(idle));
  }

  function scheduleModalUiIdle() {
    clearModalUiIdleTimer();
    if (!modalOpen || isHoldingShowcase || isScrubbing || !isModalVideoActivelyPlaying()) {
      setModalOverlayIdle(false);
      return;
    }
    modalUiIdleTimer = window.setTimeout(() => {
      modalUiIdleTimer = null;
      if (!modalOpen || isHoldingShowcase || isScrubbing || !isModalVideoActivelyPlaying()) {
        setModalOverlayIdle(false);
        return;
      }
      setModalOverlayIdle(true);
    }, MODAL_UI_IDLE_MS);
  }

  function wakeModalOverlayUI() {
    setModalOverlayIdle(false);
    scheduleModalUiIdle();
  }

  // Pure Left-Click / Touch Hold-to-Showcase State
  let hasBreakdownAssets = false;
  let isHoldingShowcase = false;
  let activeHoldPointerId = null;
  let hudTl = null;
  let hudTargetPX = 0;
  let hudTargetPY = 0;
  let hudCurPX = 0;
  let hudCurPY = 0;

  function formatTimecode(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const totalSec = Math.floor(sec);
    const mins = Math.floor(totalSec / 60);
    const secs = String(totalSec % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  }

  function syncVideoControlsUI() {
    if (!pmVideo) return;
    const playing = !pmVideo.paused && !pmVideo.ended;
    if (pmPlayBtn) {
      pmPlayBtn.classList.toggle("is-playing", playing);
      pmPlayBtn.setAttribute("aria-label", playing ? "Pause video" : "Play video");
    }
    const dur = Number.isFinite(pmVideo.duration) && pmVideo.duration > 0 ? pmVideo.duration : 0;
    const cur = Number.isFinite(pmVideo.currentTime) ? pmVideo.currentTime : 0;
    const pct = dur > 0 ? Math.max(0, Math.min(100, (cur / dur) * 100)) : 0;
    if (pmScrubber) {
      pmScrubber.style.setProperty("--scrub-pct", `${pct.toFixed(2)}%`);
      pmScrubber.setAttribute("aria-valuenow", String(Math.round(pct)));
    }
    if (pmTimecode) {
      pmTimecode.textContent = `${formatTimecode(cur)} / ${formatTimecode(dur)}`;
    }
  }

  function toggleModalVideoPlayback() {
    if (!pmVideo || pmVideo.hidden || !pmVideo.getAttribute("src")) return;
    if (pmVideo.paused || pmVideo.ended) {
      pmVideo.play().catch(() => {});
    } else {
      pmVideo.pause();
    }
  }

  function seekFromPointer(clientX) {
    if (!pmScrubber || !pmVideo) return;
    const dur = Number.isFinite(pmVideo.duration) && pmVideo.duration > 0 ? pmVideo.duration : 0;
    if (dur <= 0) return;
    const rect = pmScrubber.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    pmVideo.currentTime = ratio * dur;
    syncVideoControlsUI();
  }

  if (pmPlayBtn) {
    pmPlayBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleModalVideoPlayback();
    });
  }

  if (pmVideo) {
    pmVideo.addEventListener("click", () => {
      if (wokeFromTouchIdleTap) {
        wokeFromTouchIdleTap = false;
        return;
      }
      // On channels without Hold-to-Showcase assets, clicking video toggles play/pause
      if (!hasBreakdownAssets) {
        toggleModalVideoPlayback();
      }
    });
    pmVideo.addEventListener("play", () => {
      syncVideoControlsUI();
      scheduleModalUiIdle();
    });
    pmVideo.addEventListener("playing", scheduleModalUiIdle);
    pmVideo.addEventListener("pause", () => {
      syncVideoControlsUI();
      clearModalUiIdleTimer();
      setModalOverlayIdle(false);
    });
    pmVideo.addEventListener("ended", () => {
      syncVideoControlsUI();
      clearModalUiIdleTimer();
      setModalOverlayIdle(false);
    });
    pmVideo.addEventListener("timeupdate", () => {
      if (!isScrubbing) syncVideoControlsUI();
    });
    pmVideo.addEventListener("loadedmetadata", syncVideoControlsUI);
    pmVideo.addEventListener("durationchange", syncVideoControlsUI);
  }

  if (pmScrubber) {
    pmScrubber.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      isScrubbing = true;
      clearModalUiIdleTimer();
      setModalOverlayIdle(false);
      pmScrubber.setPointerCapture?.(e.pointerId);
      seekFromPointer(e.clientX);
    });
    pmScrubber.addEventListener("pointermove", (e) => {
      if (!isScrubbing) return;
      seekFromPointer(e.clientX);
    });
    const endScrub = (e) => {
      if (!isScrubbing) return;
      isScrubbing = false;
      pmScrubber.releasePointerCapture?.(e.pointerId);
      syncVideoControlsUI();
      wakeModalOverlayUI();
    };
    pmScrubber.addEventListener("pointerup", endScrub);
    pmScrubber.addEventListener("pointercancel", endScrub);
    pmScrubber.addEventListener("keydown", (e) => {
      if (!pmVideo || !Number.isFinite(pmVideo.duration) || pmVideo.duration <= 0) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        e.stopPropagation();
        const delta = e.key === "ArrowRight" ? 2 : -2;
        pmVideo.currentTime = Math.max(0, Math.min(pmVideo.duration, pmVideo.currentTime + delta));
        syncVideoControlsUI();
      }
    });
  }

  function syncFullscreenUI() {
    const isFs = Boolean(document.fullscreenElement);
    if (pmFsBtn) {
      pmFsBtn.classList.toggle("is-fullscreen", isFs);
      pmFsBtn.setAttribute("aria-label", isFs ? "Exit fullscreen" : "Enter fullscreen");
    }
  }

  if (pmFsBtn && pmStageWrap) {
    pmFsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      } else {
        pmStageWrap.requestFullscreen?.().catch(() => {});
      }
    });
    document.addEventListener("fullscreenchange", syncFullscreenUI);
  }

  // Wake bottom overlays & scrubber immediately on pointermove, hover, tap, or focus
  if (pmStageWrap) {
    pmStageWrap.addEventListener("pointermove", () => {
      if (!modalOpen || isHoldingShowcase) return;
      wakeModalOverlayUI();
    });
    pmStageWrap.addEventListener("pointerenter", () => {
      if (!modalOpen || isHoldingShowcase) return;
      wakeModalOverlayUI();
    });
    pmStageWrap.addEventListener("pointerdown", (e) => {
      if (!modalOpen) return;
      if (
        e.pointerType === "touch" &&
        !hasBreakdownAssets &&
        pmStageWrap.classList.contains("is-ui-idle")
      ) {
        wokeFromTouchIdleTap = true;
      } else {
        wokeFromTouchIdleTap = false;
      }
      wakeModalOverlayUI();
    });
    pmStageWrap.addEventListener("pointerup", () => {
      if (!modalOpen) return;
      wakeModalOverlayUI();
    });
    pmStageWrap.addEventListener("focusin", () => {
      if (!modalOpen || isHoldingShowcase) return;
      wakeModalOverlayUI();
    });
  }

  // =========================================================================
  // FLOATING ASYMMETRICAL LIVING HUD (SIDE GLIDE + 15px / 28px LERP PARALLAX)
  // =========================================================================
  if (pmStageWrap && !reduceMotion) {
    pmStageWrap.addEventListener("pointermove", (e) => {
      if (!modalOpen || !isHoldingShowcase) return;
      const rect = pmStageWrap.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      hudTargetPX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      hudTargetPY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
    });

    // Smooth requestAnimationFrame / ticker lerp parallax (15px left card, 28px right card)
    gsap.ticker.add(() => {
      if (!modalOpen) return;
      const goalX = isHoldingShowcase ? hudTargetPX : 0;
      const goalY = isHoldingShowcase ? hudTargetPY : 0;
      if (
        !isHoldingShowcase &&
        Math.abs(hudCurPX) < 0.002 &&
        Math.abs(hudCurPY) < 0.002
      ) {
        return;
      }
      hudCurPX += (goalX - hudCurPX) * 0.09;
      hudCurPY += (goalY - hudCurPY) * 0.09;
      const s = pmStageWrap.style;
      s.setProperty("--hud-p1x", `${(hudCurPX * -15).toFixed(2)}px`);
      s.setProperty("--hud-p1y", `${(hudCurPY * -10).toFixed(2)}px`);
      s.setProperty("--hud-p2x", `${(hudCurPX * -28).toFixed(2)}px`);
      s.setProperty("--hud-p2y", `${(hudCurPY * -18).toFixed(2)}px`);
    });
  }

  function startHoldShowcase() {
    if (!modalOpen || !hasBreakdownAssets || isHoldingShowcase) return;
    isHoldingShowcase = true;

    if (pmStageWrap) pmStageWrap.classList.add("is-holding");
    if (pmHoldTrigger) pmHoldTrigger.setAttribute("aria-expanded", "true");
    if (pmHudOverlay) pmHudOverlay.setAttribute("aria-hidden", "false");

    // Keep background <video> playing smoothly at full speed while holding (never pause or hard-cut)
    const hasCard1 = Boolean(pmBdCard1 && !pmBdCard1.hidden);
    const hasCard2 = Boolean(pmBdCard2 && !pmBdCard2.hidden);

    if (hudTl) {
      hudTl.kill();
      hudTl = null;
    }
    if (pmHoldRing) gsap.killTweensOf(pmHoldRing);

    if (reduceMotion) {
      if (pmHoldRing) gsap.set(pmHoldRing, { strokeDashoffset: 0 });
      if (pmHoldScrim) gsap.set(pmHoldScrim, { opacity: 1 });
      if (pmPeriph) gsap.set(pmPeriph, { opacity: 0 });
      if (pmReticleDock) gsap.set(pmReticleDock, { opacity: 0 });
      if (hasCard1) {
        gsap.set(pmBdCard1, { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", clearProps: "x,y,scale" });
        if (pmHudPath1) gsap.set(pmHudPath1, { strokeDashoffset: 0 });
        gsap.set([pmHudTick1, pmHudDot1, pmHudTelem1].filter(Boolean), { opacity: 1 });
      }
      if (hasCard2) {
        gsap.set(pmBdCard2, { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", clearProps: "x,y,scale" });
        if (pmHudPath2) gsap.set(pmHudPath2, { strokeDashoffset: 0 });
        gsap.set([pmHudTick2, pmHudDot2, pmHudTelem2].filter(Boolean), { opacity: 1 });
      }
      return;
    }

    // Smoothly fill SVG ring stroke-dashoffset
    if (pmHoldRing) {
      gsap.to(pmHoldRing, {
        strokeDashoffset: 0,
        duration: 0.25,
        ease: showcaseSpringEase,
      });
    }

    // Reset KPRverse baseline leaders & upward clip-path masks
    if (hasCard1) {
      gsap.set(pmBdCard1, { opacity: 0, clipPath: "inset(100% 0% 0% 0%)", clearProps: "x,y,scale" });
      if (pmHudPath1) gsap.set(pmHudPath1, { strokeDashoffset: 100 });
      gsap.set([pmHudTick1, pmHudDot1, pmHudTelem1].filter(Boolean), { opacity: 0 });
    }
    if (hasCard2) {
      gsap.set(pmBdCard2, { opacity: 0, clipPath: "inset(100% 0% 0% 0%)", clearProps: "x,y,scale" });
      if (pmHudPath2) gsap.set(pmHudPath2, { strokeDashoffset: 100 });
      gsap.set([pmHudTick2, pmHudDot2, pmHudTelem2].filter(Boolean), { opacity: 0 });
    }

    hudTl = gsap.timeline();

    // Fade in ultra-light 0.2 translucent scrim over continuously playing full-bleed video
    if (pmHoldScrim) {
      hudTl.to(pmHoldScrim, { opacity: 1, duration: 0.25, ease: "power2.out" }, 0);
    }
    if (pmPeriph) {
      hudTl.to(pmPeriph, { opacity: 0, y: 8, duration: 0.2, ease: "power2.out" }, 0);
    }
    if (pmReticleDock) {
      hudTl.to(pmReticleDock, { opacity: 0, duration: 0.16, ease: "power2.out" }, 0);
    }

    // STEP 1 (0ms delay) — 01 // CHARACTER SHEET:
    // 1a) Draw 1px glowing cyan SVG baseline + 45deg tech notch (350ms cubic-bezier(0.16, 1, 0.3, 1))
    // 1b) Unmask Character Sheet upward from baseline (clip-path inset(100% 0 0 0) -> inset(0), 400ms)
    if (hasCard1) {
      if (pmHudTick1) {
        hudTl.to(pmHudTick1, { opacity: 1, duration: 0.08, ease: "power2.out" }, 0);
      }
      if (pmHudPath1) {
        hudTl.to(
          pmHudPath1,
          {
            strokeDashoffset: 0,
            duration: 0.35,
            ease: showcaseSpringEase,
          },
          0
        );
      }
      const step1Ends = [pmHudDot1, pmHudTelem1].filter(Boolean);
      if (step1Ends.length) {
        hudTl.to(step1Ends, { opacity: 1, duration: 0.16, ease: "power2.out" }, 0.2);
      }
      hudTl.to(
        pmBdCard1,
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 0.4,
          ease: showcaseSpringEase,
        },
        0.22
      );
    }

    // STEP 2 (320ms delay) — 02 // VISOR_OPTICS:
    // 2a) Draw matching 1px cyan/orchid angled SVG underline (350ms)
    // 2b) Unmask Goggles detail upward from underline (clip-path + opacity, 400ms)
    if (hasCard2) {
      const step2Delay = hasCard1 ? 0.32 : 0;
      if (pmHudTick2) {
        hudTl.to(pmHudTick2, { opacity: 1, duration: 0.08, ease: "power2.out" }, step2Delay);
      }
      if (pmHudPath2) {
        hudTl.to(
          pmHudPath2,
          {
            strokeDashoffset: 0,
            duration: 0.35,
            ease: showcaseSpringEase,
          },
          step2Delay
        );
      }
      const step2Ends = [pmHudDot2, pmHudTelem2].filter(Boolean);
      if (step2Ends.length) {
        hudTl.to(step2Ends, { opacity: 1, duration: 0.16, ease: "power2.out" }, step2Delay + 0.2);
      }
      hudTl.to(
        pmBdCard2,
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 0.4,
          ease: showcaseSpringEase,
        },
        step2Delay + 0.22
      );
    }
  }

  function releaseHoldShowcase(immediate = false) {
    const wasHolding = isHoldingShowcase;
    isHoldingShowcase = false;
    activeHoldPointerId = null;
    hudTargetPX = 0;
    hudTargetPY = 0;

    if (pmStageWrap) pmStageWrap.classList.remove("is-holding");
    if (pmHoldTrigger) pmHoldTrigger.setAttribute("aria-expanded", "false");
    if (pmHudOverlay) pmHudOverlay.setAttribute("aria-hidden", "true");

    if (hudTl) {
      hudTl.kill();
      hudTl = null;
    }
    if (pmHoldRing) gsap.killTweensOf(pmHoldRing);

    const hasCard1 = Boolean(pmBdCard1 && !pmBdCard1.hidden);
    const hasCard2 = Boolean(pmBdCard2 && !pmBdCard2.hidden);

    if (immediate || !wasHolding || reduceMotion) {
      if (pmHoldRing) gsap.set(pmHoldRing, { strokeDashoffset: HOLD_RING_CIRCUMFERENCE });
      if (pmHoldScrim) gsap.set(pmHoldScrim, { opacity: 0 });
      if (hasCard1) {
        gsap.set(pmBdCard1, { opacity: 0, clipPath: "inset(100% 0% 0% 0%)", clearProps: "x,y,scale" });
        if (pmHudPath1) gsap.set(pmHudPath1, { strokeDashoffset: 100 });
        gsap.set([pmHudTick1, pmHudDot1, pmHudTelem1].filter(Boolean), { opacity: 0 });
      }
      if (hasCard2) {
        gsap.set(pmBdCard2, { opacity: 0, clipPath: "inset(100% 0% 0% 0%)", clearProps: "x,y,scale" });
        if (pmHudPath2) gsap.set(pmHudPath2, { strokeDashoffset: 100 });
        gsap.set([pmHudTick2, pmHudDot2, pmHudTelem2].filter(Boolean), { opacity: 0 });
      }
      if (pmTube) gsap.set(pmTube, { scale: 1, opacity: 1 });
      if (pmPeriph) gsap.set(pmPeriph, { opacity: 1, y: 0, clearProps: "transform,opacity" });
      if (pmReticleDock) gsap.set(pmReticleDock, { opacity: 1 });
      if (pmStageWrap) {
        hudCurPX = 0;
        hudCurPY = 0;
        pmStageWrap.style.setProperty("--hud-p1x", "0px");
        pmStageWrap.style.setProperty("--hud-p1y", "0px");
        pmStageWrap.style.setProperty("--hud-p2x", "0px");
        pmStageWrap.style.setProperty("--hud-p2y", "0px");
      }
      return;
    }

    if (pmHoldRing) {
      gsap.to(pmHoldRing, {
        strokeDashoffset: HOLD_RING_CIRCUMFERENCE,
        duration: 0.2,
        ease: "power2.out",
      });
    }

    const card2LineDrawn =
      hasCard2 &&
      ((parseFloat(gsap.getProperty(pmBdCard2, "opacity")) || 0) > 0.04 ||
        (pmHudPath2 && (parseFloat(gsap.getProperty(pmHudPath2, "strokeDashoffset")) || 100) < 96));
    const step2ExitDelay = card2LineDrawn ? 0.12 : 0;

    hudTl = gsap.timeline({
      onComplete: () => {
        if (pmPeriph) gsap.set(pmPeriph, { clearProps: "transform,opacity" });
      },
    });

    // Clean reverse KPRverse exit:
    // 1) Collapse 02 // VISOR_OPTICS down into its underline and retract SVG line first (0ms delay)
    if (hasCard2) {
      hudTl.to(
        pmBdCard2,
        {
          clipPath: "inset(100% 0% 0% 0%)",
          opacity: 0,
          duration: 0.22,
          ease: "power2.in",
        },
        0
      );
      if (pmHudPath2) {
        hudTl.to(
          pmHudPath2,
          {
            strokeDashoffset: 100,
            duration: 0.2,
            ease: "power2.in",
          },
          0.11
        );
      }
      const exitEnds2 = [pmHudDot2, pmHudTick2, pmHudTelem2].filter(Boolean);
      if (exitEnds2.length) {
        hudTl.to(exitEnds2, { opacity: 0, duration: 0.14, ease: "power2.in" }, 0.11);
      }
    }

    // 2) Followed 120ms later by 01 // CHARACTER SHEET collapsing down into its underline & retracting line
    if (hasCard1) {
      hudTl.to(
        pmBdCard1,
        {
          clipPath: "inset(100% 0% 0% 0%)",
          opacity: 0,
          duration: 0.22,
          ease: "power2.in",
        },
        step2ExitDelay
      );
      if (pmHudPath1) {
        hudTl.to(
          pmHudPath1,
          {
            strokeDashoffset: 100,
            duration: 0.2,
            ease: "power2.in",
          },
          step2ExitDelay + 0.11
        );
      }
      const exitEnds1 = [pmHudDot1, pmHudTick1, pmHudTelem1].filter(Boolean);
      if (exitEnds1.length) {
        hudTl.to(exitEnds1, { opacity: 0, duration: 0.14, ease: "power2.in" }, step2ExitDelay + 0.11);
      }
    }
    if (pmHoldScrim) {
      hudTl.to(
        pmHoldScrim,
        {
          opacity: 0,
          duration: 0.24,
          ease: "power2.in",
        },
        step2ExitDelay
      );
    }

    // Restore peripheral HUD & HOLD // INSPECT trigger cleanly
    if (pmPeriph) {
      hudTl.to(
        pmPeriph,
        { opacity: 1, y: 0, duration: 0.22, ease: hudGlideEase },
        step2ExitDelay + 0.08
      );
    }
    if (pmReticleDock && !pmReticleDock.hidden) {
      hudTl.to(
        pmReticleDock,
        { opacity: 1, duration: 0.2, ease: "power2.out" },
        step2ExitDelay + 0.08
      );
    }
  }

  function handleHoldPointerDown(e) {
    if (!modalOpen || !hasBreakdownAssets || isScrubbing) return;
    // Strictly primary mouse button (e.button === 0) plus touch / pen — NEVER right-click
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (e.target && e.target.closest && e.target.closest(".pm-periph__right, .pm-vctrl")) {
      return;
    }
    if (e.currentTarget === pmHoldTrigger) {
      e.stopPropagation();
    }
    activeHoldPointerId = e.pointerId;
    startHoldShowcase();
  }

  function handleHoldPointerUp(e) {
    if (!isHoldingShowcase) return;
    if (
      activeHoldPointerId !== null &&
      e &&
      e.pointerId !== undefined &&
      e.pointerId !== activeHoldPointerId
    ) {
      return;
    }
    releaseHoldShowcase(false);
  }

  function handleHoldPointerLeave(e) {
    if (!isHoldingShowcase) return;
    // Keep hold active when pointer transitions internally between the trigger and open stage
    if (e && e.relatedTarget && pmStageWrap && pmStageWrap.contains(e.relatedTarget)) {
      return;
    }
    releaseHoldShowcase(false);
  }

  function handleHoldPointerCancel() {
    if (!isHoldingShowcase) return;
    releaseHoldShowcase(false);
  }

  // Bind standard primary pointer events to BOTH the "HOLD" ring AND the open video stage
  [pmHoldTrigger, pmStageWrap].forEach((surface) => {
    if (!surface) return;
    surface.addEventListener("pointerdown", handleHoldPointerDown);
    surface.addEventListener("pointerup", handleHoldPointerUp);
    surface.addEventListener("pointerleave", handleHoldPointerLeave);
    surface.addEventListener("pointercancel", handleHoldPointerCancel);
  });

  // Safety release if pointer is released outside the browser window or window loses focus
  window.addEventListener("pointerup", handleHoldPointerUp);
  window.addEventListener("pointercancel", handleHoldPointerCancel);
  window.addEventListener("blur", () => {
    if (isHoldingShowcase) releaseHoldShowcase(false);
  });

  // Accessible keyboard hold (Space / Enter on #pm-hold-trigger)
  if (pmHoldTrigger) {
    pmHoldTrigger.addEventListener("keydown", (e) => {
      if ((e.key === " " || e.key === "Enter") && !e.repeat) {
        e.preventDefault();
        startHoldShowcase();
      }
    });
    pmHoldTrigger.addEventListener("keyup", (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        releaseHoldShowcase(false);
      }
    });
  }

  function syncModalSoundUI() {
    if (pmSoundToggle) {
      pmSoundToggle.classList.toggle("is-active", isUnmuted);
      pmSoundToggle.setAttribute("aria-pressed", String(isUnmuted));
    }
    if (pmSoundLabel) {
      pmSoundLabel.textContent = isUnmuted ? "SOUND: LIVE" : "SOUND: MUTED";
    }
  }

  function syncModalCrtUI() {
    if (pmTube) pmTube.classList.toggle("is-crt-clean", !crtFxEnabled);
    if (pmCrtToggle) {
      pmCrtToggle.classList.toggle("is-active", crtFxEnabled);
      pmCrtToggle.setAttribute("aria-pressed", String(crtFxEnabled));
    }
    if (pmCrtLabel) {
      pmCrtLabel.textContent = crtFxEnabled ? "CRT FX: ON" : "CRT FX: CLEAN";
    }
  }

  function animateTelemetryStagger(delay = 0) {
    if (reduceMotion || !pmStaggerItems.length) return;
    gsap.killTweensOf(pmStaggerItems);
    gsap.fromTo(
      pmStaggerItems,
      { y: 12, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.34,
        stagger: 0.045,
        delay,
        ease: showcaseSpringEase,
        clearProps: "transform,opacity",
      }
    );
  }

  function populateModal(idx, animateItems = false) {
    if (!projectTvs.length) return;
    const safeIdx = ((idx % projectTvs.length) + projectTvs.length) % projectTvs.length;
    modalIndex = safeIdx;
    const tv = projectTvs[safeIdx];

    releaseHoldShowcase(true);

    const code = tv.dataset.code || `CH // 0${safeIdx + 1}`;
    const title = tv.dataset.title || "";
    const client = tv.dataset.client || "";
    const formatSpec = tv.dataset.format || "24FPS // 16:9";
    const poster =
      tv.dataset.poster !== undefined
        ? tv.dataset.poster
        : tv.querySelector(".crt-tv__poster")?.getAttribute("src") || "";
    const cardStamp = tv.querySelector(".holo-panel__stamp")?.textContent?.trim() || tv.dataset.category || "3D // MOTION";
    const cleanCategory = cardStamp.replace(/\s*\/\/\s*/g, " ").trim();

    if (pmCode) pmCode.textContent = code;
    if (pmTitle) pmTitle.textContent = title;
    if (pmSubline) {
      pmSubline.textContent = client ? `${client} · ${cleanCategory}` : cleanCategory;
    }
    if (pmStamp) {
      pmStamp.textContent = cardStamp;
    }

    // Configure Breakdown Showcase Assets (Kept Mounted in DOM for Zero Flicker)
    const card1Src = tv.dataset.card1Src || tv.dataset.lookdev || "";
    const card1Title = tv.dataset.card1Title || "01 // LOOKDEV";
    const card2Src = tv.dataset.card2Src || tv.dataset.moodboard || "";
    const card2Title = tv.dataset.card2Title || "02 // MOODBOARD";
    const card2Accent = tv.dataset.card2Accent || "";
    hasBreakdownAssets = Boolean(card1Src || card2Src);

    const isVerticalVideo = formatSpec.includes("9:16");
    const isPillarboxReel = tv.dataset.pillarbox === "true";

    if (pmStageWrap) {
      pmStageWrap.classList.toggle("is-vertical-video", isVerticalVideo);
      pmStageWrap.classList.toggle("is-pillarbox-reel", isPillarboxReel);
      pmStageWrap.classList.toggle("has-breakdown", hasBreakdownAssets);
    }
    if (pmReticleDock) {
      pmReticleDock.hidden = !hasBreakdownAssets;
    }
    if (pmInspectCue) {
      pmInspectCue.hidden = !hasBreakdownAssets;
    }

    if (pmBdTitle1) pmBdTitle1.textContent = card1Title;
    if (pmBdImg1) {
      if (card1Src && pmBdImg1.getAttribute("src") !== card1Src) {
        pmBdImg1.src = card1Src;
      }
      pmBdImg1.alt = card1Title;
    }
    if (pmBdCard1) {
      pmBdCard1.hidden = !card1Src;
    }
    if (pmHudSlot1) {
      pmHudSlot1.hidden = !card1Src;
    }

    if (pmBdTitle2) pmBdTitle2.textContent = card2Title;
    if (pmBdImg2) {
      if (card2Src && pmBdImg2.getAttribute("src") !== card2Src) {
        pmBdImg2.src = card2Src;
      }
      pmBdImg2.alt = card2Title;
    }
    if (pmBdCard2) {
      pmBdCard2.hidden = !card2Src;
      pmBdCard2.classList.toggle("is-signal-accent", card2Accent === "signal");
    }
    if (pmHudTelem1) {
      pmHudTelem1.textContent = "SYS.SCAN // 01";
    }
    if (pmHudTelem2) {
      pmHudTelem2.textContent = card2Accent === "signal" ? "OPTIC.LOCK // 02" : "REF.SCAN // 02";
    }
    if (pmHudSlot2) {
      pmHudSlot2.hidden = !card2Src;
    }

    // Determine playable video source
    const knownSrc = resolvedVideoMap.get(tv);
    const candidateVideo =
      knownSrc !== undefined
        ? knownSrc
        : tv.dataset.video || tv.dataset.fallbackVideo || "";

    if (pmImg) {
      if (poster) {
        pmImg.src = poster;
      } else {
        pmImg.removeAttribute("src");
      }
      pmImg.alt = title;
    }

    if (candidateVideo && pmVideo) {
      if (pmImg) pmImg.hidden = true;
      pmVideo.hidden = false;
      if (pmVctrl) pmVctrl.hidden = false;
      if (pmStageWrap) pmStageWrap.classList.add("has-video");
      if (poster) {
        pmVideo.poster = poster;
      } else {
        pmVideo.removeAttribute("poster");
      }
      if (pmVideo.getAttribute("src") !== candidateVideo) {
        pmVideo.src = candidateVideo;
      }
      pmVideo.muted = !isUnmuted;
      pmVideo.currentTime = 0;
      syncVideoControlsUI();
      pmVideo.play().catch(() => {
        pmVideo.muted = true;
        isUnmuted = false;
        syncModalSoundUI();
        pmVideo.play().catch(() => {
          pmVideo.hidden = true;
          if (pmVctrl) pmVctrl.hidden = true;
          if (pmStageWrap) pmStageWrap.classList.remove("has-video");
          if (pmImg) pmImg.hidden = false;
        });
      });
    } else {
      if (pmVideo) {
        pmVideo.pause();
        pmVideo.removeAttribute("src");
        pmVideo.hidden = true;
      }
      if (pmVctrl) pmVctrl.hidden = true;
      if (pmStageWrap) pmStageWrap.classList.remove("has-video");
      if (pmImg) pmImg.hidden = false;
    }

    if (animateItems) animateTelemetryStagger(0);
    wakeModalOverlayUI();
  }

  if (pmVideo) {
    pmVideo.addEventListener("error", () => {
      const tv = projectTvs[modalIndex];
      const fb = tv?.dataset.fallbackVideo || "";
      if (fb && pmVideo.getAttribute("src") !== fb) {
        pmVideo.src = fb;
        pmVideo.play().catch(() => {});
        return;
      }
      pmVideo.hidden = true;
      if (pmVctrl) pmVctrl.hidden = true;
      if (pmStageWrap) pmStageWrap.classList.remove("has-video");
      if (pmImg) pmImg.hidden = false;
    });

    pmVideo.addEventListener("volumechange", () => {
      if (!pmVideo.hidden) {
        isUnmuted = !pmVideo.muted && pmVideo.volume > 0;
        syncModalSoundUI();
      }
    });
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modalOpen = false;
    syncWorkCardVideos();
    clearModalUiIdleTimer();
    setModalOverlayIdle(false);
    releaseHoldShowcase(true);
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
    if (pmVideo) pmVideo.pause();

    if (pmShell && !reduceMotion) {
      gsap.killTweensOf([pmShell, ...pmStaggerItems]);
      gsap.to(pmShell, {
        scaleY: 0.02,
        scaleX: 0.88,
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          modal.classList.remove("is-open");
          modal.hidden = true;
          modal.setAttribute("hidden", "");
          gsap.set(pmShell, { clearProps: "all" });
          if (window.__lenis) window.__lenis.start();
        },
      });
    } else {
      modal.classList.remove("is-open");
      modal.hidden = true;
      modal.setAttribute("hidden", "");
      if (window.__lenis) window.__lenis.start();
    }
  }

  function openProjectModal(idx) {
    if (!modal) return;
    isUnmuted = true; // Direct user click unlocks unmuted HD playback
    populateModal(idx, false);
    syncModalSoundUI();
    syncModalCrtUI();
    modalOpen = true;
    syncWorkCardVideos();

    modal.removeAttribute("hidden");
    modal.hidden = false;
    void modal.offsetWidth;
    modal.classList.add("is-open");
    wakeModalOverlayUI();
    if (window.__lenis) window.__lenis.stop();

    // Smooth CRT Power-On Scale Animation (horizontal phosphor slit -> full tube)
    if (pmShell && !reduceMotion) {
      gsap.killTweensOf(pmShell);
      const tl = gsap.timeline();
      tl.fromTo(
        pmShell,
        { scaleX: 0.16, scaleY: 0.018, opacity: 0.55, filter: "brightness(2.2)" },
        { scaleX: 1, scaleY: 0.028, opacity: 1, duration: 0.16, ease: "power3.out" }
      ).to(pmShell, {
        scaleY: 1,
        filter: "brightness(1)",
        duration: 0.28,
        ease: "expo.out",
        clearProps: "transform,filter",
      });
      animateTelemetryStagger(0.14);
    }
  }

  // Click & Keyboard activation on all 5 Prime Project TVs
  projectTvs.forEach((tv, sortedIdx) => {
    tv.addEventListener("click", () => {
      openProjectModal(sortedIdx);
    });
    tv.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(sortedIdx);
      }
    });
  });

  if (pmBackdrop) pmBackdrop.addEventListener("click", closeProjectModal);
  if (pmClose) pmClose.addEventListener("click", closeProjectModal);
  if (pmPrev) pmPrev.addEventListener("click", () => populateModal(modalIndex - 1, true));
  if (pmNext) pmNext.addEventListener("click", () => populateModal(modalIndex + 1, true));

  if (pmSoundToggle) {
    pmSoundToggle.addEventListener("click", () => {
      isUnmuted = !isUnmuted;
      if (pmVideo && !pmVideo.hidden) {
        pmVideo.muted = !isUnmuted;
        if (isUnmuted) pmVideo.play().catch(() => {});
      }
      syncModalSoundUI();
    });
  }

  if (pmCrtToggle) {
    pmCrtToggle.addEventListener("click", () => {
      crtFxEnabled = !crtFxEnabled;
      syncModalCrtUI();
    });
  }

  function jumpToInquiryFromModal() {
    closeProjectModal();
    const target = document.getElementById("inquiry");
    if (!target) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  if (pmInquire) {
    pmInquire.addEventListener("click", jumpToInquiryFromModal);
  }

  window.addEventListener("keydown", (e) => {
    if (!modalOpen) return;
    if (e.key === "Escape") {
      if (isHoldingShowcase) {
        e.preventDefault();
        releaseHoldShowcase(false);
        return;
      }
      closeProjectModal();
      return;
    }
    if (e.key === "ArrowLeft") populateModal(modalIndex - 1, true);
    if (e.key === "ArrowRight") populateModal(modalIndex + 1, true);
  });
}

/* ---------------------------------------------------------------------
   4. INQUIRY — Unified 16:10 45° HUD Comms Monitor & Chamfered Project Brief
   --------------------------------------------------------------------- */
function initInquiry() {
  const inquirySection = document.querySelector(".inquiry");
  const txBridge = document.getElementById("tx-bridge");
  const txBridgeCode = document.getElementById("tx-bridge-code");
  const inquiryBgImg = inquirySection?.querySelector(".inquiry__bg-img");

  if (txBridge) {
    let txDecoded = false;
    const decodeTxLabel = () => {
      if (!txBridgeCode || txDecoded || reduceMotion) return;
      txDecoded = true;
      const finalStr = txBridgeCode.dataset.decode || txBridgeCode.textContent || "";
      const glyphs = "0123456789ABCDEF/_:.";
      const start = performance.now();
      const dur = 320;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        if (p >= 1) {
          txBridgeCode.textContent = finalStr;
          return;
        }
        const resolved = Math.floor(p * finalStr.length);
        let out = "";
        for (let i = 0; i < finalStr.length; i++) {
          const ch = finalStr[i];
          out += ch === " " || i < resolved ? ch : glyphs[(i * 5 + Math.floor(now * 0.06)) % glyphs.length];
        }
        txBridgeCode.textContent = out;
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (reduceMotion) {
      txBridge.style.setProperty("--tx-p", "1");
      txBridge.classList.add("is-locked");
    } else {
      ScrollTrigger.create({
        trigger: txBridge,
        start: "top 92%",
        end: "bottom 28%",
        scrub: 0.25,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress));
          txBridge.style.setProperty("--tx-p", p.toFixed(3));
          const locked = p >= 0.48;
          txBridge.classList.toggle("is-locked", locked);
          if (locked) decodeTxLabel();
        },
      });

      if (inquiryBgImg) {
        gsap.fromTo(
          inquiryBgImg,
          { scale: 1.09, opacity: 0.42 },
          {
            scale: 1,
            opacity: 0.82,
            ease: "none",
            scrollTrigger: {
              trigger: inquirySection,
              start: "top 95%",
              end: "top 20%",
              scrub: 0.35,
            },
          }
        );
      }
    }
  }

  const phoneStage = document.getElementById("cyber-phone-stage");
  const phoneRig = document.getElementById("cyber-phone-rig");
  const previewWell = document.getElementById("phone-preview-well");
  const holoHud = document.getElementById("phone-holo-hud");
  const holoStatus = document.getElementById("phone-holo-status");
  const holoType = document.getElementById("phone-holo-type");
  const holoBudget = document.getElementById("phone-holo-budget");

  const viewIncoming = document.getElementById("phone-view-incoming");
  const viewActive = document.getElementById("phone-view-active");
  const viewStandby = document.getElementById("phone-view-standby");
  const answerBtn = document.getElementById("phone-answer-btn");
  const dismissBtn = document.getElementById("phone-dismiss-btn");
  const recallBtn = document.getElementById("phone-recall-btn");
  const endBtn = document.getElementById("phone-end-btn");
  const contactAvatarVideo = phoneStage?.querySelector(".hud-inc__avatar-video");

  const replayBtn = document.getElementById("phone-replay-btn");
  const callMuteBtn = document.getElementById("phone-call-mute-btn");
  const callMuteLabel = document.getElementById("phone-call-mute-label");
  const wellVideo = document.getElementById("phone-well-video");
  const copyEmailBtn = document.getElementById("copy-email-btn");

  if (contactAvatarVideo) {
    const cuePortraitFrame = () => {
      try {
        if (contactAvatarVideo.currentTime < 0.15) {
          contactAvatarVideo.currentTime = 0.25;
        }
      } catch (_) {}
    };
    if (contactAvatarVideo.readyState >= 1) {
      cuePortraitFrame();
    } else {
      contactAvatarVideo.addEventListener("loadedmetadata", cuePortraitFrame, { once: true });
    }
  }

  let inquiryInView = false;
  let monitorState = "incoming"; // "incoming" | "active" | "standby"
  let isMonitorMuted = false;
  let triedRelativeVideoSrc = false;

  const triggerScanWipe = () => {
    if (!holoHud || reduceMotion) return;
    holoHud.classList.remove("is-scan-wiping");
    void holoHud.offsetWidth;
    holoHud.classList.add("is-scan-wiping");
    setTimeout(() => holoHud.classList.remove("is-scan-wiping"), 210);
  };

  const syncMonitorAudioUI = (muted) => {
    isMonitorMuted = Boolean(muted);
    if (wellVideo) {
      wellVideo.muted = isMonitorMuted;
      if (!isMonitorMuted) wellVideo.volume = 1;
    }
    if (callMuteBtn) {
      callMuteBtn.classList.toggle("is-muted", isMonitorMuted);
      callMuteBtn.setAttribute("aria-pressed", String(!isMonitorMuted));
    }
    if (callMuteLabel) {
      callMuteLabel.textContent = isMonitorMuted ? "SND OFF" : "SND ON";
    }
  };

  const setMonitorState = (nextState, withGlitch = true) => {
    monitorState = nextState;
    if (holoHud) holoHud.dataset.monitorState = nextState;
    if (phoneStage) phoneStage.dataset.callState = nextState;
    if (viewIncoming) viewIncoming.setAttribute("aria-hidden", String(nextState !== "incoming"));
    if (viewActive) viewActive.setAttribute("aria-hidden", String(nextState !== "active"));
    if (viewStandby) viewStandby.setAttribute("aria-hidden", String(nextState !== "standby"));
    if (withGlitch) triggerScanWipe();

    if (nextState !== "active" && wellVideo) {
      wellVideo.pause();
      try {
        wellVideo.currentTime = 0;
      } catch (_) {}
    }
  };

  const playActiveDirectorVideo = (restartFromZero = false) => {
    if (!wellVideo) return;
    wellVideo.loop = true;
    wellVideo.playsInline = true;
    if (restartFromZero) {
      try {
        wellVideo.currentTime = 0;
      } catch (_) {}
    }
    wellVideo.muted = isMonitorMuted;
    const p = wellVideo.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        if (!isMonitorMuted) {
          syncMonitorAudioUI(true);
          wellVideo.play().catch(() => {});
        }
      });
    }
  };

  const syncMonitorPlayback = () => {
    if (!wellVideo) return;
    if (monitorState !== "active") {
      if (!wellVideo.paused) wellVideo.pause();
      return;
    }
    if (inquiryInView && !document.hidden) {
      if (wellVideo.paused) playActiveDirectorVideo(false);
    } else {
      if (!isMonitorMuted) syncMonitorAudioUI(true);
      if (!wellVideo.paused) wellVideo.pause();
    }
  };

  document.addEventListener("visibilitychange", syncMonitorPlayback);

  if (wellVideo) {
    wellVideo.addEventListener("error", () => {
      const rawSrc = wellVideo.getAttribute("src") || "";
      if (!triedRelativeVideoSrc && rawSrc.startsWith("/")) {
        triedRelativeVideoSrc = true;
        wellVideo.src = rawSrc.slice(1);
        syncMonitorPlayback();
      }
    });
  }

  // Start in Default State: Incoming Call
  syncMonitorAudioUI(false);
  setMonitorState("incoming", false);

  const answerDirectorCall = () => {
    syncMonitorAudioUI(false);
    setMonitorState("active", true);
    playActiveDirectorVideo(true);
  };

  if (answerBtn) {
    answerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      answerDirectorCall();
    });
  }

  if (dismissBtn) {
    dismissBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setMonitorState("standby", true);
    });
  }

  if (recallBtn) {
    recallBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setMonitorState("incoming", true);
    });
  }

  if (endBtn) {
    endBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setMonitorState("incoming", true);
    });
  }

  const toggleMonitorAudio = () => {
    if (monitorState !== "active") return;
    syncMonitorAudioUI(!isMonitorMuted);
    if (wellVideo && wellVideo.paused) {
      playActiveDirectorVideo(false);
    }
  };

  if (callMuteBtn) {
    callMuteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMonitorAudio();
    });
  }

  if (previewWell) {
    previewWell.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMonitorAudio();
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (monitorState !== "active") {
        answerDirectorCall();
        return;
      }
      triggerScanWipe();
      syncMonitorAudioUI(false);
      playActiveDirectorVideo(true);
    });
  }

  // 1-Click Direct Email Copy Button ("COPY" -> "COPIED")
  if (copyEmailBtn) {
    let copyResetTimer = null;
    copyEmailBtn.addEventListener("click", () => {
      const email = "hello@alvisuels.ai";
      const showCopied = () => {
        copyEmailBtn.textContent = "COPIED";
        copyEmailBtn.classList.add("is-copied");
        if (copyResetTimer) clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(() => {
          copyEmailBtn.textContent = "COPY";
          copyEmailBtn.classList.remove("is-copied");
        }, 1800);
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard
          .writeText(email)
          .then(showCopied)
          .catch(() => {
            const ta = document.createElement("textarea");
            ta.value = email;
            ta.setAttribute("readonly", "");
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            try {
              document.execCommand("copy");
            } catch (_) {}
            document.body.removeChild(ta);
            showCopied();
          });
      } else {
        showCopied();
      }
    });
  }

  if (inquirySection) {
    const inquiryBgImg = inquirySection.querySelector(".inquiry__bg-img");
    if (inquiryBgImg && !reduceMotion) {
      gsap.fromTo(
        inquiryBgImg,
        { yPercent: -4, scale: 1.05, opacity: 0.35 },
        {
          yPercent: 3,
          scale: 1,
          opacity: 0.82,
          ease: "none",
          scrollTrigger: {
            trigger: inquirySection,
            start: "top 96%",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    }

    if (typeof IntersectionObserver === "undefined") {
      inquiryInView = true;
      inquirySection.classList.add("inquiry-active");
      syncMonitorPlayback();
    } else {
      const inqObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.18) {
              inquiryInView = true;
              inquirySection.classList.add("inquiry-active");
              syncMonitorPlayback();
            } else if (!entry.isIntersecting) {
              inquiryInView = false;
              inquirySection.classList.remove("inquiry-active");
              syncMonitorPlayback();
            }
          });
        },
        { threshold: [0, 0.18] }
      );
      inqObserver.observe(inquirySection);
    }
  }

  // Subtle CSS 3D mouse-tilt interaction on hover (sleeps when offscreen or settled at rest)
  let spinImpulse = 0;
  let targetRX = 0;
  let targetRY = 0;
  let curRX = 0;
  let curRY = 0;
  let phoneTilting = false;

  if (phoneRig && finePointer && !reduceMotion) {
    phoneRig.addEventListener(
      "pointermove",
      (e) => {
        const r = phoneRig.getBoundingClientRect();
        const nx = gsap.utils.clamp(-0.5, 0.5, (e.clientX - r.left) / Math.max(1, r.width) - 0.5);
        const ny = gsap.utils.clamp(-0.5, 0.5, (e.clientY - r.top) / Math.max(1, r.height) - 0.5);
        targetRY = nx * 10;
        targetRX = -ny * 10;
        phoneTilting = true;
      },
      { passive: true }
    );

    phoneRig.addEventListener("pointerleave", () => {
      targetRX = 0;
      targetRY = 0;
    });

    gsap.ticker.add(() => {
      if (!inquiryInView || document.hidden) return;
      if (
        !phoneTilting &&
        Math.abs(spinImpulse) < 0.02 &&
        Math.abs(curRX) < 0.01 &&
        Math.abs(curRY) < 0.01 &&
        Math.abs(targetRX) < 0.01 &&
        Math.abs(targetRY) < 0.01
      ) {
        return;
      }
      spinImpulse *= 0.86;
      const desiredRY = gsap.utils.clamp(-5, 5, targetRY + spinImpulse * 0.18);
      const desiredRX = gsap.utils.clamp(-5, 5, targetRX);
      curRX += (desiredRX - curRX) * 0.16;
      curRY += (desiredRY - curRY) * 0.16;
      if (
        Math.abs(desiredRX - curRX) < 0.01 &&
        Math.abs(desiredRY - curRY) < 0.01 &&
        Math.abs(targetRX) < 0.01 &&
        Math.abs(targetRY) < 0.01 &&
        Math.abs(spinImpulse) < 0.02
      ) {
        curRX = 0;
        curRY = 0;
        spinImpulse = 0;
        phoneTilting = false;
      }
      phoneRig.style.setProperty("--tp-rx", `${curRX.toFixed(2)}deg`);
      phoneRig.style.setProperty("--tp-ry", `${curRY.toFixed(2)}deg`);
    });
  }

  const form = document.getElementById("inquiry-form");
  const formConfirm = document.getElementById("form-confirm");
  const status = document.getElementById("form-status");
  if (!form) return;

  const typeHidden = document.getElementById("f-type-hidden");
  const budgetHidden = document.getElementById("f-budget-hidden");
  const chipButtons = Array.from(form.querySelectorAll(".chip-btn"));
  let syncFlashTimer = null;
  let confirmStatusTimer = null;

  const setHoloStatusText = (text, received = false) => {
    if (!holoStatus) return;
    holoStatus.textContent = text;
    holoStatus.classList.toggle("is-received", Boolean(received));
  };

  const syncHoloSummaryFromForm = (animate = false) => {
    const activeTypeBtn = form.querySelector('.chip-btn[data-group="type"][aria-pressed="true"]');
    const activeBudgetBtn = form.querySelector('.chip-btn[data-group="budget"][aria-pressed="true"]');
    if (activeTypeBtn && holoType) {
      const label = activeTypeBtn.dataset.display || activeTypeBtn.textContent.trim();
      holoType.innerHTML = `<b>MODE:</b> ${label}`;
    }
    if (activeBudgetBtn && holoBudget) {
      const bLabel = activeBudgetBtn.dataset.display || activeBudgetBtn.textContent.trim();
      holoBudget.innerHTML = `<b>ALLOC:</b> ${bLabel}`;
    }
    if (animate && holoHud && !reduceMotion) {
      triggerScanWipe();
      holoHud.classList.add("is-sync-flash");
      if (syncFlashTimer) clearTimeout(syncFlashTimer);
      syncFlashTimer = setTimeout(() => {
        holoHud.classList.remove("is-sync-flash");
      }, 360);
    }
  };

  chipButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.dataset.group;
      const val = btn.dataset.value || "";
      if (!group) return;
      chipButtons.forEach((peer) => {
        if (peer.dataset.group === group) {
          const isSelected = peer === btn;
          peer.setAttribute("aria-pressed", String(isSelected));
          peer.classList.toggle("is-selected", isSelected);
        }
      });
      if (group === "type" && typeHidden) typeHidden.value = val;
      if (group === "budget" && budgetHidden) budgetHidden.value = val;
      if (formConfirm) formConfirm.hidden = true;
      syncHoloSummaryFromForm(true);
      setHoloStatusText("BRIEF SYNCED // READY FOR UPLINK", false);
      spinImpulse += group === "type" ? 8 : -8;
    });
  });

  syncHoloSummaryFromForm(false);

  const nameInput = document.getElementById("f-name");
  const emailInput = document.getElementById("f-email");
  const errName = document.getElementById("err-name");
  const errEmail = document.getElementById("err-email");
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setFieldError = (inputEl, errorEl, message) => {
    if (!inputEl) return;
    const invalid = Boolean(message);
    inputEl.classList.toggle("is-invalid", invalid);
    if (invalid) {
      inputEl.setAttribute("aria-invalid", "true");
    } else {
      inputEl.removeAttribute("aria-invalid");
    }
    if (errorEl) {
      errorEl.textContent = message || "";
    }
    const fieldWrap = inputEl.closest(".field");
    if (fieldWrap) fieldWrap.classList.toggle("has-error", invalid);
  };

  const clearAllFieldErrors = () => {
    setFieldError(nameInput, errName, "");
    setFieldError(emailInput, errEmail, "");
  };

  const validateInquiryFields = () => {
    const nameVal = (nameInput?.value || "").trim();
    const emailVal = (emailInput?.value || "").trim();
    const nameErr = nameVal ? "" : "Please enter your name.";
    let emailErr = "";
    if (!emailVal) {
      emailErr = "Please enter your email address.";
    } else if (!emailInput.checkValidity() || !EMAIL_RE.test(emailVal)) {
      emailErr = "Please enter a valid email address.";
    }
    return {
      valid: !nameErr && !emailErr,
      nameErr,
      emailErr,
    };
  };

  form.addEventListener("input", (e) => {
    if (formConfirm && !formConfirm.hidden) {
      formConfirm.hidden = true;
    }
    const t = e.target;
    if (t === nameInput && nameInput.classList.contains("is-invalid")) {
      if (nameInput.value.trim()) setFieldError(nameInput, errName, "");
    } else if (t === emailInput && emailInput.classList.contains("is-invalid")) {
      const val = emailInput.value.trim();
      if (val && emailInput.checkValidity() && EMAIL_RE.test(val)) {
        setFieldError(emailInput, errEmail, "");
      }
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const check = validateInquiryFields();
    setFieldError(nameInput, errName, check.nameErr);
    setFieldError(emailInput, errEmail, check.emailErr);

    if (!check.valid) {
      if (formConfirm) formConfirm.hidden = true;
      setHoloStatusText("CHECK REQUIRED FIELDS", false);
      const firstInvalid = check.nameErr ? nameInput : emailInput;
      firstInvalid?.focus();
      return;
    }

    clearAllFieldErrors();
    if (confirmStatusTimer) clearTimeout(confirmStatusTimer);

    if (status) {
      status.textContent = "TRANSMISSION RECEIVED — WE'LL RESPOND WITHIN 48H";
    }
    if (formConfirm) {
      formConfirm.hidden = false;
    }

    setHoloStatusText("TRANSMISSION RECEIVED", true);
    phoneStage?.classList.add("is-transmitting", "is-confirmed-flash");
    triggerScanWipe();
    spinImpulse += 12;

    // Clear text inputs while preserving synced project type & budget toggle state
    ["f-name", "f-company", "f-email", "f-deadline", "f-brief"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });

    confirmStatusTimer = setTimeout(() => {
      phoneStage?.classList.remove("is-transmitting", "is-confirmed-flash");
    }, 2400);
  });
}

/* ---------------------------------------------------------------------
   5. NAV SPY & SMOOTH ANCHOR LINKS (Single rAF-throttled pass, zero reflow thrashing)
   --------------------------------------------------------------------- */
function initHud(smoother) {
  const pillNav = document.getElementById("pill-nav");
  const navWork = document.getElementById("nav-work");
  const navContact = document.getElementById("nav-contact");
  const aboutSec = document.getElementById("about");
  const workSec = document.getElementById("work");
  const inquirySec = document.getElementById("inquiry");

  const getVisibleHeight = (el) => {
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    return Math.max(0, Math.min(vh, r.bottom) - Math.max(0, r.top));
  };

  let navSpyRaf = 0;
  let lastActiveState = "";

  const syncNavSpy = () => {
    navSpyRaf = 0;
    const vh = window.innerHeight || 1;
    const aboutVis = getVisibleHeight(aboutSec);
    const workVis = getVisibleHeight(workSec);
    const inqVis = getVisibleHeight(inquirySec);
    const minActive = vh * 0.25;

    const docEl = document.documentElement;
    const maxScroll = Math.max(0, (docEl.scrollHeight || 0) - vh);
    const nearBottom = maxScroll > 0 && window.scrollY >= maxScroll - 80;

    const contactActive = nearBottom || (inqVis >= minActive && inqVis >= workVis);
    const workActive = !contactActive && workVis >= minActive && workVis >= aboutVis;
    const nextState = contactActive ? "contact" : workActive ? "work" : "none";

    if (nextState === lastActiveState) return;
    lastActiveState = nextState;

    if (pillNav) {
      pillNav.dataset.active = nextState;
    }
    if (navWork) {
      navWork.classList.toggle("is-active", workActive);
      if (workActive) navWork.setAttribute("aria-current", "location");
      else navWork.removeAttribute("aria-current");
    }
    if (navContact) {
      navContact.classList.toggle("is-active", contactActive);
      if (contactActive) navContact.setAttribute("aria-current", "location");
      else navContact.removeAttribute("aria-current");
    }
  };

  const scheduleNavSpy = () => {
    if (!navSpyRaf) navSpyRaf = requestAnimationFrame(syncNavSpy);
  };

  if (typeof IntersectionObserver !== "undefined") {
    const navSpyObserver = new IntersectionObserver(scheduleNavSpy, {
      threshold: [0, 0.25, 0.5, 0.85],
    });
    [aboutSec, workSec, inquirySec].forEach((sec) => {
      if (sec) navSpyObserver.observe(sec);
    });
  }

  if (window.__lenis) {
    window.__lenis.on("scroll", scheduleNavSpy);
  } else {
    window.addEventListener("scroll", scheduleNavSpy, { passive: true });
  }
  window.addEventListener("resize", scheduleNavSpy, { passive: true });
  syncNavSpy();

  document.querySelectorAll("[data-scroll-to]").forEach((a) => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      smoother ? smoother.scrollTo(target) : target.scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* ---------------------------------------------------------------------
   6. SOUND WAVE TOGGLE + AMBIENT AUDIO ENGINE (Web Audio Cyberpunk Synth)
   --------------------------------------------------------------------- */
function initSoundWave() {
  const btn = document.getElementById("sound-toggle");
  const pillNav = document.querySelector(".pill-nav");
  const labelEl = document.getElementById("sound-label");
  const bars = btn ? Array.from(btn.querySelectorAll(".soundwave__bar")) : [];
  const audio = document.getElementById("bg-audio");
  if (!btn || !bars.length) return;

  let isPlaying = false;
  let useSynthFallback = !audio || !audio.getAttribute("src");
  let triedRelativeAudio = false;
  let synth = null;

  // Build warm atmospheric Dark Cyberpunk Low-Pass Synth Chord & Sub-Pulse (Web Audio API)
  function ensureCyberSynth() {
    if (synth) return synth;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    // Warm resonant low-pass filter swept gently by a slow breathing LFO
    const lpFilter = ctx.createBiquadFilter();
    lpFilter.type = "lowpass";
    lpFilter.frequency.setValueAtTime(420, ctx.currentTime);
    lpFilter.Q.setValueAtTime(1.8, ctx.currentTime);

    const filterLfo = ctx.createOscillator();
    const filterLfoGain = ctx.createGain();
    filterLfo.type = "sine";
    filterLfo.frequency.setValueAtTime(0.11, ctx.currentTime);
    filterLfoGain.gain.setValueAtTime(180, ctx.currentTime);
    filterLfo.connect(filterLfoGain);
    filterLfoGain.connect(lpFilter.frequency);
    filterLfo.start();

    // Spacious stereo-style filtered echo tail
    const delay = ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.36, ctx.currentTime);
    const delayFb = ctx.createGain();
    delayFb.gain.setValueAtTime(0.28, ctx.currentTime);
    const delayTone = ctx.createBiquadFilter();
    delayTone.type = "lowpass";
    delayTone.frequency.setValueAtTime(900, ctx.currentTime);
    const wetGain = ctx.createGain();
    wetGain.gain.setValueAtTime(0.32, ctx.currentTime);

    lpFilter.connect(masterGain);
    lpFilter.connect(delay);
    delay.connect(delayTone);
    delayTone.connect(delayFb);
    delayFb.connect(delay);
    delayTone.connect(wetGain);
    wetGain.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Lush detuned Dm9 dark cyberpunk pad voicings + hypnotic sub-bass pulse
    const voices = [
      { freq: 73.42, type: "triangle", detune: 0, gain: 0.34, pulse: true }, // D2 sub
      { freq: 146.83, type: "sawtooth", detune: -5, gain: 0.14 },            // D3
      { freq: 146.83, type: "sawtooth", detune: 5, gain: 0.14 },
      { freq: 174.61, type: "sawtooth", detune: -4, gain: 0.11 },            // F3
      { freq: 220.0, type: "sawtooth", detune: 4, gain: 0.12 },              // A3
      { freq: 261.63, type: "triangle", detune: -3, gain: 0.11 },            // C4
      { freq: 329.63, type: "sawtooth", detune: 5, gain: 0.085 },            // E4
    ];

    const pulseLfo = ctx.createOscillator();
    const pulseDepth = ctx.createGain();
    pulseLfo.type = "sine";
    pulseLfo.frequency.setValueAtTime(1.5, ctx.currentTime);
    pulseDepth.gain.setValueAtTime(0.11, ctx.currentTime);
    pulseLfo.connect(pulseDepth);
    pulseLfo.start();

    voices.forEach((v) => {
      const osc = ctx.createOscillator();
      const vGain = ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(v.freq, ctx.currentTime);
      osc.detune.setValueAtTime(v.detune, ctx.currentTime);
      vGain.gain.setValueAtTime(v.gain, ctx.currentTime);
      if (v.pulse) pulseDepth.connect(vGain.gain);
      osc.connect(vGain);
      vGain.connect(lpFilter);
      osc.start();
    });

    synth = { ctx, masterGain };
    return synth;
  }

  function startSynthFadeIn() {
    const s = ensureCyberSynth();
    if (!s) return;
    if (s.ctx.state === "suspended") {
      s.ctx.resume().catch(() => {});
    }
    const now = s.ctx.currentTime;
    s.masterGain.gain.cancelScheduledValues(now);
    s.masterGain.gain.setValueAtTime(Math.max(0.0001, s.masterGain.gain.value), now);
    s.masterGain.gain.linearRampToValueAtTime(0.24, now + 0.85);
  }

  function stopSynthFadeOut() {
    if (!synth) return;
    const now = synth.ctx.currentTime;
    synth.masterGain.gain.cancelScheduledValues(now);
    synth.masterGain.gain.setTargetAtTime(0.0001, now, 0.08);
  }

  if (audio) {
    audio.loop = true;
    audio.addEventListener("error", () => {
      if (!triedRelativeAudio && audio.getAttribute("src")?.startsWith("/")) {
        triedRelativeAudio = true;
        audio.src = audio.getAttribute("src").slice(1);
        if (isPlaying) {
          audio.play().catch(() => {
            useSynthFallback = true;
            startSynthFadeIn();
          });
        }
        return;
      }
      useSynthFallback = true;
      if (isPlaying) startSynthFadeIn();
    });
  }

  function syncToggleUI(active) {
    btn.classList.toggle("is-playing", active);
    pillNav?.classList.toggle("is-playing", active);
    btn.setAttribute("aria-pressed", String(active));
    if (labelEl) labelEl.textContent = active ? "SND // ON" : "SND // OFF";
  }

  function setPlayingState(nextState) {
    isPlaying = nextState;
    syncToggleUI(isPlaying);

    if (isPlaying) {
      if (!useSynthFallback && audio) {
        gsap.killTweensOf(audio);
        audio.volume = 0;
        audio
          .play()
          .then(() => {
            if (!isPlaying) {
              audio.pause();
              return;
            }
            gsap.to(audio, { volume: 0.35, duration: 0.9, ease: "power2.out" });
          })
          .catch(() => {
            useSynthFallback = true;
            if (isPlaying) startSynthFadeIn();
          });
      } else {
        startSynthFadeIn();
      }
    } else {
      if (audio && !audio.paused) {
        gsap.killTweensOf(audio);
        gsap.to(audio, {
          volume: 0,
          duration: 0.32,
          ease: "power2.out",
          onComplete: () => {
            if (!isPlaying) audio.pause();
          },
        });
      }
      stopSynthFadeOut();
    }
  }

  btn.addEventListener("click", () => {
    setPlayingState(!isPlaying);
  });

  // GPU-composited 11-bar equalizer (transform: scaleY, sleeps completely at SND // OFF)
  const restHeights = [6, 7.5, 9, 7, 10.5, 12, 10, 7.5, 9, 7, 6];
  const barProfile = [0.38, 0.62, 0.85, 0.56, 0.96, 1.0, 0.88, 0.64, 0.92, 0.58, 0.36];
  let curEnergy = 0;
  let barsAtRest = true;

  gsap.ticker.add((time) => {
    if (!isPlaying && curEnergy < 0.004) {
      if (!barsAtRest) {
        for (let i = 0; i < bars.length; i++) {
          bars[i].style.transform = "";
        }
        curEnergy = 0;
        barsAtRest = true;
      }
      return;
    }

    barsAtRest = false;
    const targetEnergy = isPlaying ? 1 : 0;
    curEnergy += (targetEnergy - curEnergy) * 0.1;

    for (let i = 0; i < bars.length; i++) {
      const restH = restHeights[i % restHeights.length];
      const weight = barProfile[i % barProfile.length];
      const w1 = 0.5 + 0.5 * Math.sin(time * 6.4 + i * 0.78);
      const w2 = 0.5 + 0.5 * Math.cos(time * 4.3 - i * 1.15);
      const activeH = 4 + (0.28 + 0.72 * (w1 * 0.62 + w2 * 0.38)) * weight * 18.5;
      const h = restH + (activeH - restH) * curEnergy;
      bars[i].style.transform = `scaleY(${(h / restH).toFixed(3)})`;
    }
  });
}

/* ---------------------------------------------------------------------
   HERO 3D TRANSLUCENT IRIDESCENT HOLO-GLASS COMMUNICATOR SLAB
   --------------------------------------------------------------------- */
function initDirectorCall() {
  const widget = document.getElementById("director-call");
  const phoneRig = document.getElementById("flip-phone-rig");
  const incomingView = document.getElementById("call-view-incoming");
  const activeView = document.getElementById("call-view-active");
  const answerBtn = document.getElementById("call-answer-btn");
  const dismissBtn = document.getElementById("call-dismiss-btn");
  const endBtn = document.getElementById("call-end-btn");
  const recallBtn = document.getElementById("call-recall-btn");
  const muteBtn = document.getElementById("call-mute-btn");
  const timerEl = document.getElementById("call-timer");
  const callScreen = document.getElementById("director-call-screen");
  const callVideo = document.getElementById("director-call-video");
  const streamStatusEl = document.getElementById("call-stream-status");

  if (!widget) return;

  // Smooth interactive 3D pointer parallax on the floating HUD communicator
  if (phoneRig && finePointer && !reduceMotion) {
    const heroSec = document.getElementById("hero");
    if (heroSec) {
      heroSec.addEventListener(
        "pointermove",
        (e) => {
          const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
          const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
          phoneRig.style.setProperty("--fp-ry", `${(nx * 13).toFixed(2)}deg`);
          phoneRig.style.setProperty("--fp-rx", `${(-ny * 9).toFixed(2)}deg`);
        },
        { passive: true }
      );
      heroSec.addEventListener("pointerleave", () => {
        phoneRig.style.setProperty("--fp-ry", "0deg");
        phoneRig.style.setProperty("--fp-rx", "0deg");
      });
    }
  }

  let timerInterval = null;
  let elapsedSec = 0;
  let callMuted = false;
  let usingVideoFallback = false;
  let triedRelativeCallSrc = false;

  function formatTime(sec) {
    const whole = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(whole / 60)).padStart(2, "0");
    const s = String(whole % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function stopCallTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startCallTimer() {
    stopCallTimer();
    elapsedSec = 0;
    if (timerEl) timerEl.textContent = formatTime(0);
    timerInterval = setInterval(() => {
      if (callVideo && !usingVideoFallback && !callVideo.paused) {
        if (timerEl) timerEl.textContent = formatTime(callVideo.currentTime || 0);
        return;
      }
      elapsedSec += 1;
      if (timerEl) timerEl.textContent = formatTime(elapsedSec);
    }, 1000);
  }

  function stopCallVideo() {
    if (!callVideo) return;
    callVideo.pause();
    try {
      callVideo.currentTime = 0;
    } catch (_) {}
  }

  function syncMuteUI(isMuted) {
    callMuted = isMuted;
    if (callVideo) {
      callVideo.muted = isMuted;
    }
    if (muteBtn) {
      muteBtn.classList.toggle("is-muted", isMuted);
      muteBtn.setAttribute("aria-pressed", isMuted ? "true" : "false");
    }
    if (callScreen) {
      callScreen.classList.toggle("is-call-muted", isMuted);
    }
    if (streamStatusEl) {
      streamStatusEl.textContent = isMuted ? "AUDIO_STREAM: MUTED" : "AUDIO_STREAM: ACTIVE";
    }
  }

  function setWidgetState(nextState) {
    widget.dataset.state = nextState;
    if (incomingView) incomingView.setAttribute("aria-hidden", nextState !== "incoming" ? "true" : "false");
    if (activeView) activeView.setAttribute("aria-hidden", nextState !== "active" ? "true" : "false");
    if (recallBtn) recallBtn.setAttribute("aria-hidden", nextState !== "collapsed" ? "true" : "false");
  }

  function startActiveCall() {
    usingVideoFallback = false;
    callScreen?.classList.remove("is-video-fallback");
    setWidgetState("active");
    syncMuteUI(false);
    startCallTimer();

    if (!callVideo) {
      usingVideoFallback = true;
      callScreen?.classList.add("is-video-fallback");
      return;
    }

    callVideo.loop = false;
    callVideo.muted = false;
    callVideo.volume = 1;
    try {
      if (callVideo.currentTime > 0.04) {
        callVideo.currentTime = 0;
      }
    } catch (_) {}

    const playPromise = callVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        if (!callVideo.muted) {
          syncMuteUI(true);
          callVideo.play().catch(() => {
            usingVideoFallback = true;
            callScreen?.classList.add("is-video-fallback");
          });
        }
      });
    }
  }

  function collapseToRecall() {
    stopCallTimer();
    stopCallVideo();
    syncMuteUI(false);
    setWidgetState("collapsed");
  }

  if (callVideo) {
    callVideo.addEventListener("timeupdate", () => {
      if (widget.dataset.state !== "active" || usingVideoFallback) return;
      if (timerEl) timerEl.textContent = formatTime(callVideo.currentTime || 0);
    });

    callVideo.addEventListener("ended", () => {
      if (widget.dataset.state === "active") {
        collapseToRecall();
      }
    });

    callVideo.addEventListener("error", () => {
      const rawSrc = callVideo.getAttribute("src") || "";
      if (!triedRelativeCallSrc && rawSrc.startsWith("/")) {
        triedRelativeCallSrc = true;
        callVideo.src = rawSrc.slice(1);
        if (widget.dataset.state === "active") {
          callVideo.play().catch(() => {
            usingVideoFallback = true;
            callScreen?.classList.add("is-video-fallback");
          });
        }
        return;
      }
      usingVideoFallback = true;
      callScreen?.classList.add("is-video-fallback");
    });
  }

  // Expose auto-collapse hook for Hero scroll-exit cleanup past 25%
  window.__collapseDirectorCall = collapseToRecall;

  if (answerBtn) answerBtn.addEventListener("click", startActiveCall);
  if (dismissBtn) dismissBtn.addEventListener("click", collapseToRecall);
  if (endBtn) endBtn.addEventListener("click", collapseToRecall);
  if (recallBtn) recallBtn.addEventListener("click", startActiveCall);

  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      syncMuteUI(!callMuted);
    });
  }
}

/* ---------------------------------------------------------------------
   MOBILE-ONLY WORK TOUCH CAROUSEL (<= 768px) & iOS RESIZE REFRESH
   Zero effect on desktop (> 768px).
   --------------------------------------------------------------------- */
function initMobileWorkCarousel() {
  const track = document.getElementById("crt-wall");
  const prevBtn = document.getElementById("work-prev-btn");
  const nextBtn = document.getElementById("work-next-btn");
  const dotsWrap = document.getElementById("work-mobile-dots");
  if (!track || !prevBtn || !nextBtn || !dotsWrap) return;

  const cards = Array.from(track.querySelectorAll(".card-reveal"));
  const dots = Array.from(dotsWrap.querySelectorAll(".work-mobile-nav__dot"));
  if (!cards.length) return;

  const mobileMq = window.matchMedia("(max-width: 768px)");
  let activeIdx = Math.min(2, cards.length - 1);
  let scrollRaf = 0;

  const setActiveDot = (idx) => {
    activeIdx = Math.max(0, Math.min(cards.length - 1, idx));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === activeIdx));
  };

  const scrollToCard = (idx, smooth = true) => {
    if (!mobileMq.matches) return;
    const clamped = ((idx % cards.length) + cards.length) % cards.length;
    const card = cards[clamped];
    if (!card) return;
    const targetLeft = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: smooth && !reduceMotion ? "smooth" : "auto",
    });
    setActiveDot(clamped);
  };

  const syncFromScroll = () => {
    scrollRaf = 0;
    if (!mobileMq.matches) return;
    const centerX = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = activeIdx;
    let bestDist = Infinity;
    for (let i = 0; i < cards.length; i++) {
      const cardCenter = cards[i].offsetLeft + cards[i].offsetWidth / 2;
      const dist = Math.abs(cardCenter - centerX);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    setActiveDot(bestIdx);
  };

  track.addEventListener(
    "scroll",
    () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(syncFromScroll);
    },
    { passive: true }
  );

  prevBtn.addEventListener("click", () => scrollToCard(activeIdx - 1, true));
  nextBtn.addEventListener("click", () => scrollToCard(activeIdx + 1, true));

  // Center featured card (CH // 01) on initial mobile entry
  if (mobileMq.matches) {
    requestAnimationFrame(() => scrollToCard(activeIdx, false));
  }
}

/* ---------------------------------------------------------------------
   BOOT — order matters: smoother → sections → nav & audio
   --------------------------------------------------------------------- */
window.addEventListener("DOMContentLoaded", () => {
  const smoother = initSmoother();
  initHero();
  initDirectorCall();
  initAbout();
  initWork();
  initMobileWorkCarousel();
  initInquiry();
  initSectionDepthTransitions();
  initHud(smoother);
  initSoundWave();

  // Recalculate all ScrollTriggers once images, web fonts, or mobile orientation/viewport settle
  window.addEventListener("load", () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  let resizeRefreshTimer = 0;
  let lastRefreshWidth = window.innerWidth;
  const scheduleScrollRefresh = () => {
    clearTimeout(resizeRefreshTimer);
    resizeRefreshTimer = setTimeout(() => ScrollTrigger.refresh(), 180);
  };
  window.addEventListener("orientationchange", scheduleScrollRefresh, { passive: true });
  window.addEventListener(
    "resize",
    () => {
      if (Math.abs(window.innerWidth - lastRefreshWidth) > 20) {
        lastRefreshWidth = window.innerWidth;
        scheduleScrollRefresh();
      }
    },
    { passive: true }
  );
});
