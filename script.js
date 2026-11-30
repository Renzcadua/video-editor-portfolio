/* ============================================================================
   VIDEO EDITOR PORTFOLIO — VANILLA JAVASCRIPT
   100% static & GitHub Pages compatible (zero dependencies or build steps).
   ============================================================================ */

(() => {
  "use strict";

  // --------------------------------------------------------------------------
  // Portfolio Video Catalog (Synced with Google Drive: Portfolio Videos)
  // EDIT HERE: Add, reorder, or set featured: true on any clip below.
  // --------------------------------------------------------------------------
  const DRIVE_CLIPS = [
    // --- A.I VIDEOS (9) ---
    {
      id: "1rxmuQ3GQAyMBjxfnO2I8KYnMJEMeBKiC",
      title: "Honeybalm Winter Crack AI HUD",
      category: "ai",
      categoryLabel: "AI Ads",
      duration: "0:30",
      aspect: "9:16",
      role: "Stylized AI hook with gamified health-bar HUD & punchy SFX",
      stack: "AI Workflow • After Effects",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: true,
    },
    {
      id: "11mP-zmIqyKVHFeTyAIElCxHpx_wpQuRX",
      title: "Honeybalm TOF Dry Lips AI Hook",
      category: "ai",
      categoryLabel: "AI Ads",
      duration: "0:54",
      aspect: "9:16",
      role: "Top-of-funnel AI/UGC dry-lips hook ad & retention pacing",
      stack: "AI Workflow • Premiere Pro",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: true,
    },
    {
      id: "1hoC2wxuzbzPmfeObp4lhb-oZYI2RWH12",
      title: "Honeybalm Popcorn AI Promo #1",
      category: "ai",
      categoryLabel: "AI Ads",
      duration: "0:09",
      aspect: "9:16",
      role: "AI product promo with bold kinetic popcorn stand hook",
      stack: "AI Workflow • CapCut",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: false,
    },
    {
      id: "1ZMGYZVjKHC8lm722cra5KEeuHxtm1Fk0",
      title: "Honeybalm Popcorn AI Promo #2",
      category: "ai",
      categoryLabel: "AI Ads",
      duration: "0:10",
      aspect: "9:16",
      role: "Animated popping kernels & bold flavor title reveal",
      stack: "AI Workflow • Motion Text",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: false,
    },
    {
      id: "19CkvxFZ-rU-hd_39kzsxjcgPHWYKDpyC",
      title: "Honeybalm Popcorn AI Macro Hook",
      category: "ai",
      categoryLabel: "AI Ads",
      duration: "0:17",
      aspect: "9:16",
      role: "Macro visual close-up hook & AI product pacing",
      stack: "AI Workflow • Premiere Pro",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: false,
    },
    {
      id: "1oLU4QpyIdW3BUOyX2RzK0Gvt8Vopx5IF",
      title: "Honeybalm Cinema Scene AI",
      category: "ai",
      categoryLabel: "AI Ads",
      duration: "0:10",
      aspect: "9:16",
      role: "AI-generated movie-theater narrative product opener",
      stack: "AI Workflow • Color Grade",
      fallbackThumb: "./assets/thumb-travel.svg",
      featured: false,
    },
    {
      id: "1W1y38o0vQbbHZxrMxRnqmACtWVFdSG_8",
      title: "UGC Festival V2 (AI Enhanced)",
      category: "ai",
      categoryLabel: "AI Ads",
      duration: "0:46",
      aspect: "9:16",
      role: "AI-enhanced outdoor festival presenter ad & dynamic cuts",
      stack: "AI Workflow • CapCut",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: false,
    },
    {
      id: "1P-knbT6oQl6f0DJ33RHHqUKgdJb4Barz",
      title: "Lip Balm Addiction Hook + UBR",
      category: "ai",
      categoryLabel: "AI Ads",
      duration: "0:31",
      aspect: "9:16",
      role: "TikTok caption hook, UBR callouts & ingredient pacing",
      stack: "Premiere Pro • Captions",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: false,
    },
    {
      id: "1K5CSmeFOpLgRCmIDJzt7-o4aDj_IxMDd",
      title: "Bedroom UGC Hook + Ingredients",
      category: "ai",
      categoryLabel: "AI Ads",
      duration: "0:32",
      aspect: "9:16",
      role: "Creator script pacing, ingredient overlays & sound design",
      stack: "CapCut • SFX",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: false,
    },

    // --- MOTION GRAPHICS (4) ---
    {
      id: "1WMWLbbJGlbQY-ligvJsMELR0KYO7zGu_",
      title: "Honeybalm Chocolate 3D Motion",
      category: "motion",
      categoryLabel: "Motion Graphics",
      duration: "0:07",
      aspect: "9:16",
      role: "3D product motion graphic with floating chocolate & kinetic titles",
      stack: "After Effects • 3D Motion",
      fallbackThumb: "./assets/thumb-promo.svg",
      featured: true,
    },
    {
      id: "19-EyaORahM8kLkV74lpeTzj7WKvTVbWs",
      title: "Honeybalm Rebranding Motion #1",
      category: "motion",
      categoryLabel: "Motion Graphics",
      duration: "0:10",
      aspect: "9:16",
      role: "Clean kinetic typography & multi-flavor rebranding animation",
      stack: "After Effects • Typography",
      fallbackThumb: "./assets/thumb-promo.svg",
      featured: true,
    },
    {
      id: "1Z06suXsgwDQcO7MgeAung_YKq3rqOkDa",
      title: "Honeybalm Rebranding Motion #2",
      category: "motion",
      categoryLabel: "Motion Graphics",
      duration: "0:06",
      aspect: "9:16",
      role: "Minimalist light-backdrop motion graphics & smooth easing",
      stack: "After Effects • Motion",
      fallbackThumb: "./assets/thumb-promo.svg",
      featured: false,
    },
    {
      id: "1MOZdNQn3opcGC3tvOcV387RJ5YlJgZMt",
      title: "Honeybalm Rebranding Motion #4",
      category: "motion",
      categoryLabel: "Motion Graphics",
      duration: "0:07",
      aspect: "9:16",
      role: "Warm minimalist product motion & clean brand transitions",
      stack: "After Effects • Motion",
      fallbackThumb: "./assets/thumb-promo.svg",
      featured: false,
    },

    // --- TALKING HEADS & VSL (8) ---
    {
      id: "19azeP2zuRR3IJrSyFeEQyzKVdKwDF4vw",
      title: "Honeybalm VSL Hook Edit V1",
      category: "talking-heads",
      categoryLabel: "Talking Heads & VSL",
      duration: "2:04",
      aspect: "9:16",
      role: "Long-form vertical VSL pacing, macro openers & bold captions",
      stack: "Premiere Pro • VSL",
      fallbackThumb: "./assets/thumb-vlog.svg",
      featured: true,
    },
    {
      id: "10csdrpyl_jmTfmhNjO_5JFMviILRkOIc",
      title: "Sports Picks Commentary (Mikko #62)",
      category: "talking-heads",
      categoryLabel: "Talking Heads & VSL",
      duration: "8:46",
      aspect: "9:16",
      role: "Long-form talking-head sports commentary with yellow caption bar",
      stack: "Premiere Pro • Vocal Mix",
      fallbackThumb: "./assets/thumb-vlog.svg",
      featured: true,
    },
    {
      id: "1h-kOoh2ZapYLAkIis3kqRN4wqSoYwb0w",
      title: "Honeybalm VSL Hook Edit V2",
      category: "talking-heads",
      categoryLabel: "Talking Heads & VSL",
      duration: "2:00",
      aspect: "9:16",
      role: "Alternative VSL hook sequence with retention captions & mix",
      stack: "Premiere Pro • VSL",
      fallbackThumb: "./assets/thumb-vlog.svg",
      featured: false,
    },
    {
      id: "1awMLNFpG96nKxfg3m4oboVREWNayzGL2",
      title: "UGC SPF Sun Age Hook",
      category: "talking-heads",
      categoryLabel: "Talking Heads & VSL",
      duration: "0:24",
      aspect: "9:16",
      role: "Talking-head creator skincare reel with top banner hook",
      stack: "CapCut • Captions",
      fallbackThumb: "./assets/thumb-vlog.svg",
      featured: false,
    },
    {
      id: "1k5v0iWwsCJDFnkbRb5Lv48w5KBXKHzo2",
      title: "5 Reasons Brands Fail on TikTok Shop",
      category: "talking-heads",
      categoryLabel: "Talking Heads & VSL",
      duration: "0:43",
      aspect: "9:16",
      role: "Short-form educational talking-head edit & crisp jump cuts",
      stack: "Premiere Pro • Captions",
      fallbackThumb: "./assets/thumb-vlog.svg",
      featured: false,
    },
    {
      id: "1gi3h9IqI5_xZoH4P7d_j6j3tyQomhHov",
      title: "5 Reasons Products Go Viral on TikTok Shop",
      category: "talking-heads",
      categoryLabel: "Talking Heads & VSL",
      duration: "0:57",
      aspect: "9:16",
      role: "Fast-paced creator breakdown, B-roll cutaways & voice cleanup",
      stack: "Premiere Pro • Sound Mix",
      fallbackThumb: "./assets/thumb-vlog.svg",
      featured: false,
    },
    {
      id: "1Fv9SdQYGIcetwfuhYhFeAFphbRdfd5Sm",
      title: "KIEL R1 — Talking-Head Vlog",
      category: "talking-heads",
      categoryLabel: "Talking Heads & VSL",
      duration: "0:44",
      aspect: "9:16",
      role: "Vertical talking-head vlog cut with smooth pacing & audio",
      stack: "Premiere Pro • Color",
      fallbackThumb: "./assets/thumb-vlog.svg",
      featured: false,
    },
    {
      id: "1fYyGLsHULKTCQoxioCAa0QAvRoDNHbth",
      title: "Sports Picks Commentary (Mikko #65)",
      category: "talking-heads",
      categoryLabel: "Talking Heads & VSL",
      duration: "9:05",
      aspect: "9:16",
      role: "Long-form talking-head sports analysis, pacing & caption bar",
      stack: "Premiere Pro • Vocal Mix",
      fallbackThumb: "./assets/thumb-vlog.svg",
      featured: false,
    },

    // --- UGC & BRAND ADS (17) ---
    {
      id: "1MMQuQN8u8w9jpKeGJdUDotptFH2uzbS-",
      title: "Karate Kitty — Compilation Ad #1",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "2:28",
      aspect: "9:16",
      role: "Dynamic pet-product UGC compilation with fast motion transitions",
      stack: "Premiere Pro • Transitions",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: true,
    },
    {
      id: "1p_9B-6fgFr51Y2tD--D3mwMzEQ_ZTLME",
      title: "Kitty Kurlz — Hands-On Demo #4",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "1:02",
      aspect: "9:16",
      role: "Hands-on product demo pacing, feature callouts & captions",
      stack: "CapCut • Premiere Pro",
      fallbackThumb: "./assets/thumb-promo.svg",
      featured: true,
    },
    {
      id: "1Tjw_WTw0XJbAgwzIOgq1JBDBqDz8eYka",
      title: "Honeybalm Lip Scrub Brand Ad",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "0:11",
      aspect: "9:16",
      role: "Branded purple 3-jar product showcase & kinetic title hook",
      stack: "After Effects • Promo",
      fallbackThumb: "./assets/thumb-promo.svg",
      featured: false,
    },
    {
      id: "1RDYnoyvvl26Cr9in4zDzfvksVZ_tl6Q9",
      title: "Honeybalm Fam vs Team Ratings",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "0:17",
      aspect: "9:16",
      role: "Aesthetic flat-lay UGC split rating comparison & overlays",
      stack: "CapCut • Motion Text",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: false,
    },
    {
      id: "1EINverKBlGW8a7LC6u3AJAmpVgDdR4mc",
      title: "Honeybalm Customer Flavor Ratings",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "0:34",
      aspect: "9:16",
      role: "UGC presenter flavor rating edit with crisp retention cuts",
      stack: "CapCut • Premiere Pro",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: false,
    },
    {
      id: "1LpqK5boXPsIuTbqeAsqJWvnrGN6OwpRi",
      title: "Honeybalm SPF Comment-Reply Ad",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "0:14",
      aspect: "9:16",
      role: "TikTok comment-reply UGC hook over poolside product shot",
      stack: "CapCut • TikTok Ad",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: false,
    },
    {
      id: "19E2rYOlDGXEKcZ3QP2eVhLZwTRH2zvs5",
      title: "Honeybalm Macro Skincare Hook",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "0:27",
      aspect: "9:16",
      role: "Macro skincare close-up opener, transitions & sound design",
      stack: "Premiere Pro • SFX",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: false,
    },
    {
      id: "17d7xSsODAwVpTx86nlkm-_0NViHW1iBq",
      title: "Karate Kitty — Indoor Pet Ad #2",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "1:58",
      aspect: "9:16",
      role: "Story-driven pet UGC ad with smooth indoor B-roll rhythm",
      stack: "Premiere Pro • UGC",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: false,
    },
    {
      id: "1Ijau10GBI_AHx2Z9RBqj4mIxG-S3zeHD",
      title: "Karate Kitty — Acoustic Story #3",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "1:56",
      aspect: "9:16",
      role: "Lifestyle narrative cut pairing acoustic guitar & pet B-roll",
      stack: "Premiere Pro • Audio Mix",
      fallbackThumb: "./assets/thumb-vlog.svg",
      featured: false,
    },
    {
      id: "13npqz_vLpjQGNFih0xtESBUCwkcpzDHX",
      title: "Karate Kitty — Creator Demo #4",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "1:43",
      aspect: "9:16",
      role: "Talking-head & kitchen pet-owner UGC pacing & cleanup",
      stack: "Premiere Pro • Captions",
      fallbackThumb: "./assets/thumb-vlog.svg",
      featured: false,
    },
    {
      id: "1OAL0s08wzfdxa0Yi6BBmBp56SZJlmjkr",
      title: "Karate Kitty — Action UGC #5",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "2:30",
      aspect: "9:16",
      role: "Longer-form UGC pet-interaction cut & engagement hooks",
      stack: "Premiere Pro • SFX",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: false,
    },
    {
      id: "1Pw975rrCKLRjWeyfjTg_yu16Q8dLSXSA",
      title: "Kitty Kurlz — Product Ad #1",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "2:03",
      aspect: "9:16",
      role: "Direct-response cat toy UGC edit with clear benefit pacing",
      stack: "Premiere Pro • UGC",
      fallbackThumb: "./assets/thumb-promo.svg",
      featured: false,
    },
    {
      id: "1STnKyHo6ctWU9mmf2DzeiE6fCVunH6Xm",
      title: "Kitty Kurlz — Tabby Showcase #2",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "0:49",
      aspect: "9:16",
      role: "Tight sub-minute product showcase & reaction B-roll cuts",
      stack: "CapCut • Premiere Pro",
      fallbackThumb: "./assets/thumb-promo.svg",
      featured: false,
    },
    {
      id: "16pkGRUnh-NhNdd3GlTj9gpS6wO8vodj6",
      title: "Kitty Kurlz — Play Session #3",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "1:35",
      aspect: "9:16",
      role: "Rhythm-matched product demo featuring playful reaction shots",
      stack: "Premiere Pro • Audio",
      fallbackThumb: "./assets/thumb-promo.svg",
      featured: false,
    },
    {
      id: "1aaYYfVK9KIceHl0v4aCZProYdAKWU90R",
      title: "Kitty Kurlz — Presenter Pitch #5",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "0:48",
      aspect: "9:16",
      role: "UGC presenter pitch hook, visual demonstrations & captions",
      stack: "CapCut • Captions",
      fallbackThumb: "./assets/thumb-promo.svg",
      featured: false,
    },
    {
      id: "1aWaRzmonagFo8IO48TcnzDFQbNTD0Vxq",
      title: "Andres — Outdoor Lifestyle Edit",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "0:59",
      aspect: "9:16",
      role: "Outdoor walk-and-follow lifestyle & fitness sequence",
      stack: "Premiere Pro • Color Grade",
      fallbackThumb: "./assets/thumb-travel.svg",
      featured: false,
    },
    {
      id: "1uy0bmkeHUZVhMVYVSa7Tu-vOo6_gS7xl",
      title: "Outdoor Voice-Over Trial Cut",
      category: "ugc",
      categoryLabel: "UGC & Brand Ads",
      duration: "0:22",
      aspect: "9:16",
      role: "Handheld B-roll sequencing synced to crisp voice-over",
      stack: "Premiere Pro • Voice Mix",
      fallbackThumb: "./assets/thumb-reel.svg",
      featured: false,
    },
  ];

  // --------------------------------------------------------------------------
  // DOM References
  // --------------------------------------------------------------------------
  const siteHeader = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = primaryNav ? primaryNav.querySelectorAll("a") : [];

  const filterButtons = document.querySelectorAll(".filter-btn");
  const carouselControlsBar = document.getElementById("carousel-controls-bar");
  const carouselStatusText = document.getElementById("carousel-status-text");
  const carouselPrevBtn = document.getElementById("carousel-prev-btn");
  const carouselPauseBtn = document.getElementById("carousel-pause-btn");
  const carouselNextBtn = document.getElementById("carousel-next-btn");
  const toggleViewModeBtn = document.getElementById("toggle-view-mode-btn");
  const clipsCarouselViewport = document.getElementById("clips-carousel-viewport");
  const clipsCarouselTrack = document.getElementById("clips-carousel-track");
  const coverflowActiveBar = document.getElementById("coverflow-active-bar");
  const coverflowActiveCategory = document.getElementById("coverflow-active-category");
  const coverflowActiveDuration = document.getElementById("coverflow-active-duration");
  const coverflowActiveTitle = document.getElementById("coverflow-active-title");
  const coverflowActiveRole = document.getElementById("coverflow-active-role");
  const coverflowActiveWatch = document.getElementById("coverflow-active-watch");
  const clipsGrid = document.getElementById("clips-grid");
  const clipsEmpty = document.getElementById("clips-empty");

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
  const modalExternalLink = document.getElementById("modal-external-link");

  const copyEmailBtn = document.getElementById("copy-email-btn");
  const socialHandleLink = document.getElementById("social-handle-link");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const toastEl = document.getElementById("toast");

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let activeFilter = "all";
  let viewMode = "carousel"; // "carousel" | "grid"
  let userPausedCarousel = prefersReducedMotion;
  let hoverPausedCarousel = false;
  let focusPausedCarousel = false;
  let isDraggingCarousel = false;
  let suppressCarouselClickUntil = 0;

  let activeClipsList = DRIVE_CLIPS.slice();
  let virtualPos = 0; // continuous floating-point index centered in 3D Coverflow
  let pendingIndexNudge = 0;
  let lastActiveClipIndex = -1;
  const coverflowPool = new Map(); // slotInt -> { el, img, catBadge, durBadge, clipIdx }
  const COVERFLOW_HALF_SLOTS = 4; // 9 visible slots [-4..+4]
  let carouselLastTs = performance.now();
  let carouselRafId = null;

  let lastTriggerEl = null;
  let activeDemoController = null;
  let toastTimer = null;

  // --------------------------------------------------------------------------
  // Toast & Clipboard Helpers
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
  // Image Fallback Helper (protects against external thumbnail failures)
  // --------------------------------------------------------------------------
  function attachThumbnailFallbacks(scopeEl) {
    if (!scopeEl) return;
    scopeEl.querySelectorAll("img[data-fallback-src]").forEach((img) => {
      img.addEventListener(
        "error",
        () => {
          const fallback = img.dataset.fallbackSrc;
          if (fallback && img.getAttribute("src") !== fallback) {
            img.setAttribute("src", fallback);
          }
        },
        { once: true }
      );
    });
  }

  attachThumbnailFallbacks(document);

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
  // Render Drive Clips Grid & Category Filtering
  // --------------------------------------------------------------------------
  function getDriveViewUrl(fileId) {
    return `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/view`;
  }

  function getDriveThumbUrl(fileId) {
    return `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w720`;
  }

  function createPlaySvg() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 20 20");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("fill", "currentColor");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute(
      "d",
      "M6.5 4.8a1 1 0 0 1 1.5-.86l8 5.2a1 1 0 0 1 0 1.72l-8 5.2a1 1 0 0 1-1.5-.86V4.8Z"
    );
    svg.appendChild(path);
    return svg;
  }

  function buildClipCard(clip, index) {
    const article = document.createElement("article");
    article.className = "clip-card";
    article.dataset.category = clip.category;

    const driveUrl = getDriveViewUrl(clip.id);

    const thumbBtn = document.createElement("button");
    thumbBtn.type = "button";
    thumbBtn.className = "clip-thumb-btn js-video-trigger";
    thumbBtn.setAttribute("aria-label", `Preview ${clip.title}`);
    thumbBtn.dataset.clipTitle = clip.title;
    thumbBtn.dataset.clipCategory = clip.categoryLabel;
    thumbBtn.dataset.clipDuration = clip.duration;
    thumbBtn.dataset.clipAspect = clip.aspect;
    thumbBtn.dataset.clipRole = clip.role;
    thumbBtn.dataset.videoType = "embed";
    thumbBtn.dataset.videoSrc = driveUrl;

    const img = document.createElement("img");
    img.src = getDriveThumbUrl(clip.id);
    img.dataset.fallbackSrc = clip.fallbackThumb;
    img.referrerPolicy = "no-referrer";
    img.alt = `${clip.title} video frame`;
    img.className = "clip-thumb";
    img.loading = "lazy";
    img.width = 360;
    img.height = 640;

    const badgesTop = document.createElement("div");
    badgesTop.className = "clip-badges-top";

    const catBadge = document.createElement("span");
    catBadge.className = "badge-category";
    catBadge.textContent = clip.categoryLabel;

    const aspectBadge = document.createElement("span");
    aspectBadge.className = "badge-aspect mono";
    aspectBadge.textContent = clip.aspect;

    badgesTop.appendChild(catBadge);
    badgesTop.appendChild(aspectBadge);

    const durBadge = document.createElement("span");
    durBadge.className = "badge-duration mono";
    durBadge.textContent = clip.duration;

    const playPill = document.createElement("span");
    playPill.className = "clip-play-pill";
    playPill.setAttribute("aria-hidden", "true");
    playPill.appendChild(createPlaySvg());
    playPill.appendChild(document.createTextNode(" Watch"));

    thumbBtn.appendChild(img);
    thumbBtn.appendChild(badgesTop);
    thumbBtn.appendChild(durBadge);
    thumbBtn.appendChild(playPill);

    const body = document.createElement("div");
    body.className = "clip-body";

    const metaRow = document.createElement("div");
    metaRow.className = "clip-meta-row mono";
    const numSpan = document.createElement("span");
    numSpan.textContent = `CLIP ${String(index + 1).padStart(2, "0")}`;
    const durMetaSpan = document.createElement("span");
    durMetaSpan.textContent = `${clip.duration} • 9:16`;
    metaRow.appendChild(numSpan);
    metaRow.appendChild(durMetaSpan);

    const titleEl = document.createElement("h3");
    titleEl.className = "clip-title";
    titleEl.textContent = clip.title;

    const roleEl = document.createElement("p");
    roleEl.className = "clip-role";
    roleEl.textContent = clip.role;

    const footer = document.createElement("div");
    footer.className = "clip-footer";

    const stackSpan = document.createElement("span");
    stackSpan.className = "clip-stack mono";
    stackSpan.textContent = clip.stack;

    const watchBtn = document.createElement("button");
    watchBtn.type = "button";
    watchBtn.className = "clip-action-link js-video-trigger";
    watchBtn.dataset.clipTitle = clip.title;
    watchBtn.dataset.clipCategory = clip.categoryLabel;
    watchBtn.dataset.clipDuration = clip.duration;
    watchBtn.dataset.clipAspect = clip.aspect;
    watchBtn.dataset.clipRole = clip.role;
    watchBtn.dataset.videoType = "embed";
    watchBtn.dataset.videoSrc = driveUrl;
    watchBtn.textContent = "Watch Edit →";

    footer.appendChild(stackSpan);
    footer.appendChild(watchBtn);

    body.appendChild(metaRow);
    body.appendChild(titleEl);
    body.appendChild(roleEl);
    body.appendChild(footer);

    article.appendChild(thumbBtn);
    article.appendChild(body);
    return article;
  }

  function updateCategoryCounts() {
    const counts = { all: DRIVE_CLIPS.length };
    DRIVE_CLIPS.forEach((clip) => {
      counts[clip.category] = (counts[clip.category] || 0) + 1;
    });

    document.querySelectorAll(".filter-count").forEach((badge) => {
      const key = badge.dataset.count;
      badge.textContent = key && key in counts ? String(counts[key]) : "0";
    });
  }

  function wrapClipIndex(slotIndex, length) {
    return ((slotIndex % length) + length) % length;
  }

  function createCoverflowSlotNode() {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "coverflow-card js-video-trigger";
    btn.tabIndex = -1;

    const img = document.createElement("img");
    img.className = "coverflow-card-img";
    img.referrerPolicy = "no-referrer";
    img.loading = "eager";
    img.width = 360;
    img.height = 640;

    const shade = document.createElement("span");
    shade.className = "coverflow-card-shade";
    shade.setAttribute("aria-hidden", "true");

    const badgesTop = document.createElement("div");
    badgesTop.className = "clip-badges-top";

    const catBadge = document.createElement("span");
    catBadge.className = "badge-category";

    const aspectBadge = document.createElement("span");
    aspectBadge.className = "badge-aspect mono";
    aspectBadge.textContent = "9:16";

    badgesTop.appendChild(catBadge);
    badgesTop.appendChild(aspectBadge);

    const durBadge = document.createElement("span");
    durBadge.className = "badge-duration mono";

    const playPill = document.createElement("span");
    playPill.className = "clip-play-pill";
    playPill.setAttribute("aria-hidden", "true");
    playPill.appendChild(createPlaySvg());
    playPill.appendChild(document.createTextNode(" Watch"));

    btn.appendChild(img);
    btn.appendChild(shade);
    btn.appendChild(badgesTop);
    btn.appendChild(durBadge);
    btn.appendChild(playPill);

    img.addEventListener("error", () => {
      const fallback = img.dataset.fallbackSrc;
      if (fallback && img.getAttribute("src") !== fallback) {
        img.setAttribute("src", fallback);
      }
    });

    return { el: btn, img, catBadge, durBadge, clipIdx: -1 };
  }

  function populateCoverflowSlot(slotObj, clipIdx) {
    const clip = activeClipsList[clipIdx];
    if (!clip) return;
    slotObj.clipIdx = clipIdx;

    const driveUrl = getDriveViewUrl(clip.id);
    const btn = slotObj.el;
    btn.setAttribute("aria-label", `Preview ${clip.title}`);
    btn.dataset.clipTitle = clip.title;
    btn.dataset.clipCategory = clip.categoryLabel;
    btn.dataset.clipDuration = clip.duration;
    btn.dataset.clipAspect = clip.aspect;
    btn.dataset.clipRole = clip.role;
    btn.dataset.videoType = "embed";
    btn.dataset.videoSrc = driveUrl;

    slotObj.catBadge.textContent = clip.categoryLabel;
    slotObj.durBadge.textContent = clip.duration;
    slotObj.img.alt = `${clip.title} video preview`;
    slotObj.img.dataset.fallbackSrc = clip.fallbackThumb;
    slotObj.img.src = getDriveThumbUrl(clip.id);
  }

  function syncActiveClipSpotlight(clipIdx) {
    if (clipIdx === lastActiveClipIndex) return;
    lastActiveClipIndex = clipIdx;
    const clip = activeClipsList[clipIdx];
    if (!clip) return;

    if (coverflowActiveCategory) coverflowActiveCategory.textContent = clip.categoryLabel;
    if (coverflowActiveDuration) coverflowActiveDuration.textContent = clip.duration;
    if (coverflowActiveTitle) coverflowActiveTitle.textContent = clip.title;
    if (coverflowActiveRole) coverflowActiveRole.textContent = clip.role;

    if (coverflowActiveWatch) {
      coverflowActiveWatch.dataset.clipTitle = clip.title;
      coverflowActiveWatch.dataset.clipCategory = clip.categoryLabel;
      coverflowActiveWatch.dataset.clipDuration = clip.duration;
      coverflowActiveWatch.dataset.clipAspect = clip.aspect;
      coverflowActiveWatch.dataset.clipRole = clip.role;
      coverflowActiveWatch.dataset.videoType = "embed";
      coverflowActiveWatch.dataset.videoSrc = getDriveViewUrl(clip.id);
    }
  }

  function getCoverflowSpreadPx() {
    const w = clipsCarouselViewport ? clipsCarouselViewport.clientWidth : window.innerWidth;
    if (w < 540) return 148;
    if (w < 840) return 188;
    return 244;
  }

  function updateCoverflowLayout() {
    if (!clipsCarouselTrack || activeClipsList.length === 0) return;

    const total = activeClipsList.length;
    const centerSlot = Math.round(virtualPos);
    const minSlot = centerSlot - COVERFLOW_HALF_SLOTS;
    const maxSlot = centerSlot + COVERFLOW_HALF_SLOTS;

    // Recycle off-window slots cleanly without reloading visible cards
    const staleSlots = [];
    coverflowPool.forEach((slotObj, slotNum) => {
      if (slotNum < minSlot || slotNum > maxSlot) {
        staleSlots.push(slotNum);
      }
    });

    const reusable = staleSlots.map((slotNum) => {
      const obj = coverflowPool.get(slotNum);
      coverflowPool.delete(slotNum);
      return obj;
    });

    for (let s = minSlot; s <= maxSlot; s += 1) {
      if (!coverflowPool.has(s)) {
        const slotObj = reusable.pop() || createCoverflowSlotNode();
        if (!slotObj.el.parentNode) {
          clipsCarouselTrack.appendChild(slotObj.el);
        }
        const clipIdx = wrapClipIndex(s, total);
        populateCoverflowSlot(slotObj, clipIdx);
        coverflowPool.set(s, slotObj);
      }
    }

    reusable.forEach((extra) => {
      if (extra.el.parentNode) extra.el.parentNode.removeChild(extra.el);
    });

    const spreadBase = getCoverflowSpreadPx();
    const activeClipIdx = wrapClipIndex(centerSlot, total);
    syncActiveClipSpotlight(activeClipIdx);

    coverflowPool.forEach((slotObj, slotNum) => {
      const d = slotNum - virtualPos;
      const absD = Math.abs(d);

      // Symmetrical 3D Coverflow curve: center forward, flanks angled & receding
      const x = Math.sign(d) * spreadBase * Math.pow(absD, 0.78);
      const z = 72 - absD * 76;
      const rotY = 42 * Math.tanh(d * 0.85);
      const scale = Math.max(0.54, 1 - absD * 0.145);
      const brightness = Math.max(0.42, 1 - absD * 0.18);
      const opacity = Math.max(0, Math.min(1, 1 - Math.max(0, absD - 2.95) * 1.15));
      const zIndex = 100 - Math.round(absD * 10);
      const isCenter = absD < 0.45;

      const el = slotObj.el;
      el.classList.toggle("is-center", isCenter);
      el.style.transform = `translate3d(${x.toFixed(1)}px, 0px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(
        2
      )}deg) scale(${scale.toFixed(3)})`;
      el.style.filter = `brightness(${brightness.toFixed(2)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(zIndex);
      el.style.pointerEvents = opacity > 0.12 ? "auto" : "none";
    });
  }

  function updateCarouselStatusUi() {
    const statusBox = carouselStatusText ? carouselStatusText.parentElement : null;
    const isEffectivelyPaused = userPausedCarousel || viewMode !== "carousel";

    if (statusBox) {
      statusBox.classList.toggle("is-paused", isEffectivelyPaused);
    }

    if (carouselPauseBtn) {
      carouselPauseBtn.textContent = userPausedCarousel ? "Play" : "Pause";
      carouselPauseBtn.setAttribute("aria-pressed", String(userPausedCarousel));
      carouselPauseBtn.classList.toggle("hidden", viewMode !== "carousel");
    }

    if (carouselPrevBtn) carouselPrevBtn.classList.toggle("hidden", viewMode !== "carousel");
    if (carouselNextBtn) carouselNextBtn.classList.toggle("hidden", viewMode !== "carousel");

    if (toggleViewModeBtn) {
      const isGrid = viewMode === "grid";
      toggleViewModeBtn.textContent = isGrid ? "3D Carousel" : "Grid View";
      toggleViewModeBtn.setAttribute("aria-pressed", String(isGrid));
    }
  }

  function runCarouselTick(now) {
    const dt = Math.min(0.05, Math.max(0, (now - carouselLastTs) / 1000));
    carouselLastTs = now;

    if (viewMode === "carousel" && activeClipsList.length > 0) {
      const modalOpen = videoModal && !videoModal.hidden;
      const autoMove =
        !userPausedCarousel &&
        !hoverPausedCarousel &&
        !focusPausedCarousel &&
        !isDraggingCarousel &&
        !modalOpen;

      if (autoMove) {
        virtualPos += 0.34 * dt;
      }

      if (Math.abs(pendingIndexNudge) > 0.004) {
        const step = pendingIndexNudge * Math.min(1, dt * 10);
        pendingIndexNudge -= step;
        virtualPos += step;
      } else if (pendingIndexNudge !== 0) {
        virtualPos += pendingIndexNudge;
        pendingIndexNudge = 0;
      }

      updateCoverflowLayout();
    }

    carouselRafId = window.requestAnimationFrame(runCarouselTick);
  }

  function renderClips() {
    activeClipsList = DRIVE_CLIPS.filter(
      (clip) => activeFilter === "all" || clip.category === activeFilter
    );

    if (clipsEmpty) {
      clipsEmpty.classList.toggle("hidden", activeClipsList.length > 0);
    }

    if (carouselStatusText) {
      const label = viewMode === "carousel" ? "3D CONTINUOUS LOOP" : "GRID VIEW";
      carouselStatusText.textContent = `${label} // ${activeClipsList.length} ${
        activeClipsList.length === 1 ? "EDIT" : "EDITS"
      }`;
    }

    if (viewMode === "carousel" && clipsCarouselViewport && clipsCarouselTrack) {
      clipsCarouselViewport.classList.remove("hidden");
      if (coverflowActiveBar) {
        coverflowActiveBar.classList.toggle("hidden", activeClipsList.length === 0);
      }
      if (clipsGrid) clipsGrid.classList.add("hidden");

      clipsCarouselTrack.innerHTML = "";
      coverflowPool.clear();
      virtualPos = 0;
      pendingIndexNudge = 0;
      lastActiveClipIndex = -1;

      if (activeClipsList.length > 0) {
        updateCoverflowLayout();
      }
    } else if (clipsGrid) {
      if (clipsCarouselViewport) clipsCarouselViewport.classList.add("hidden");
      if (coverflowActiveBar) coverflowActiveBar.classList.add("hidden");
      clipsGrid.classList.remove("hidden");
      clipsGrid.innerHTML = "";

      const fragment = document.createDocumentFragment();
      activeClipsList.forEach((clip, idx) => {
        fragment.appendChild(buildClipCard(clip, idx));
      });
      clipsGrid.appendChild(fragment);
      attachThumbnailFallbacks(clipsGrid);
    }

    filterButtons.forEach((btn) => {
      const isCurrent = btn.dataset.filter === activeFilter;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-pressed", String(isCurrent));
    });

    updateCarouselStatusUi();
  }

  updateCategoryCounts();
  renderClips();
  carouselLastTs = performance.now();
  carouselRafId = window.requestAnimationFrame(runCarouselTick);

  window.addEventListener("resize", () => {
    if (viewMode === "carousel") {
      updateCoverflowLayout();
    }
  });

  if (clipsCarouselViewport) {
    let dragStartX = 0;
    let dragStartPos = 0;
    let dragMovedPx = 0;

    clipsCarouselViewport.addEventListener("pointerenter", () => {
      hoverPausedCarousel = true;
    });

    clipsCarouselViewport.addEventListener("pointerleave", () => {
      hoverPausedCarousel = false;
    });

    clipsCarouselViewport.addEventListener("focusin", () => {
      focusPausedCarousel = true;
    });

    clipsCarouselViewport.addEventListener("focusout", () => {
      focusPausedCarousel = false;
    });

    clipsCarouselViewport.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      isDraggingCarousel = true;
      dragStartX = event.clientX;
      dragStartPos = virtualPos;
      dragMovedPx = 0;
      pendingIndexNudge = 0;
      clipsCarouselViewport.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", (event) => {
      if (!isDraggingCarousel) return;
      const deltaX = event.clientX - dragStartX;
      dragMovedPx = Math.max(dragMovedPx, Math.abs(deltaX));
      const pxPerCard = getCoverflowSpreadPx() * 0.9;
      virtualPos = dragStartPos - deltaX / pxPerCard;
      updateCoverflowLayout();
    });

    const stopDrag = () => {
      if (!isDraggingCarousel) return;
      isDraggingCarousel = false;
      clipsCarouselViewport.classList.remove("is-dragging");
      if (dragMovedPx >= 8) {
        suppressCarouselClickUntil = performance.now() + 140;
      }
    };

    window.addEventListener("pointerup", stopDrag);
    window.addEventListener("pointercancel", stopDrag);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      renderClips();
    });
  });

  function snapCarouselBy(stepDelta) {
    const projected = virtualPos + pendingIndexNudge;
    const targetSlot = Math.round(projected) + stepDelta;
    pendingIndexNudge = targetSlot - virtualPos;
  }

  if (carouselPrevBtn) {
    carouselPrevBtn.addEventListener("click", () => {
      snapCarouselBy(-1);
    });
  }

  if (carouselNextBtn) {
    carouselNextBtn.addEventListener("click", () => {
      snapCarouselBy(1);
    });
  }

  if (carouselPauseBtn) {
    carouselPauseBtn.addEventListener("click", () => {
      userPausedCarousel = !userPausedCarousel;
      if (userPausedCarousel) {
        snapCarouselBy(0);
      }
      updateCarouselStatusUi();
    });
  }

  if (toggleViewModeBtn) {
    toggleViewModeBtn.addEventListener("click", () => {
      viewMode = viewMode === "carousel" ? "grid" : "carousel";
      renderClips();
    });
  }

  // --------------------------------------------------------------------------
  // URL Conversion for YouTube / Vimeo / Google Drive Embeds
  // --------------------------------------------------------------------------
  function normalizeEmbedUrl(rawUrl) {
    if (!rawUrl) return "";

    try {
      const parsed = new URL(rawUrl, window.location.href);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        return "";
      }

      const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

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

      if (host === "vimeo.com") {
        const id = parsed.pathname.split("/").filter(Boolean)[0];
        if (id && /^\d+$/.test(id)) {
          return `https://player.vimeo.com/video/${id}?autoplay=1`;
        }
      }

      if (host === "drive.google.com") {
        const fileMatch = parsed.pathname.match(/\/file\/d\/([^/]+)/);
        const queryId = parsed.searchParams.get("id");
        const fileId = (fileMatch && fileMatch[1]) || queryId;
        if (fileId) {
          return `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/preview`;
        }
      }

      return parsed.href;
    } catch {
      return "";
    }
  }

  // --------------------------------------------------------------------------
  // Interactive Studio Demo Canvas Player (Fallback when no embed/mp4 is set)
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
    const clipTitle = options.title || "Video Preview";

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

      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "#090b10");
      grad.addColorStop(0.5, "#131722");
      grad.addColorStop(1, "#08090d");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = `rgba(242, 169, 59, ${0.3 + pulse * 0.35})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.45, Math.min(width, height) * 0.18, 0, Math.PI * 1.4);
      ctx.stroke();

      ctx.fillStyle = "#f4f5f8";
      ctx.font = '700 16px "Outfit", sans-serif';
      ctx.fillText(clipTitle, 36, height * 0.7);
      ctx.fillStyle = "#a4abbd";
      ctx.font = '500 11px "JetBrains Mono", monospace';
      ctx.fillText("STUDIO PREVIEW // 24 FPS", 36, height * 0.7 + 20);

      const barCount = Math.max(18, Math.floor((width - 64) / 10));
      const barStartX = (width - barCount * 10) / 2;
      for (let i = 0; i < barCount; i += 1) {
        const wave = Math.abs(Math.sin(timeSec * 5 + i * 0.45) * Math.cos(i * 0.25 + timeSec));
        const barH = 4 + wave * 24;
        const passed = i / barCount <= progress;
        ctx.fillStyle = passed ? "#f2a93b" : "rgba(255, 255, 255, 0.2)";
        ctx.fillRect(barStartX + i * 10, height - 22 - barH, 5, barH);
      }

      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(28, 22, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#f4f5f8";
      ctx.fillText("STUDIO PLAYBACK", 38, 26);

      ctx.textAlign = "right";
      ctx.fillStyle = "#f2a93b";
      ctx.fillText(formatTimecode(timeSec), width - 24, 26);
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
        if (currentTime >= durationSec) currentTime = 0;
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
  // Modal Open / Close Logic (Event Delegation supports dynamic + static buttons)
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

    const title = trigger.dataset.clipTitle || "Video Preview";
    const category = trigger.dataset.clipCategory || "Edit";
    const duration = trigger.dataset.clipDuration || "0:30";
    const aspect = trigger.dataset.clipAspect === "9:16" ? "9:16" : "16:9";
    const role = trigger.dataset.clipRole || "";
    const videoType = trigger.dataset.videoType || "demo";
    const videoSrc = (trigger.dataset.videoSrc || "").trim();

    modalTitle.textContent = title;
    modalCategory.textContent = category;
    modalAspect.textContent = aspect;
    modalDuration.textContent = duration;
    modalRole.textContent = role;
    modalStage.dataset.aspect = aspect;

    if (modalExternalLink) {
      modalExternalLink.classList.add("hidden");
      modalExternalLink.setAttribute("href", "#");
    }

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
        modalHint.textContent = "Google Drive HD stream";
        if (modalExternalLink) {
          modalExternalLink.href = videoSrc;
          modalExternalLink.classList.remove("hidden");
        }
      } else {
        activeDemoController = createDemoPlayer(modalStage, { title, duration });
        modalHint.textContent = "Interactive studio preview";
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
      activeDemoController = createDemoPlayer(modalStage, { title, duration });
      modalHint.textContent = "Interactive studio preview";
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

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest(".js-video-trigger");
    if (!trigger) return;
    if (
      event.target.closest("#clips-carousel-viewport") &&
      performance.now() < suppressCarouselClickUntil
    ) {
      event.preventDefault();
      return;
    }
    openVideoModal(trigger);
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
  // Direct Copy Email & Social Placeholder Handler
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
        showToast("Social profile link coming soon.");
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
        `Your project brief for ${recipient} is ready. Open your email app to send or copy the formatted brief below.`,
        actions
      );
    });
  }
})();
