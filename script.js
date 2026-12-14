/* ============================================================
   Felix & Phoebe — interactions
   ============================================================ */

(function () {
  'use strict';

  /* ─── Sticky navigation ─────────────────────────────────── */
  const nav = document.getElementById('siteNav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  const onScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ─── Mobile menu ───────────────────────────────────────── */
  const closeMenu = () => {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('menu-open');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', isOpen);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) closeMenu();
  });

  /* ─── Background music ──────────────────────────────────── */
  const audio = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');

  if (audio && musicToggle) {
    const targetVolume = Math.min(
      1,
      Math.max(0, Number(audio.dataset.volume) || 0.45),
    );
    let fadeTimer = null;

    const setMusicState = (playing) => {
      musicToggle.classList.toggle('is-playing', playing);
      musicToggle.setAttribute('aria-pressed', String(playing));
      const label = playing
        ? 'Pause background music'
        : 'Play background music';
      musicToggle.setAttribute('aria-label', label);
      musicToggle.setAttribute('title', label);
    };

    const fadeIn = () => {
      clearInterval(fadeTimer);
      audio.volume = 0;
      const started = performance.now();
      fadeTimer = setInterval(() => {
        const progress = Math.min(1, (performance.now() - started) / 900);
        audio.volume = targetVolume * progress;
        if (progress === 1) clearInterval(fadeTimer);
      }, 40);
    };

    musicToggle.addEventListener('click', async () => {
      if (!audio.paused) {
        audio.pause();
        return;
      }

      audio.volume = 0;
      try {
        await audio.play();
      } catch (error) {
        setMusicState(false);
      }
    });

    audio.addEventListener('play', () => {
      setMusicState(true);
      fadeIn();
    });

    audio.addEventListener('pause', () => {
      clearInterval(fadeTimer);
      setMusicState(false);
    });

    audio.addEventListener('error', () => {
      musicToggle.hidden = true;
    });

    setMusicState(false);
  }

  /* ─── Active navigation link ────────────────────────────── */
  const sectionIds = ['story', 'details', 'venue', 'entourage', 'FAQ', 'rsvp'];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const links = new Map(
    navLinks.querySelectorAll('a').length
      ? Array.from(navLinks.querySelectorAll('a')).map((a) => [
          a.getAttribute('href').replace('#', ''),
          a,
        ])
      : [],
  );

  const setActiveLink = () => {
    const probe = window.scrollY + window.innerHeight * 0.32;
    let current = '';

    sections.forEach((section) => {
      if (section.offsetTop <= probe) current = section.id;
    });

    links.forEach((link, id) => {
      const active = id === current;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  if (sections.length) {
    setActiveLink();
    window.addEventListener('scroll', setActiveLink, { passive: true });
  }

  /* ─── Story photo toggle ────────────────────────────────── */
  const photoToggle = document.getElementById('storyPhotoToggle');
  const storyImage = document.getElementById('storyImage');
  const storyCaption = document.getElementById('storyCaption');

  if (photoToggle && storyImage && storyCaption) {
    const storyPhotos = [
      {
        src: 'assets/proposal-web.jpg',
        alt: 'Portrait of Felix and Phoebe in Seoul',
        caption: 'Seoul, where it all began',
        width: 1200,
        height: 900,
      },
      {
        src: 'assets/proposal-two-web.jpg',
        alt: 'Felix and Phoebe at the proposal in Seoul',
        caption: 'Our unforgettable memories',
        width: 900,
        height: 1200,
      },
      {
        src: 'assets/ring-web.jpg',
        alt: 'Close-up of the engagement ring',
        caption: 'The ring, and a forever yes',
        width: 900,
        height: 1200,
      },
    ];
    const storyFrame = photoToggle.closest('.story-frame');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let storyIndex = 0;
    let swapping = false;

    storyPhotos.slice(1).forEach(({ src }) => {
      const preload = new Image();
      preload.src = src;
    });

    photoToggle.addEventListener('click', () => {
      if (swapping) return;
      swapping = true;
      storyIndex = (storyIndex + 1) % storyPhotos.length;
      const next = storyPhotos[storyIndex];

      storyFrame?.classList.add('is-swapping');
      photoToggle.classList.add('is-swapping');

      window.setTimeout(
        () => {
          storyImage.src = next.src;
          storyImage.alt = next.alt;
          storyImage.width = next.width;
          storyImage.height = next.height;
          storyCaption.textContent = next.caption;
          storyFrame?.classList.remove('is-swapping');
          photoToggle.classList.remove('is-swapping');
          swapping = false;
        },
        reduceMotion.matches ? 0 : 260,
      );
    });
  }

  /* ─── Scroll reveals ────────────────────────────────────── */
  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* ─── Copy gift details ─────────────────────────────────── */
  const copyButtons = document.querySelectorAll('.copy-btn');

  const legacyCopy = (text) => {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(field);
    return ok;
  };

  const flashCopied = (button, ok) => {
    const original = button.dataset.label || button.textContent;
    const originalLabel =
      button.dataset.aria || button.getAttribute('aria-label');
    const message = ok ? 'Copied' : 'Copy failed';

    button.dataset.label = original;
    button.dataset.aria = originalLabel;
    button.textContent = message;
    if (originalLabel) button.setAttribute('aria-label', message);
    button.classList.toggle('is-copied', ok);

    clearTimeout(button.copyTimer);
    button.copyTimer = setTimeout(() => {
      button.textContent = original;
      if (originalLabel) button.setAttribute('aria-label', originalLabel);
      button.classList.remove('is-copied');
    }, 2200);
  };

  copyButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      const text = button.dataset.copy || '';
      if (!text) return;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await Promise.race([
            navigator.clipboard.writeText(text),
            new Promise((resolve, reject) =>
              setTimeout(() => reject(new Error('Clipboard timeout')), 1200),
            ),
          ]);
          flashCopied(button, true);
          return;
        } catch (error) {
          /* fall through to legacy copy */
        }
      }

      flashCopied(button, legacyCopy(text));
    });
  });

  /* ─── Countdown ─────────────────────────────────────────── */
  const wedding = new Date('2027-02-17T16:00:00+08:00');
  const grid = document.getElementById('countdownGrid');
  const done = document.getElementById('countdownDone');
  const eyebrow = document.querySelector('.countdown .eyebrow');
  const units = {
    days: document.querySelector('[data-unit="days"]'),
    hours: document.querySelector('[data-unit="hours"]'),
    minutes: document.querySelector('[data-unit="minutes"]'),
    seconds: document.querySelector('[data-unit="seconds"]'),
  };

  const pad = (value) => String(value).padStart(2, '0');

  const tick = () => {
    const diff = wedding.getTime() - Date.now();

    if (diff <= 0) {
      Object.values(units).forEach((el) => {
        if (el) el.textContent = '00';
      });
      if (eyebrow) eyebrow.textContent = 'And so the adventure begins';
      if (grid) grid.hidden = true;
      if (done) done.hidden = false;
      return;
    }

    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    if (units.days) units.days.textContent = pad(Math.floor(diff / day));
    if (units.hours)
      units.hours.textContent = pad(Math.floor((diff % day) / hour));
    if (units.minutes)
      units.minutes.textContent = pad(Math.floor((diff % hour) / minute));
    if (units.seconds)
      units.seconds.textContent = pad(Math.floor((diff % minute) / second));

    setTimeout(tick, 1000);
  };

  tick();
})();
