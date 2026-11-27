/* ============================================================================
   VIDEO EDITOR PORTFOLIO — VANILLA JAVASCRIPT
   100% static & GitHub Pages compatible (zero dependencies or build steps).
   ============================================================================ */

(() => {
  "use strict";

  // --------------------------------------------------------------------------
  // DOM References
  // --------------------------------------------------------------------------
  const siteHeader = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = primaryNav ? primaryNav.querySelectorAll("a") : [];

  const filterButtons = document.querySelectorAll(".filter-btn");
  const clipCards = document.querySelectorAll(".clip-card");
  const clipsEmpty = document.getElementById("clips-empty");

  const videoTriggers = document.querySelectorAll(".js-video-trigger");
  const videoModal = document.getElementById("video-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  const modalStage = document.getElementById("modal-stage");
  const modalTitle = document.getElementById("modal-title");
  const modalCategory = document.getElementById("modal-category");
  const modalAspect = document.getElementById("modal-aspect");
  const modalDuration = document.getElementById("modal-duration");
  const modalRole = document.getElementById("modal-role");
  const modalHint = document.getElementById("modal-hint");

  const copyEmailBtn = document.getElementById("copy-email-btn");
  const socialHandleLink = document.getElementById("social-handle-link");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const toastEl = document.getElementById("toast");

  let lastTriggerEl = null;
  let activeDemoController = null;
  let toastTimer = null;

  // --------------------------------------------------------------------------
  // Toast Helper
  // --------------------------------------------------------------------------
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // --------------------------------------------------------------------------
  // Clipboard Helper (works on HTTPS & local file:// previews)
  // --------------------------------------------------------------------------
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    const tempInput = document.createElement("textarea");
    tempInput.value = text;
    tempInput.setAttribute("readonly", "");
    tempInput.style.position = "fixed";
    tempInput.style.left = "-9999px";
    document.body.appendChild(tempInput);
    tempInput.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    document.body.removeChild(tempInput);
    return copied;
  }

  // --------------------------------------------------------------------------
  // Header Scroll & Mobile Navigation
  // --------------------------------------------------------------------------
  function updateHeaderState() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 16);
  }

  function setMobileMenuOpen(isOpen) {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    primaryNav.classList.toggle("is-open", isOpen);
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!currentlyOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setMobileMenuOpen(false);
      });
    });
  }

  // --------------------------------------------------------------------------
  // Sample Clips Filter Logic
  // --------------------------------------------------------------------------
  function updateCategoryCounts() {
    const counts = { all: clipCards.length };
    clipCards.forEach((card) => {
      const cat = card.dataset.category || "";
      counts[cat] = (counts[cat] || 0) + 1;
    });

    document.querySelectorAll(".filter-count").forEach((badge) => {
      const key = badge.dataset.count;
      if (key && key in counts) {
        badge.textContent = String(counts[key]);
      } else {
        badge.textContent = "0";
      }
    });
  }

  function applyClipFilter(category) {
    let visibleCount = 0;

    clipCards.forEach((card) => {
      const matches = category === "all" || card.dataset.category === category;
      card.classList.toggle("is-filtered-out", !matches);
      if (matches) visibleCount += 1;
    });

    if (clipsEmpty) {
      clipsEmpty.classList.toggle("hidden", visibleCount > 0);
    }

    filterButtons.forEach((btn) => {
      const active = btn.dataset.filter === category;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  updateCategoryCounts();

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filterValue = btn.dataset.filter || "all";
      applyClipFilter(filterValue);
    });
  });

  // --------------------------------------------------------------------------
  // URL Conversion for YouTube / Vimeo Embeds
  // --------------------------------------------------------------------------
  function normalizeEmbedUrl(rawUrl) {
    if (!rawUrl) return "";

    try {
      const parsed = new URL(rawUrl, window.location.href);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        return "";
      }

      const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

      // Standard YouTube watch, youtu.be short links, and Shorts
      if (host === "youtube.com" || host === "m.youtube.com") {
        if (parsed.pathname.startsWith("/embed/")) {
          return parsed.href;
        }
        if (parsed.pathname === "/watch") {
          const videoId = parsed.searchParams.get("v");
          if (videoId) return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
        }
        if (parsed.pathname.startsWith("/shorts/")) {
          const id = parsed.pathname.split("/")[2];
          if (id) return `https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
        }
      }

      if (host === "youtu.be") {
        const id = parsed.pathname.slice(1).split("/")[0];
        if (id) return `https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      }

      // Vimeo standard links
      if (host === "vimeo.com") {
        const id = parsed.pathname.split("/").filter(Boolean)[0];
        if (id && /^\d+$/.test(id)) {
          return `https://player.vimeo.com/video/${id}?autoplay=1`;
        }
      }

      return parsed.href;
    } catch {
      return "";
    }
  }

  // --------------------------------------------------------------------------
  // Interactive Studio Demo Canvas Player (for [SAMPLE] placeholders)
  // --------------------------------------------------------------------------
  function parseDurationToSeconds(label) {
    const parts = String(label || "0:35")
      .split(":")
      .map((n) => Number(n));
    if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
      return Math.max(10, parts[0] * 60 + parts[1]);
    }
    return 35;
  }

  function formatTimecode(seconds) {
    const totalFrames = Math.floor(seconds * 24);
    const frames = totalFrames % 24;
    const totalSecs = Math.floor(seconds);
    const secs = totalSecs % 60;
    const mins = Math.floor(totalSecs / 60) % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return `00:${pad(mins)}:${pad(secs)}:${pad(frames)}`;
  }

  function createDemoPlayer(container, options) {
    const durationSec = parseDurationToSeconds(options.duration);
    const demoMode = options.demoMode || "showreel";
    const clipTitle = options.title || "[SAMPLE] Video Preview";

    const wrapper = document.createElement("div");
    wrapper.className = "demo-player";

    const canvas = document.createElement("canvas");
    canvas.className = "demo-canvas";
    canvas.setAttribute("aria-label", `${clipTitle} interactive studio preview`);

    const controls = document.createElement("div");
    controls.className = "demo-controls";

    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "demo-play-btn";
    playBtn.setAttribute("aria-label", "Pause preview");

    const scrubber = document.createElement("input");
    scrubber.type = "range";
    scrubber.className = "demo-scrubber";
    scrubber.min = "0";
    scrubber.max = String(durationSec);
    scrubber.step = "0.05";
    scrubber.value = "0";
    scrubber.setAttribute("aria-label", "Seek preview timeline");

    const timecodeEl = document.createElement("span");
    timecodeEl.className = "demo-timecode mono";

    controls.appendChild(playBtn);
    controls.appendChild(scrubber);
    controls.appendChild(timecodeEl);
    wrapper.appendChild(canvas);
    wrapper.appendChild(controls);
    container.appendChild(wrapper);

    const ctx = canvas.getContext("2d");
    let currentTime = 0;
    let isPlaying = true;
    let lastTimestamp = performance.now();
    let rafId = null;

    function updatePlayButtonIcon() {
      playBtn.setAttribute("aria-label", isPlaying ? "Pause preview" : "Play preview");
      playBtn.innerHTML = isPlaying
        ? '<svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="5" y="4" width="3.5" height="12" rx="1"/><rect x="11.5" y="4" width="3.5" height="12" rx="1"/></svg>'
        : '<svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M6.5 4.8a1 1 0 0 1 1.5-.86l8 5.2a1 1 0 0 1 0 1.72l-8 5.2a1 1 0 0 1-1.5-.86V4.8Z"/></svg>';
    }

    function syncCanvasSize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      return { width: rect.width, height: rect.height, dpr };
    }

    function drawFrame(timeSec) {
      if (!ctx) return;
      const { width, height, dpr } = syncCanvasSize();
      if (width < 10 || height < 10) return;

      ctx.save();
      ctx.scale(dpr, dpr);

      const progress = Math.min(1, timeSec / durationSec);
      const beat = (timeSec * 2) % 1;
      const pulse = Math.pow(1 - beat, 2);

      // Base studio background
      const grad = ctx.createLinearGradient(0, 0, width, height);
      if (demoMode === "travel") {
        grad.addColorStop(0, "#0b1524");
        grad.addColorStop(0.55, "#152638");
        grad.addColorStop(1, "#352113");
      } else if (demoMode === "reel") {
        grad.addColorStop(0, "#120c11");
        grad.addColorStop(0.5, "#151926");
        grad.addColorStop(1, "#090a0e");
      } else if (demoMode === "vlog") {
        grad.addColorStop(0, "#0b1018");
        grad.addColorStop(1, "#121a28");
      } else {
        grad.addColorStop(0, "#090b10");
        grad.addColorStop(0.5, "#131722");
        grad.addColorStop(1, "#08090d");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Ambient animated glow
      const glowX = width * (0.5 + Math.sin(timeSec * 0.7) * 0.14);
      const glowY = height * (0.45 + Math.cos(timeSec * 0.5) * 0.08);
      const glow = ctx.createRadialGradient(glowX, glowY, 10, glowX, glowY, width * 0.55);
      glow.addColorStop(0, demoMode === "vlog" ? "rgba(45, 212, 191, 0.24)" : "rgba(242, 169, 59, 0.25)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Mode-specific visual storytelling layer
      if (demoMode === "travel") {
        // Color-Grade Split Sweep (RAW LOG vs Graded Teal & Amber)
        const splitX = width * (0.18 + 0.64 * (0.5 + 0.5 * Math.sin(timeSec * 0.9)));

        // Layered mountains
        ctx.fillStyle = "#101b29";
        ctx.beginPath();
        ctx.moveTo(0, height * 0.72);
        ctx.lineTo(width * 0.22, height * 0.48);
        ctx.lineTo(width * 0.44, height * 0.62);
        ctx.lineTo(width * 0.68, height * 0.4);
        ctx.lineTo(width, height * 0.6);
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        ctx.fill();

        // Desaturated LOG left side mask
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, splitX, height);
        ctx.clip();
        ctx.fillStyle = "rgba(180, 190, 200, 0.18)";
        ctx.fillRect(0, 0, splitX, height);
        ctx.restore();

        // Wipe divider
        ctx.strokeStyle = "#f2a93b";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(splitX, 36);
        ctx.lineTo(splitX, height - 36);
        ctx.stroke();

        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillStyle = "#a4abbd";
        ctx.fillText("RAW LOG", Math.max(20, splitX - 64), 54);
        ctx.fillStyle = "#f2a93b";
        ctx.fillText("COLOR GRADED", Math.min(width - 102, splitX + 12), 54);
      } else if (demoMode === "reel") {
        // Kinetic vertical beat cuts + dynamic caption pop
        const captions = ["HOOK FRAME // 0.3s", "BEAT SYNC CUT", "SPEED RAMP + SFX", "RETENTION LOCK"];
        const captionIndex = Math.floor(timeSec / 1.8) % captions.length;

        ctx.strokeStyle = `rgba(242, 169, 59, ${0.22 + pulse * 0.45})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(width / 2, height * 0.42, 48 + pulse * 24, 0, Math.PI * 2);
        ctx.stroke();

        // Kinetic caption pill (safe rounded rect across all browsers)
        const pillW = Math.min(width - 36, 230);
        const pillX = (width - pillW) / 2;
        const pillY = height * 0.64 - pulse * 5;
        const pillH = 38;
        const radius = 8;
        ctx.fillStyle = "#f2a93b";
        ctx.beginPath();
        ctx.moveTo(pillX + radius, pillY);
        ctx.lineTo(pillX + pillW - radius, pillY);
        ctx.quadraticCurveTo(pillX + pillW, pillY, pillX + pillW, pillY + radius);
        ctx.lineTo(pillX + pillW, pillY + pillH - radius);
        ctx.quadraticCurveTo(pillX + pillW, pillY + pillH, pillX + pillW - radius, pillY + pillH);
        ctx.lineTo(pillX + radius, pillY + pillH);
        ctx.quadraticCurveTo(pillX, pillY + pillH, pillX, pillY + pillH - radius);
        ctx.lineTo(pillX, pillY + radius);
        ctx.quadraticCurveTo(pillX, pillY, pillX + radius, pillY);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#08090d";
        ctx.font = '800 13px "Outfit", sans-serif';
        ctx.textAlign = "center";
        ctx.fillText(captions[captionIndex], width / 2, pillY + 24);
        ctx.textAlign = "left";
      } else if (demoMode === "vlog") {
        // Talking-head frame + animated B-roll inset
        const bRollActive = Math.floor(timeSec / 2.5) % 2 === 1;
        ctx.strokeStyle = "rgba(45, 212, 191, 0.45)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(width * 0.1, height * 0.18, width * 0.52, height * 0.54);

        ctx.fillStyle = bRollActive ? "rgba(242, 169, 59, 0.2)" : "rgba(45, 212, 191, 0.12)";
        ctx.fillRect(width * 0.54, height * 0.24, width * 0.34, height * 0.34);
        ctx.strokeStyle = "#f2a93b";
        ctx.strokeRect(width * 0.54, height * 0.24, width * 0.34, height * 0.34);

        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillStyle = "#2dd4bf";
        ctx.fillText("A-CAM // DIALOGUE CLEANED", width * 0.12, height * 0.24);
        ctx.fillStyle = "#f2a93b";
        ctx.fillText(bRollActive ? "B-ROLL ACTIVE" : "B-ROLL STANDBY", width * 0.56, height * 0.31);
      } else {
        // Showreel & Promo kinetic grid + focal aperture
        ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = 1;
        ctx.strokeRect(24, 24, width - 48, height - 48);

        ctx.save();
        ctx.translate(width / 2, height * 0.45);
        ctx.rotate(timeSec * 0.35);
        ctx.strokeStyle = `rgba(242, 169, 59, ${0.35 + pulse * 0.35})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, Math.min(width, height) * 0.18, 0, Math.PI * 1.4);
        ctx.stroke();
        ctx.restore();

        // Lower-third motion title bar
        const slideIn = Math.min(1, ((timeSec % 4) * 1.6));
        ctx.fillStyle = "rgba(242, 169, 59, 0.9)";
        ctx.fillRect(36, height * 0.68, 4, 34);
        ctx.fillStyle = "#f4f5f8";
        ctx.font = '700 16px "Outfit", sans-serif';
        ctx.fillText(clipTitle, 52 + (1 - slideIn) * 18, height * 0.68 + 15);
        ctx.fillStyle = "#a4abbd";
        ctx.font = '500 11px "JetBrains Mono", monospace';
        ctx.fillText("SAMPLE STUDIO PREVIEW // 24 FPS", 52, height * 0.68 + 32);
      }

      // Audio Waveform Strip along bottom of canvas
      const barCount = Math.max(18, Math.floor((width - 64) / 10));
      const barStartX = (width - barCount * 10) / 2;
      for (let i = 0; i < barCount; i += 1) {
        const wave = Math.abs(Math.sin(timeSec * 5 + i * 0.45) * Math.cos(i * 0.25 + timeSec));
        const barH = 4 + wave * 24;
        const passed = i / barCount <= progress;
        ctx.fillStyle = passed ? "#f2a93b" : "rgba(255, 255, 255, 0.2)";
        ctx.fillRect(barStartX + i * 10, height - 22 - barH, 5, barH);
      }

      // Top HUD metadata
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(28, 22, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#f4f5f8";
      ctx.fillText("[SAMPLE] STUDIO PLAYBACK", 38, 26);

      const tcText = formatTimecode(timeSec);
      ctx.textAlign = "right";
      ctx.fillStyle = "#f2a93b";
      ctx.fillText(tcText, width - 24, 26);
      ctx.textAlign = "left";

      ctx.restore();
    }

    function updateUiState() {
      scrubber.value = String(currentTime);
      timecodeEl.textContent = `${formatTimecode(currentTime)} / ${options.duration || "0:35"}`;
    }

    function tick(now) {
      const dt = Math.min(0.1, (now - lastTimestamp) / 1000);
      lastTimestamp = now;

      if (isPlaying) {
        currentTime += dt;
        if (currentTime >= durationSec) {
          currentTime = 0;
        }
      }

      updateUiState();
      drawFrame(currentTime);
      rafId = window.requestAnimationFrame(tick);
    }

    playBtn.addEventListener("click", () => {
      isPlaying = !isPlaying;
      lastTimestamp = performance.now();
      updatePlayButtonIcon();
    });

    scrubber.addEventListener("input", () => {
      currentTime = Number(scrubber.value) || 0;
      updateUiState();
      drawFrame(currentTime);
    });

    updatePlayButtonIcon();
    updateUiState();
    rafId = window.requestAnimationFrame(tick);

    return {
      destroy() {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
    };
  }

  // --------------------------------------------------------------------------
  // Modal Open / Close Logic
  // --------------------------------------------------------------------------
  function clearModalStage() {
    if (activeDemoController) {
      activeDemoController.destroy();
      activeDemoController = null;
    }
    if (modalStage) {
      modalStage.innerHTML = "";
    }
  }

  function openVideoModal(trigger) {
    if (!videoModal || !modalStage) return;

    lastTriggerEl = trigger;
    clearModalStage();

    const title = trigger.dataset.clipTitle || "[SAMPLE] Video Preview";
    const category = trigger.dataset.clipCategory || "Edit";
    const duration = trigger.dataset.clipDuration || "0:30";
    const aspect = trigger.dataset.clipAspect === "9:16" ? "9:16" : "16:9";
    const role = trigger.dataset.clipRole || "";
    const videoType = trigger.dataset.videoType || "demo";
    const videoSrc = (trigger.dataset.videoSrc || "").trim();
    const demoMode = trigger.dataset.demoMode || "showreel";

    modalTitle.textContent = title;
    modalCategory.textContent = category;
    modalAspect.textContent = aspect;
    modalDuration.textContent = duration;
    modalRole.textContent = role;
    modalStage.dataset.aspect = aspect;

    if (videoType === "embed" && videoSrc) {
      const embedUrl = normalizeEmbedUrl(videoSrc);
      if (embedUrl) {
        const iframe = document.createElement("iframe");
        iframe.src = embedUrl;
        iframe.title = title;
        iframe.allow =
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        modalStage.appendChild(iframe);
        modalHint.textContent = "Embedded stream player";
      } else {
        activeDemoController = createDemoPlayer(modalStage, { title, duration, demoMode });
        modalHint.textContent = "[SAMPLE PREVIEW] Invalid embed URL — showing demo player.";
      }
    } else if (videoType === "mp4" && videoSrc) {
      const video = document.createElement("video");
      video.src = videoSrc;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = "metadata";
      modalStage.appendChild(video);
      modalHint.textContent = "Local MP4 playback";
    } else {
      activeDemoController = createDemoPlayer(modalStage, { title, duration, demoMode });
      modalHint.textContent =
        '[SAMPLE PREVIEW] Swap data-video-type to "embed" or "mp4" in index.html.';
    }

    videoModal.hidden = false;
    document.body.classList.add("modal-open");
    modalClose.focus();
  }

  function closeVideoModal() {
    if (!videoModal || videoModal.hidden) return;
    clearModalStage();
    videoModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  videoTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openVideoModal(trigger));
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeVideoModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", closeVideoModal);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (videoModal && !videoModal.hidden) {
        closeVideoModal();
      } else if (primaryNav && primaryNav.classList.contains("is-open")) {
        setMobileMenuOpen(false);
        navToggle.focus();
      }
    }
  });

  // --------------------------------------------------------------------------
  // Direct Copy Email Button
  // --------------------------------------------------------------------------
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.copy || "renz.cadua.edits@example.com";
      const ok = await copyText(email);
      if (ok) {
        const original = copyEmailBtn.textContent;
        copyEmailBtn.textContent = "Copied!";
        showToast(`Copied ${email}`);
        window.setTimeout(() => {
          copyEmailBtn.textContent = original;
        }, 1800);
      } else {
        showToast("Select and copy the email manually.");
      }
    });
  }

  if (socialHandleLink) {
    socialHandleLink.addEventListener("click", (event) => {
      if (socialHandleLink.getAttribute("href") === "#contact") {
        event.preventDefault();
        showToast("Sample handle — replace href in index.html with your real social link.");
      }
    });
  }

  // --------------------------------------------------------------------------
  // Static-Compatible Contact Form Handler
  // --------------------------------------------------------------------------
  function renderFormStatus(isError, headingText, extraNode) {
    if (!formStatus) return;
    formStatus.innerHTML = "";
    formStatus.classList.remove("hidden", "is-error");
    if (isError) {
      formStatus.classList.add("is-error");
    }

    const msg = document.createElement("div");
    msg.textContent = headingText;
    formStatus.appendChild(msg);

    if (extraNode) {
      formStatus.appendChild(extraNode);
    }
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const name = (document.getElementById("client-name")?.value || "").trim();
      const email = (document.getElementById("client-email")?.value || "").trim();
      const projectType = document.getElementById("project-type")?.value || "Video Editing";
      const message = (document.getElementById("project-message")?.value || "").trim();

      if (!name || !email || !message) {
        renderFormStatus(true, "Please fill in your name, email address, and project details.");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        renderFormStatus(true, "Please enter a valid email address.");
        return;
      }

      const endpoint = (contactForm.dataset.formEndpoint || "").trim();
      const recipient = (contactForm.dataset.recipientEmail || "renz.cadua.edits@example.com").trim();
      const submitBtn = document.getElementById("form-submit-btn");

      // Option 1: Static Form Endpoint (e.g. Formspree) is configured
      if (endpoint) {
        if (submitBtn) submitBtn.disabled = true;
        try {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ name, email, projectType, message }),
          });

          if (response.ok) {
            renderFormStatus(false, "Thanks! Your project brief has been sent.");
            contactForm.reset();
          } else {
            renderFormStatus(
              true,
              "Could not submit the form automatically. Please email directly instead."
            );
          }
        } catch {
          renderFormStatus(
            true,
            "Network error while sending. Please email directly or try again."
          );
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
        return;
      }

      // Option 2: Default Static Mode (no backend configured yet) -> mailto + copy brief
      const subject = `Video Edit Inquiry (${projectType}) — ${name}`;
      const formattedBrief = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Project Format: ${projectType}`,
        "",
        "Project Details:",
        message,
      ].join("\n");

      const mailtoHref = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(formattedBrief)}`;

      const actions = document.createElement("div");
      actions.className = "form-status-actions";

      const mailLink = document.createElement("a");
      mailLink.href = mailtoHref;
      mailLink.className = "form-status-link";
      mailLink.textContent = "Open in Email App";

      const copyBriefBtn = document.createElement("button");
      copyBriefBtn.type = "button";
      copyBriefBtn.className = "form-status-copy";
      copyBriefBtn.textContent = "Copy Project Brief";
      copyBriefBtn.addEventListener("click", async () => {
        const copied = await copyText(formattedBrief);
        if (copied) showToast("Project brief copied to clipboard!");
      });

      actions.appendChild(mailLink);
      actions.appendChild(copyBriefBtn);

      renderFormStatus(
        false,
        `Brief prepared for ${recipient} (static template mode — connect a Formspree URL in index.html for 1-click sending).`,
        actions
      );
    });
  }
})();
