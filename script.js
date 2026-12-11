(() => {
  const loader = document.querySelector('.page-loader');
  const loadStartedAt = Date.now();
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  let loaderDismissed = false;
  let loaderProgress = 0;
  const progressFill = document.getElementById('loader-progress-fill');
  const progressLabel = document.getElementById('loader-percent');
  const progressTimer = window.setInterval(() => {
    if (loaderProgress < 92) {
      loaderProgress = Math.min(92, loaderProgress + (loaderProgress < 55 ? 3 : 1));
      if (progressFill) progressFill.style.width = loaderProgress + '%';
      if (progressLabel) progressLabel.textContent = String(loaderProgress).padStart(2, '0');
    }
  }, 55);
  const dismissLoader = () => {
    if (loaderDismissed) return;
    loaderDismissed = true;
    window.clearInterval(progressTimer);
    loaderProgress = 100;
    if (progressFill) progressFill.style.width = '100%';
    if (progressLabel) progressLabel.textContent = '100';
    const wait = Math.max(0, 1150 - (Date.now() - loadStartedAt));
    window.setTimeout(() => {
      loader?.classList.add('done');
      document.body.classList.add('page-ready');
    }, wait);
  };
  if (document.readyState === 'complete') dismissLoader();
  else window.addEventListener('load', dismissLoader, { once: true });
  // Safety release if a third-party asset stalls the browser's load event.
  window.setTimeout(dismissLoader, 6500);

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }



  // Scroll-driven product assembly: each object joins the same plate in the
  // exact order shown in the supplied section references. The fallback below
  // works without GSAP; when GSAP is available the same scroll progress is used.
  const assembly = document.querySelector('.assembly-experience');
  if (assembly) {
    const dish = assembly.querySelector('.assembly-main-dish');
    const itemDefinitions = [
      { selector: '.assembly-cup', start: .58 },
      { selector: '.assembly-bowl', start: 1.58 },
      { selector: '.assembly-spoon', start: 2.58 },
      { selector: '.assembly-fork', start: 2.58 },
      { selector: '.assembly-side-dish', start: 3.58 }
    ];
    const items = itemDefinitions.map(def => ({ ...def, element: assembly.querySelector(def.selector) })).filter(item => item.element);
    const copy = [
      ['01 / OUR BELIEF', 'Good things<br>should leave<br><em>good memories.</em>', 'A simple serving plate. The foundation for a thoughtful table.'],
      ['02 / FIRST ADDITION', 'A place for<br><em>every pour.</em>', 'The cup glides onto the dish and settles into the arrangement.'],
      ['03 / THOUGHTFUL SERVING', 'A little bowl<br><em>of goodness.</em>', 'A serving bowl joins the plate, ready for prasadam, snacks and little things worth sharing.'],
      ['04 / THE FINISHING TOUCH', 'Made for<br><em>sharing.</em>', 'A spoon and fork arrive together, completing the mindful table.'],
      ['05 / THE LITTLE DETAILS', 'Small details.<br><em>Warm moments.</em>', 'A little side dish for the details that make every gathering special.'],
      ['06 / THE COMPLETE SET', 'Everything<br><em>in its place.</em>', 'A thoughtful serving arrangement, brought together one piece at a time.']
    ];
    const title = document.getElementById('assembly-title');
    const kicker = document.getElementById('assembly-kicker');
    const description = document.getElementById('assembly-description');
    const current = document.getElementById('assembly-current');
    const fill = assembly.querySelector('.assembly-progress-fill');
    let ticking = false;
    let previousStep = -1;

    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    const easeOut = value => 1 - Math.pow(1 - value, 3);
    const easeBack = value => {
      const c1 = 1.35, c3 = c1 + 1;
      return 1 + c3 * Math.pow(value - 1, 3) + c1 * Math.pow(value - 1, 2);
    };

    function updateAssembly() {
      const rect = assembly.getBoundingClientRect();
      const travel = Math.max(1, assembly.offsetHeight - window.innerHeight);
      const progress = clamp(-rect.top / travel, 0, 1);
      const stage = progress * 5;
      const activeStep = Math.min(5, Math.floor(stage + .0001));

      if (activeStep !== previousStep) {
        if (title) {
          title.innerHTML = copy[activeStep][1];
          title.dataset.step = String(activeStep);
        }
        if (kicker) kicker.textContent = copy[activeStep][0];
        if (description) description.textContent = copy[activeStep][2];
        if (current) current.textContent = String(activeStep + 1).padStart(2, '0');
        previousStep = activeStep;
      }
      if (fill) fill.style.width = `${progress * 100}%`;

      if (dish) {
        const reveal = easeOut(clamp(stage / .55, 0, 1));
        dish.style.opacity = String(reveal);
        dish.style.transform = `rotateX(58deg) rotateZ(-12deg) translate3d(0,${48 * (1-reveal)}px,0) scale(${.82 + .18*reveal})`;
      }

      items.forEach(({ element, start }) => {
        const local = clamp((stage - start) / .55, 0, 1);
        const eased = easeOut(local);
        const overshoot = local > 0 && local < 1 ? easeBack(local) : eased;
        const isCutlery = element.matches('.assembly-spoon, .assembly-fork');
        const fromX = element.matches('.assembly-cup, .assembly-side-dish') ? 80 : (isCutlery ? 45 : -85);
        const fromY = element.matches('.assembly-cup') ? -150 : (isCutlery ? 100 : -115);
        const fromRotation = element.matches('.assembly-fork') ? 34 : (element.matches('.assembly-spoon') ? -32 : -18);
        element.style.visibility = local > 0 ? 'visible' : 'hidden';
        element.style.opacity = String(eased);
        element.style.transform = `translate3d(${fromX * (1-overshoot)}px,${fromY * (1-overshoot)}px,0) scale(${.45 + .55*overshoot}) rotate(${fromRotation * (1-overshoot)}deg)`;
      });
      ticking = false;
    }

    function requestAssemblyUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateAssembly);
      }
    }
    window.addEventListener('scroll', requestAssemblyUpdate, { passive: true });
    window.addEventListener('resize', requestAssemblyUpdate);
    updateAssembly();
  }

  // Each product has its own scroll-triggered entrance. The scene animation
  // is reset when it leaves the viewport so visitors see the motion again
  // when scrolling back; products already present in a scene remain settled.
  const productScenes = document.querySelectorAll('.product-scene');
  if (productScenes.length) {
    if ('IntersectionObserver' in window) {
      const sceneObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.32) {
            entry.target.classList.remove('scene-visible');
            // Force a style boundary so the entrance keyframes can replay.
            void entry.target.offsetWidth;
            entry.target.classList.add('scene-visible');
          } else if (entry.intersectionRatio < 0.12) {
            entry.target.classList.remove('scene-visible');
          }
        });
      }, { threshold: [0, 0.12, 0.32, 0.55] });
      productScenes.forEach(scene => sceneObserver.observe(scene));
    } else {
      productScenes.forEach(scene => scene.classList.add('scene-visible'));
    }
  }

  // GSAP enhances the cinematic motion when the CDN is reachable.
  if (window.gsap) {
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro.from('.hero-copy .eyebrow', { y: 20, opacity: 0, duration: .7 })
      .from('.hero-title span, .hero-title em', { y: 55, opacity: 0, stagger: .12, duration: .9 }, '-=.35')
      .from('.hero-sub, .hero-actions', { y: 20, opacity: 0, stagger: .15, duration: .7 }, '-=.4')
      .from('.hero-product-image-wrap', { scale: .72, y: 55, opacity: 0, duration: 1.25, ease: 'back.out(1.25)' }, '-=1');
    if (window.ScrollTrigger) {
      gsap.to('.hero-product-image-wrap', { y: -34, rotate: 2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
      gsap.from('.product-cluster', { x: 140, opacity: 0, duration: 1.2, scrollTrigger: { trigger: '.product-visual', start: 'top 70%' } });
      gsap.from('.devotion-image', { x: -55, opacity: 0, duration: 1, scrollTrigger: { trigger: '.devotion', start: 'top 70%' } });
      gsap.from('.promise-list div', { x: 35, opacity: 0, stagger: .15, duration: .7, scrollTrigger: { trigger: '.promise-list', start: 'top 80%' } });
      gsap.from('.category-card', { y: 35, opacity: 0, stagger: .12, duration: .8, scrollTrigger: { trigger: '.category-row', start: 'top 85%' } });
    }
  }
})();