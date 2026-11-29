/* =========================================================
   Mohanad Zakaria — Portfolio interactions
   ========================================================= */
(() => {
  "use strict";

  // Always start at the top on refresh (no scroll restoration, no #hash jump)
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  window.scrollTo(0, 0);
  window.addEventListener("pageshow", () => window.scrollTo(0, 0));

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  /* ---------------------------------------------------------
     Archive projects (covers are served from Behance)
     --------------------------------------------------------- */
  const CDN = "https://mir-s3-cdn-cf.behance.net/projects/808/";
  const BE = "https://www.behance.net/gallery/";
  const archive = [
    { t: "Talla", c: "Architecture website", f: "web", img: "06db4f257003023.Y3JvcCwzMDY4LDI0MDAsMCww.jpg", url: "257003023/Talla-Architecture-Interior-Design-Website" },
    { t: "Gold Station", c: "Gold & jewelry marketplace", f: "web", img: "f6aa48257105465.Y3JvcCwzMTk2LDI0OTksMCww.jpg", url: "257105465/Gold-Station-Gold-Jewelry-Marketplace" },
    { t: "Saudi Eco", c: "Plant shopping app", f: "mobile", img: "cdd649257000541.Y3JvcCwyODYzLDIyNDAsNjMsMA.jpg", url: "257000541/Saudi-Eco-Plant-Shopping-App-UIUX-Case-Study" },
    { t: "Be Fit", c: "Meal plan subscription", f: "web", img: "f84625257005515.Y3JvcCwzMjIxLDI1MjAsMCww.jpg", url: "257005515/Be-Fit-Healthy-Meals-Meal-Plan-Subscription" },
    { t: "Tmmna", c: "Saudi marketplace app", f: "mobile", img: "f68503257102667.Y3JvcCwzMDY4LDI0MDAsMCww.jpg", url: "257102667/Tmmna-Saudi-Marketplace-Mobile-App" },
    { t: "G-WORX", c: "Motorcycle community", f: "web", img: "a34792257100739.Y3JvcCwzMDY4LDI0MDAsMCww.jpg", url: "257100739/G-WORX-Motorcycle-Community-Platform" },
    { t: "EBRIZ", c: "Mobile app", f: "mobile", img: "6c6264201347993.Y3JvcCwyNDg1LDE5NDQsMTcyLDA.png", url: "201347993/EBRIZ-App" },
    { t: "Garmini", c: "Mobile app", f: "mobile", img: "11edff196343825.Y3JvcCwxMDE4LDc5Nyw4Myww.png", url: "196343825/Garmini-UIUX" },
    { t: "Nile FM", c: "Radio website", f: "web", img: "6e207b201424131.Y3JvcCw4MTQsNjM3LDE1NSwxNzE.jpg", url: "201424131/Nile-FM-website" },
    { t: "Khalid AlSayyar", c: "Jewelry website", f: "web", img: "003339201390165.Y3JvcCw0NDc0LDM1MDAsMTEsMA.png", url: "201390165/Jewwlry-khalid-alsayyar-Website" },
    { t: "Trans Atlantic", c: "Business website", f: "web", img: "b2e217201391221.Y3JvcCw0NTAwLDM1MTksMCww.jpg", url: "201391221/Trans-Atlantic" },
    { t: "Sullex", c: "Business website", f: "web", img: "88bb44201420321.Y3JvcCw0NDc0LDM1MDAsNTA5LDA.png", url: "201420321/Sullex-Website" },
    { t: "Engineering Consultants", c: "Corporate website", f: "web", img: "c425e8186702659.Y3JvcCwxMDIyLDgwMCw4OCww.png", url: "186702659/Engineering-Consultants" },
    { t: "Proart Consulting", c: "Corporate website", f: "web", img: "ab6149189170599.Y3JvcCw0NjAyLDM2MDAsMCww.png", url: "189170599/Proart-Consulting" },
    { t: "Plantas", c: "E-commerce website", f: "web", img: "e83575189094557.Y3JvcCwzNzUzLDI5MzUsMzM0LDA.png", url: "189094557/Plantas" },
    { t: "Law Firm System", c: "Dashboard", f: "web", img: "0e8464181896733.Y3JvcCwxNDc5LDExNTcsMTI0LDA.png", url: "181896733/Law-Firm-System" },
    { t: "Course Topia", c: "Learning platform", f: "web", img: "af6aca173292687.Y3JvcCw0MDY1LDMxNzksMTQwLDEyMA.png", url: "173292687/Course-Topia" },
    { t: "Home Furnish", c: "Furniture app", f: "mobile", img: "fe5884161563719.Y3JvcCw1NDU0LDQyNjYsNTQsMA.png", url: "161563719/Home-Furnish-(-Furniture-app-UI-)" },
    { t: "Orgavalle", c: "Logo & brand identity", f: "brand", img: "1205da201417713.Y3JvcCwzNTQzLDI3NzIsNjY2LDA.png", url: "201417713/Orgavalle-Logo-Brand-Identity-Design" },
    { t: "Mobile Services", c: "Social media design", f: "brand", img: "1cba5f128114783.Y3JvcCwxMDE5LDc5Nyw5MCw0MDE.png", url: "128114783/Mobile-Services-social-media" },
  ];

  const grid = $(".js-archive");
  const TAG = { web: "Web", mobile: "Mobile App", brand: "Branding" };
  if (grid) {
    grid.innerHTML = archive
      .map(
        (p) => `
      <a class="bcard" href="${BE + p.url}" target="_blank" rel="noopener" data-filter="${p.f}" data-cursor="View">
        <div class="bcard__img"><img loading="lazy" src="${CDN + p.img}" alt="${p.t} — ${p.c}" /></div>
        <span class="bcard__tag">${TAG[p.f]}</span>
        <div class="bcard__info">
          <div><h4 class="bcard__title">${p.t}</h4><span class="bcard__cat">${p.c}</span></div>
          <span class="bcard__arrow">↗</span>
        </div>
      </a>`
      )
      .join("");
    $(".js-archive-count").textContent = String(archive.length).padStart(2, "0");
  }

  // Bento rhythm: every 5 visible cards = 1 big + 4 small, big side alternates
  const layoutBento = () => {
    $$(".bcard:not(.is-hidden)").forEach((card, i) => {
      const big = i % 5 === 0;
      card.classList.toggle("is-big", big);
      card.classList.toggle("is-right", big && Math.floor(i / 5) % 2 === 1);
    });
  };
  layoutBento();

  /* ---------------------------------------------------------
     Small utilities
     --------------------------------------------------------- */
  // Cairo clock
  const timeEl = $(".js-time");
  const tick = () => {
    if (!timeEl) return;
    timeEl.textContent = new Intl.DateTimeFormat("en-US", {
      hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Africa/Cairo",
    }).format(new Date());
  };
  tick();
  setInterval(tick, 15000);
  $(".js-year").textContent = new Date().getFullYear();

  // Mobile menu
  const burger = $(".nav__burger");
  const menu = $(".menu");
  const toggleMenu = (open) => {
    const isOpen = open ?? !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    burger.setAttribute("aria-expanded", isOpen);
    menu.setAttribute("aria-hidden", !isOpen);
  };
  burger.addEventListener("click", () => toggleMenu());
  $$(".menu a").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

  // Archive filters (animated with GSAP Flip when available)
  $$(".filter").forEach((btn) =>
    btn.addEventListener("click", () => {
      if (btn.classList.contains("is-active")) return;
      $$(".filter").forEach((b) => b.classList.toggle("is-active", b === btn));
      const f = btn.dataset.filter;
      const cards = $$(".bcard");
      const canFlip = typeof window.Flip !== "undefined" && hasGSAP && !reduceMotion;
      const state = canFlip ? Flip.getState(cards) : null;

      cards.forEach((c) => c.classList.toggle("is-hidden", !(f === "all" || c.dataset.filter === f)));
      layoutBento();

      if (canFlip) {
        Flip.from(state, {
          duration: 0.9,
          ease: "expo.inOut",
          scale: true,
          absolute: true,
          stagger: 0.02,
          onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.7, ease: "expo.out", delay: 0.25 }),
          onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.8, duration: 0.4, ease: "power2.in" }),
          onComplete: () => ScrollTrigger.refresh(),
        });
      } else if (hasGSAP) {
        ScrollTrigger.refresh();
      }
    })
  );

  /* ---------------------------------------------------------
     Fallback: no GSAP (e.g. CDN blocked) → show everything
     --------------------------------------------------------- */
  if (!hasGSAP) {
    $(".preloader").remove();
    document.body.classList.remove("is-loading");
    $$(".about__statement").forEach((el) => (el.style.opacity = 1));
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.clearScrollMemory("manual");
  window.addEventListener("beforeunload", () => window.scrollTo(0, 0));
  if (window.Flip) gsap.registerPlugin(Flip);
  document.documentElement.classList.add("js-ready");

  /* ---------------------------------------------------------
     Text splitting
     --------------------------------------------------------- */
  $$(".split-chars").forEach((el) => {
    const text = el.textContent;
    el.setAttribute("aria-label", text);
    el.innerHTML = [...text]
      .map((ch) => (ch === " " ? " " : `<span class="char" aria-hidden="true">${ch}</span>`))
      .join("");
  });

  $$(".split-lines").forEach((el) => {
    el.innerHTML = el.innerHTML
      .split(/<br\s*\/?>/i)
      .map((part) => `<span class="line"><span class="line__in" style="display:inline-block">${part.trim()}</span></span>`)
      .join("");
  });

  $$(".js-words").forEach((el) => {
    el.innerHTML = el.textContent
      .trim()
      .split(/\s+/)
      .map((w) => `<span class="word">${w}</span>`)
      .join(" ");
  });

  /* ---------------------------------------------------------
     Smooth scroll (Lenis)
     --------------------------------------------------------- */
  let lenis = null;
  if (typeof window.Lenis !== "undefined" && !reduceMotion) {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }

  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      const target = id === "#top" ? 0 : $(id);
      if (target === null) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
      else window.scrollTo({ top: target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY, behavior: "smooth" });
    })
  );

  /* ---------------------------------------------------------
     Preloader → Hero intro
     --------------------------------------------------------- */
  const counter = { v: 0 };
  const countEl = $(".preloader__count");
  const intro = gsap.timeline({ defaults: { ease: "expo.out" } });

  const progress = $(".loader__progress");
  const nameEl = $(".preloader__name span");
  nameEl.innerHTML = [...nameEl.textContent].map((c) => (c === " " ? " " : `<span class="char">${c}</span>`)).join("");

  intro
    .from(".loader", { scale: 0.6, opacity: 0, duration: 1.2, ease: "expo.out" })
    .from(".preloader__name .char", { yPercent: 120, opacity: 0, duration: 0.9, stagger: 0.025 }, "<0.15")
    .from(".preloader__meta", { y: 10, opacity: 0, duration: 0.8 }, "<0.2")
    .to(counter, {
      v: 100,
      duration: 2,
      ease: "power2.inOut",
      onUpdate: () => {
        countEl.textContent = Math.round(counter.v);
        progress.style.strokeDashoffset = 100 - counter.v;
      },
    }, 0.3)
    // exit: loader pops, content lifts away, curtain closes into the center
    .to(".loader__logo", { scale: 1.25, duration: 0.5, ease: "back.out(3)" })
    .to(".loader__spinner", { opacity: 0, duration: 0.3 }, "<")
    .to([".preloader__name", ".preloader__meta"], { y: -16, opacity: 0, duration: 0.5, ease: "power3.in", stagger: 0.05 }, "<0.1")
    .to(".loader", { scale: 0.85, opacity: 0, duration: 0.6, ease: "power3.in" }, "<0.15")
    .to(".preloader", { autoAlpha: 0, duration: 0.8, ease: "power2.inOut" }, "<0.3")
    .add(() => {
      document.body.classList.remove("is-loading");
      $(".preloader").style.pointerEvents = "none";
      lenis && lenis.start();
    }, "<0.3")
    .from(".avatar", { scale: 0.4, opacity: 0, filter: "blur(20px)", duration: 1.6, ease: "expo.out" }, "<0.1")
    .from(".avatar__ring", { rotate: -180, duration: 1.8 }, "<")
    .from(".avatar__orbit", { scale: 0.6, opacity: 0, duration: 1.6 }, "<0.2")
    .from(".avatar__status", { y: 20, opacity: 0, duration: 0.9 }, "<0.4")
    .from(".chip-float", { scale: 0, opacity: 0, duration: 1, stagger: 0.12, ease: "back.out(2)" }, "<0.1")
    .to(".hero .badge", { opacity: 1, y: 0, duration: 1 }, "<")
    .from(".hero__title .line__in", { yPercent: 110, rotate: 3, duration: 1.3, stagger: 0.12 }, "<0.1")
    .to([".hero__intro", ".hero__cta", ".hero__meta"], { opacity: 1, y: 0, duration: 1.1, stagger: 0.1 }, "<0.3")
    .from(".nav > *", { y: -40, opacity: 0, duration: 1, stagger: 0.08 }, "<")
    .add(() => $(".preloader").remove());

  /* ---------------------------------------------------------
     Scroll-driven animations
     --------------------------------------------------------- */
  // Progress bar
  gsap.to(".scroll-progress", {
    scaleX: 1, ease: "none",
    scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 },
  });

  // Nav: background + hide on scroll down
  const nav = $(".nav");
  ScrollTrigger.create({
    start: 80,
    end: "max",
    onUpdate: (self) => {
      nav.classList.toggle("is-scrolled", self.scroll() > 80);
      if (!document.body.classList.contains("menu-open")) {
        nav.classList.toggle("is-hidden", self.direction === 1 && self.scroll() > 600);
      }
    },
  });

  // Active nav link
  $$(".nav__links a").forEach((link) => {
    const sec = $(link.getAttribute("href"));
    if (!sec) return;
    ScrollTrigger.create({
      trigger: sec, start: "top 50%", end: "bottom 50%",
      onToggle: (s) => link.classList.toggle("is-active", s.isActive),
    });
  });

  // Hero parallax on leave
  gsap.to([".avatar", ".hero .badge", ".hero__title"], {
    yPercent: -25, ease: "none", stagger: 0.04,
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });
  gsap.to(".hero__glow--a", {
    yPercent: 40, xPercent: -20, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });

  // Marquee with scroll-velocity reaction
  const marquee = gsap.to(".marquee__track", { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
  let skewTo = gsap.quickTo(".marquee__track", "skewX", { duration: 0.5, ease: "power3" });
  ScrollTrigger.create({
    trigger: ".marquee", start: "top bottom", end: "bottom top",
    onUpdate: (self) => {
      const v = self.getVelocity();
      const dir = self.direction;
      gsap.to(marquee, { timeScale: dir * Math.min(4, 1 + Math.abs(v) / 400), duration: 0.2, overwrite: true });
      gsap.to(marquee, { timeScale: dir, duration: 1.2, delay: 0.25 });
      skewTo(gsap.utils.clamp(-10, 10, v / -250));
      clearTimeout(window.__skew);
      window.__skew = setTimeout(() => skewTo(0), 160);
    },
  });

  // Section titles (line reveal)
  $$(".split-lines").forEach((el) => {
    if (el.closest(".hero")) return;
    gsap.from($$(".line__in", el), {
      yPercent: 110, rotate: 3, duration: 1.2, ease: "expo.out", stagger: 0.1,
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });

  // Section labels
  $$(".section__label").forEach((el) =>
    gsap.from(el, { opacity: 0, x: -20, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } })
  );

  // About statement: words light up while scrolling
  gsap.to(".about__statement .word", {
    opacity: 1, stagger: 0.1, ease: "none",
    scrollTrigger: { trigger: ".about__statement", start: "top 80%", end: "bottom 45%", scrub: true },
  });

  // Counters
  $$(".js-count").forEach((el) => {
    const to = +el.dataset.to;
    const o = { v: 0 };
    gsap.to(o, {
      v: to, duration: 2, ease: "power3.out",
      onUpdate: () => (el.textContent = Math.round(o.v)),
      scrollTrigger: { trigger: el, start: "top 90%" },
    });
  });
  gsap.from(".stat", {
    y: 50, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out",
    scrollTrigger: { trigger: ".about__grid", start: "top 85%" },
  });
  gsap.from(".mini-card", {
    y: 80, opacity: 0, duration: 1.1, stagger: 0.12, ease: "expo.out",
    scrollTrigger: { trigger: ".about__cards", start: "top 85%" },
  });

  // Featured projects — sticky stacking cards
  const scards = $$(".scard");
  scards.forEach((card, i) => {
    card.style.setProperty("--i", i);
    const inner = $(".scard__inner", card);
    const shade = document.createElement("div");
    shade.className = "scard__shade";
    inner.appendChild(shade);

    // entrance
    gsap.from(inner, {
      y: 140, rotateX: -10, transformPerspective: 1200, transformOrigin: "50% 0%", duration: 1.3, ease: "expo.out",
      scrollTrigger: { trigger: card, start: "top 92%" },
    });
    gsap.from($$(".scard__body > *, .scard__cta", card), {
      y: 30, opacity: 0, duration: 1, stagger: 0.07, ease: "power3.out",
      scrollTrigger: { trigger: card, start: "top 70%" },
    });

    // shrink + dim as the next cards stack on top
    if (i < scards.length - 1) {
      const last = scards[scards.length - 1];
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: () => "top " + parseFloat(getComputedStyle(card).top),
          endTrigger: last,
          end: () => "top " + parseFloat(getComputedStyle(last).top),
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      tl.to(card, { scale: 0.86 + i * 0.02, ease: "none" }, 0)
        .to(shade, { opacity: 0.55, ease: "none" }, 0);
    }
  });

  // Bento cards entrance
  ScrollTrigger.batch(".bcard", {
    start: "top 92%",
    onEnter: (batch) =>
      gsap.fromTo(batch,
        { y: 80, scale: 0.92, clipPath: "inset(12% 12% 12% 12% round 22px)" },
        { y: 0, scale: 1, clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.3, stagger: 0.08, ease: "expo.out", clearProps: "clipPath,transform" }),
    once: true,
  });

  // Process — horizontal scroll on desktop
  const mm = gsap.matchMedia();
  mm.add("(min-width: 861px)", () => {
    const track = $(".process__track");
    const distance = () => track.scrollWidth - (window.innerWidth - track.getBoundingClientRect().left) + parseFloat(getComputedStyle($(".process__pin")).paddingRight);
    const tween = gsap.to(track, {
      x: () => -Math.max(0, distance()),
      ease: "none",
      scrollTrigger: {
        trigger: ".process",
        start: "top top",
        end: () => "+=" + Math.max(1, distance()),
        pin: ".process__pin",
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    });
    $$(".step").forEach((step, i) => {
      gsap.from($(".step__num", step), {
        yPercent: 60, opacity: 0, duration: 1, ease: "expo.out",
        scrollTrigger: { trigger: step, containerAnimation: tween, start: "left 90%" },
      });
    });
  });
  mm.add("(max-width: 860px)", () => {
    gsap.utils.toArray(".step").forEach((s) =>
      gsap.from(s, { y: 60, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: s, start: "top 88%" } })
    );
  });

  // Experience timeline — the line draws itself, nodes light up as you reach them
  gsap.to(".tl__line b", {
    scaleY: 1, ease: "none",
    scrollTrigger: { trigger: ".tl", start: "top 60%", end: "bottom 60%", scrub: 0.6 },
  });
  const isMobileTl = () => window.matchMedia("(max-width: 860px)").matches;
  $$(".tl__item").forEach((item, i) => {
    const fromSide = isMobileTl() ? 40 : (i % 2 === 0 ? 90 : -90);
    ScrollTrigger.create({
      trigger: item, start: "top 60%",
      onEnter: () => item.classList.add("is-active"),
      onLeaveBack: () => item.classList.remove("is-active"),
    });
    gsap.from($(".tl__card", item), {
      x: fromSide, opacity: 0, rotateY: i % 2 === 0 ? -12 : 12, transformPerspective: 1000,
      duration: 1.3, ease: "expo.out",
      scrollTrigger: { trigger: item, start: "top 80%" },
    });
    gsap.from($$(".tl__head, .tl__role, .tl__desc, .tl__tags li", item), {
      y: 20, opacity: 0, duration: 0.8, stagger: 0.04, ease: "power3.out",
      scrollTrigger: { trigger: item, start: "top 75%" },
    });
    gsap.from($(".tl__year", item), {
      y: 60, opacity: 0, duration: 1.2, ease: "expo.out",
      scrollTrigger: { trigger: item, start: "top 80%" },
    });
    gsap.from($(".tl__node", item), {
      scale: 0, duration: 0.8, ease: "back.out(3)",
      scrollTrigger: { trigger: item, start: "top 75%" },
    });
  });
  gsap.from(".toolbox__col", {
    y: 60, opacity: 0, duration: 1, stagger: 0.1, ease: "expo.out",
    scrollTrigger: { trigger: ".toolbox", start: "top 85%" },
  });

  // Contact title
  gsap.from(".contact__title .char", {
    yPercent: 115, duration: 1.2, ease: "expo.out", stagger: 0.025,
    scrollTrigger: { trigger: ".contact__title", start: "top 80%" },
  });
  gsap.fromTo(".contact__mail", { y: 40, autoAlpha: 0 }, {
    y: 0, autoAlpha: 1, duration: 1, ease: "power3.out",
    scrollTrigger: { trigger: ".contact__mail", start: "top 95%" },
  });
  gsap.fromTo(".contact__links a", { y: 30, autoAlpha: 0 }, {
    y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.06, ease: "power3.out",
    scrollTrigger: { trigger: ".contact__links", start: "top 98%" },
  });

  // Footer giant word
  gsap.from(".footer__big", {
    yPercent: 60, opacity: 0, ease: "none",
    scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true },
  });

  /* ---------------------------------------------------------
     Pointer effects (desktop only)
     --------------------------------------------------------- */
  if (isFinePointer && !reduceMotion) {
    const cursor = $(".cursor");
    const dot = $(".cursor-dot");
    const label = $(".cursor__label");
    const cx = gsap.quickTo(cursor, "x", { duration: 0.45, ease: "power3" });
    const cy = gsap.quickTo(cursor, "y", { duration: 0.45, ease: "power3" });
    const dx = gsap.quickTo(dot, "x", { duration: 0.08 });
    const dy = gsap.quickTo(dot, "y", { duration: 0.08 });

    let shown = false;
    window.addEventListener("mousemove", (e) => {
      if (!shown) { shown = true; gsap.to([cursor, dot], { opacity: 1, duration: 0.4 }); }
      cx(e.clientX); cy(e.clientY); dx(e.clientX); dy(e.clientY);
    });

    document.addEventListener("mouseover", (e) => {
      const view = e.target.closest("[data-cursor]");
      const hover = e.target.closest("a, button, [data-hover]");
      cursor.classList.toggle("is-view", !!view);
      cursor.classList.toggle("is-hover", !view && !!hover);
      if (view) label.textContent = view.dataset.cursor;
    });
    document.addEventListener("mouseleave", () => gsap.to([cursor, dot], { opacity: 0, duration: 0.3 }));
    document.addEventListener("mouseenter", () => gsap.to([cursor, dot], { opacity: 1, duration: 0.3 }));

    // Magnetic elements
    $$("[data-magnetic]").forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.35);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
      });
      el.addEventListener("mouseleave", () => { xTo(0); yTo(0); });
    });

    // Tilt + spotlight cards
    $$("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", px * 100 + "%");
        card.style.setProperty("--my", py * 100 + "%");
        gsap.to(card, { rotateY: (px - 0.5) * 10, rotateX: (0.5 - py) * 10, transformPerspective: 900, duration: 0.6, ease: "power3.out" });
      });
      card.addEventListener("mouseleave", () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.9, ease: "elastic.out(1, 0.5)" }));
    });

    // Hero glow follows the mouse slightly
    const glowX = gsap.quickTo(".hero__glow--a", "x", { duration: 2, ease: "power2" });
    const glowY = gsap.quickTo(".hero__glow--a", "y", { duration: 2, ease: "power2" });
    $(".hero").addEventListener("mousemove", (e) => {
      glowX((e.clientX / window.innerWidth - 0.5) * 160);
      glowY((e.clientY / window.innerHeight - 0.5) * 160);
    });
  }

  // Fit the giant footer word to the viewport width
  const fitFooter = () => {
    const el = $(".footer__big");
    if (!el) return;
    el.style.fontSize = "";
    const avail = el.clientWidth;
    const need = el.scrollWidth;
    if (need > avail) el.style.fontSize = parseFloat(getComputedStyle(el).fontSize) * (avail / need) * 0.98 + "px";
  };
  fitFooter();
  window.addEventListener("resize", fitFooter);

  // Refresh after images/fonts load (layout shifts)
  window.addEventListener("load", () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fitFooter(); ScrollTrigger.refresh(); });
})();
