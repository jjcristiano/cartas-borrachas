/* =========================================================
   Cartas Borrachas — Game Logic, 3D Animations, Swipe & SFX
   ========================================================= */

(() => {
  'use strict';

  /** 52 playable cards (Nº 02–53). Nº 01 ("Cómo se juega") lives in the ? modal. */
  const ALL_CARDS = [
    { id: 2,  number: 'Nº 02', category: 'votación' },
    { id: 3,  number: 'Nº 03', category: 'clásica' },
    { id: 4,  number: 'Nº 04', category: 'picante' },
    { id: 5,  number: 'Nº 05', category: 'comodín' },
    { id: 6,  number: 'Nº 06', category: 'picante' },
    { id: 7,  number: 'Nº 07', category: 'votación' },
    { id: 8,  number: 'Nº 08', category: 'regla' },
    { id: 9,  number: 'Nº 09', category: 'caos' },
    { id: 10, number: 'Nº 10', category: 'votación' },
    { id: 11, number: 'Nº 11', category: 'picante' },
    { id: 12, number: 'Nº 12', category: 'caos' },
    { id: 13, number: 'Nº 13', category: 'caos' },
    { id: 14, number: 'Nº 14', category: 'votación' },
    { id: 15, number: 'Nº 15', category: 'comodín' },
    { id: 16, number: 'Nº 16', category: 'caos' },
    { id: 17, number: 'Nº 17', category: 'clásica' },
    { id: 18, number: 'Nº 18', category: 'regla' },
    { id: 19, number: 'Nº 19', category: 'picante' },
    { id: 20, number: 'Nº 20', category: 'votación' },
    { id: 21, number: 'Nº 21', category: 'caos' },
    { id: 22, number: 'Nº 22', category: 'regla' },
    { id: 23, number: 'Nº 23', category: 'comodín' },
    { id: 24, number: 'Nº 24', category: 'votación' },
    { id: 25, number: 'Nº 25', category: 'caos' },
    { id: 26, number: 'Nº 26', category: 'caos' },
    { id: 27, number: 'Nº 27', category: 'votación' },
    { id: 28, number: 'Nº 28', category: 'picante' },
    { id: 29, number: 'Nº 29', category: 'clásica' },
    { id: 30, number: 'Nº 30', category: 'picante' },
    { id: 31, number: 'Nº 31', category: 'votación' },
    { id: 32, number: 'Nº 32', category: 'clásica' },
    { id: 33, number: 'Nº 33', category: 'caos' },
    { id: 34, number: 'Nº 34', category: 'clásica' },
    { id: 35, number: 'Nº 35', category: 'picante' },
    { id: 36, number: 'Nº 36', category: 'votación' },
    { id: 37, number: 'Nº 37', category: 'comodín' },
    { id: 38, number: 'Nº 38', category: 'clásica' },
    { id: 39, number: 'Nº 39', category: 'picante' },
    { id: 40, number: 'Nº 40', category: 'votación' },
    { id: 41, number: 'Nº 41', category: 'votación' },
    { id: 42, number: 'Nº 42', category: 'regla' },
    { id: 43, number: 'Nº 43', category: 'clásica' },
    { id: 44, number: 'Nº 44', category: 'clásica' },
    { id: 45, number: 'Nº 45', category: 'comodín' },
    { id: 46, number: 'Nº 46', category: 'votación' },
    { id: 47, number: 'Nº 47', category: 'clásica' },
    { id: 48, number: 'Nº 48', category: 'caos' },
    { id: 49, number: 'Nº 49', category: 'caos' },
    { id: 50, number: 'Nº 50', category: 'votación' },
    { id: 51, number: 'Nº 51', category: 'picante' },
    { id: 52, number: 'Nº 52', category: 'caos' },
    { id: 53, number: 'Nº 53', category: 'caos' },
  ].map((c) => ({
    ...c,
    image: `assets/cards/card-${String(c.id).padStart(2, '0')}.webp`,
  }));

  const CATEGORY_LABELS = {
    picante:  '🌶️ Picante',
    caos:     '⚡ Caos',
    votación: '👆 Votación',
    clásica:  '🍻 Clásica',
    comodín:  '🃏 Comodín',
    regla:    '📌 Regla',
  };

  // DOM References
  const $ = (id) => document.getElementById(id);
  const deckCounter   = $('deck-counter');
  const counterText   = $('counter-text');
  const categoryTag   = $('category-tag');
  const cardWrapper   = $('active-card-wrapper');
  const activeCard    = $('active-card');
  const cardFrontImg  = $('card-front-img');
  const discardSlot   = $('discard-slot');
  const shuffleFan    = $('shuffle-fan');
  const emptyDeckCard = $('empty-deck-card');
  const tapHint       = $('tap-hint');

  const stack1        = $('stack-1');
  const stack2        = $('stack-2');
  const stack3        = $('stack-3');

  const btnDraw       = $('btn-draw');
  const btnDrawLabel  = $('btn-draw-label');
  const btnPrev       = $('btn-prev');
  const btnShuffle    = $('btn-shuffle');
  const btnRestart    = $('btn-restart');
  const btnRules      = $('btn-rules');
  const btnCloseRules = $('btn-close-rules');
  const btnSound      = $('btn-sound');
  const rulesModal    = $('rules-modal');
  const toastEl       = $('toast');
  const canvas        = $('confetti-canvas');

  // Game State
  let deck = [];
  let currentIndex = -1; // -1 = fresh pink back, 0..51 = card shown, 52 = finished
  let isAnimating = false;
  let soundEnabled = true;
  let flyDirectionToggle = 1;
  let toastTimer = null;

  const preloadedUrls = new Set();

  /* =========================================================
     Cryptographically Fair Fisher-Yates Shuffle
     ========================================================= */
  function randomInt(max) {
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function shuffleCards(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function preloadImage(src) {
    if (preloadedUrls.has(src)) return;
    preloadedUrls.add(src);
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
  }

  function preloadUpcoming(fromIndex, count = 5) {
    for (let i = Math.max(0, fromIndex); i < Math.min(deck.length, fromIndex + count); i++) {
      preloadImage(deck[i].image);
    }
  }

  /* =========================================================
     Synthesized Web Audio SFX (Zero External Audio Files)
     ========================================================= */
  const SoundFX = (() => {
    let ctx = null;

    function getCtx() {
      if (!soundEnabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }

    function noiseBurst(c, duration, freq, q, gainPeak, startOffset = 0) {
      const sampleRate = c.sampleRate;
      const len = Math.floor(sampleRate * duration);
      const buffer = c.createBuffer(1, len, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.5);
      }
      const src = c.createBufferSource();
      src.buffer = buffer;

      const filter = c.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq, c.currentTime + startOffset);
      filter.Q.setValueAtTime(q, c.currentTime + startOffset);

      const gain = c.createGain();
      gain.gain.setValueAtTime(0.0001, c.currentTime + startOffset);
      gain.gain.exponentialRampToValueAtTime(gainPeak, c.currentTime + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + startOffset + duration);

      src.connect(filter).connect(gain).connect(c.destination);
      src.start(c.currentTime + startOffset);
    }

    function tone(c, freq, duration, type, gainPeak, startOffset = 0, freqEnd = null) {
      const osc = c.createOscillator();
      const gain = c.createGain();
      const t0 = c.currentTime + startOffset;
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (freqEnd) {
        osc.frequency.exponentialRampToValueAtTime(freqEnd, t0 + duration);
      }
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(gainPeak, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(gain).connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + duration + 0.02);
    }

    return {
      playFlip(category) {
        const c = getCtx();
        if (!c) return;
        // Soft paper swoosh
        noiseBurst(c, 0.14, 1500, 1.2, 0.13, 0);
        // Crisp card snap right as face reveals
        tone(c, 340, 0.09, 'triangle', 0.11, 0.14, 520);
        // Subtle celebratory sparkle for high-energy categories
        if (category === 'picante' || category === 'comodín' || category === 'caos') {
          tone(c, 660, 0.11, 'sine', 0.06, 0.22);
          tone(c, 880, 0.16, 'sine', 0.06, 0.29);
        }
      },
      playBack() {
        const c = getCtx();
        if (!c) return;
        noiseBurst(c, 0.1, 1100, 1.4, 0.09, 0);
        tone(c, 420, 0.08, 'triangle', 0.07, 0.04, 300);
      },
      playShuffle() {
        const c = getCtx();
        if (!c) return;
        for (let i = 0; i < 7; i++) {
          noiseBurst(c, 0.055, 1300 + i * 160, 2.2, 0.11, i * 0.058);
        }
        tone(c, 520, 0.12, 'triangle', 0.08, 0.45, 740);
      },
      playComplete() {
        const c = getCtx();
        if (!c) return;
        [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
          tone(c, n, 0.2, 'triangle', 0.09, i * 0.09);
        });
      },
    };
  })();

  function haptic(pattern = 12) {
    if (navigator.vibrate) {
      try {
        navigator.vibrate(pattern);
      } catch (_) {
        // Ignore on unsupported browsers
      }
    }
  }

  /* =========================================================
     Hand-Drawn Doodle Confetti Burst (Canvas)
     ========================================================= */
  const Confetti = (() => {
    const ctx = canvas.getContext('2d');
    const COLORS = ['#F17FB2', '#FFD84D', '#3DA95D', '#E3413C', '#2DB7C4', '#FFFFFF'];
    let particles = [];
    let rafId = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener('resize', resize);
    resize();

    function drawStar(x, y, r, rot) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a1 = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const a2 = a1 + Math.PI / 5;
        ctx.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
        ctx.lineTo(Math.cos(a2) * (r * 0.46), Math.sin(a2) * (r * 0.46));
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function drawHeart(x, y, r, rot) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.moveTo(0, r * 0.85);
      ctx.bezierCurveTo(-r * 1.3, r * 0.1, -r * 1.1, -r * 0.95, 0, -r * 0.3);
      ctx.bezierCurveTo(r * 1.1, -r * 0.95, r * 1.3, r * 0.1, 0, r * 0.85);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function tick() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles = particles.filter((p) => p.life > 0);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.rot += p.vrot;
        p.life -= p.decay;

        const alpha = Math.max(0, Math.min(1, p.life * 1.6));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.strokeStyle = '#282121';
        ctx.lineWidth = 1.6;

        if (p.shape === 'star') {
          drawStar(p.x, p.y, p.size, p.rot);
        } else if (p.shape === 'heart') {
          drawHeart(p.x, p.y, p.size * 0.85, p.rot);
        } else if (p.shape === 'pill') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.beginPath();
          ctx.roundRect(-p.size, -p.size * 0.42, p.size * 2, p.size * 0.84, p.size * 0.42);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.62, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      if (particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function burst(count = 16, originRect = null) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = originRect || cardWrapper.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.45;
      const shapes = ['star', 'heart', 'dot', 'pill'];

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = 3.6 + Math.random() * 6.2;
        particles.push({
          x: cx + Math.cos(angle) * (rect.width * 0.18),
          y: cy + Math.sin(angle) * (rect.height * 0.14),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.6,
          gravity: 0.18 + Math.random() * 0.08,
          size: 5 + Math.random() * 4.5,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.18,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          life: 1,
          decay: 0.018 + Math.random() * 0.012,
        });
      }

      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    return { burst };
  })();

  /* =========================================================
     UI Helpers
     ========================================================= */
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 1700);
  }

  function updateStackDepth() {
    const remaining = currentIndex < 0 ? deck.length : Math.max(0, deck.length - 1 - currentIndex);
    stack1.classList.toggle('is-hidden', remaining < 1);
    stack2.classList.toggle('is-hidden', remaining < 6);
    stack3.classList.toggle('is-hidden', remaining < 18);
  }

  function setCategoryRibbon(text, categoryKey = null, animate = true) {
    categoryTag.textContent = text;
    if (categoryKey) {
      categoryTag.dataset.cat = categoryKey;
    } else {
      delete categoryTag.dataset.cat;
    }
    if (animate) {
      categoryTag.classList.remove('is-pop');
      void categoryTag.offsetWidth;
      categoryTag.classList.add('is-pop');
    }
  }

  function updateControls() {
    const total = deck.length;
    if (currentIndex < 0) {
      counterText.textContent = `${total} cartas`;
      btnDrawLabel.textContent = 'Sacar carta';
      btnPrev.disabled = true;
      tapHint.textContent = 'Tocá el mazo para sacar tu primera carta';
      tapHint.classList.remove('is-subtle');
      cardWrapper.setAttribute('aria-label', 'Sacar la primera carta al azar');
    } else if (currentIndex >= total) {
      counterText.textContent = `${total} / ${total}`;
      btnDrawLabel.textContent = 'Mezclar de nuevo';
      btnPrev.disabled = false;
      tapHint.textContent = '¡Ronda completada!';
      tapHint.classList.add('is-subtle');
    } else {
      counterText.textContent = `${currentIndex + 1} / ${total}`;
      btnDrawLabel.textContent = currentIndex === total - 1 ? 'Última carta' : 'Otra carta';
      btnPrev.disabled = currentIndex <= 0;
      tapHint.textContent = 'Tocá o deslizá la carta para pasar';
      tapHint.classList.add('is-subtle');
      const card = deck[currentIndex];
      cardWrapper.setAttribute('aria-label', `${card.number}, categoría ${card.category}. Tocá para sacar otra carta`);
    }

    // Subtle counter bump
    deckCounter.classList.remove('is-bump');
    void deckCounter.offsetWidth;
    deckCounter.classList.add('is-bump');
    setTimeout(() => deckCounter.classList.remove('is-bump'), 220);

    updateStackDepth();
  }

  function spawnDiscardFlyer(imgSrc, direction = 1, startX = 0, startY = 0, startRot = 0) {
    const flyer = document.createElement('div');
    flyer.className = `discard-flyer ${direction >= 0 ? 'discard-flyer--right' : 'discard-flyer--left'}`;
    flyer.style.setProperty('--start-x', `${startX}px`);
    flyer.style.setProperty('--start-y', `${startY}px`);
    flyer.style.setProperty('--start-rot', `${startRot}deg`);

    const img = document.createElement('img');
    img.src = imgSrc;
    img.alt = '';
    flyer.appendChild(img);
    discardSlot.appendChild(flyer);

    flyer.addEventListener('animationend', () => flyer.remove(), { once: true });
    setTimeout(() => flyer.remove(), 550);
  }

  /* =========================================================
     Core Card Actions
     ========================================================= */
  function drawNextCard(swipeMeta = null) {
    if (isAnimating) return;

    // If deck is already finished, drawing triggers a fresh reshuffle
    if (currentIndex >= deck.length) {
      resetAndShuffle(true);
      return;
    }

    isAnimating = true;
    cardWrapper.classList.remove('is-idle');

    // If we're on the last card and tapping again -> discard last card & celebrate end of deck
    if (currentIndex === deck.length - 1) {
      const prevCard = deck[currentIndex];
      const dir = swipeMeta ? swipeMeta.dir : flyDirectionToggle;
      flyDirectionToggle *= -1;
      spawnDiscardFlyer(
        prevCard.image,
        dir,
        swipeMeta ? swipeMeta.dx : 0,
        swipeMeta ? swipeMeta.dy : 0,
        swipeMeta ? swipeMeta.rot : 0
      );

      currentIndex = deck.length;
      cardWrapper.style.visibility = 'hidden';
      emptyDeckCard.hidden = false;
      setCategoryRibbon('🎉 ¡Mazo completo!', null, true);
      updateControls();
      SoundFX.playComplete();
      haptic([18, 40, 28]);
      Confetti.burst(34);

      setTimeout(() => {
        isAnimating = false;
      }, 360);
      return;
    }

    const hadRevealedCard = currentIndex >= 0;
    const prevImage = hadRevealedCard ? deck[currentIndex].image : null;

    currentIndex += 1;
    const nextCard = deck[currentIndex];
    preloadUpcoming(currentIndex + 1, 5);

    if (hadRevealedCard) {
      const dir = swipeMeta ? swipeMeta.dir : flyDirectionToggle;
      flyDirectionToggle *= -1;
      spawnDiscardFlyer(
        prevImage,
        dir,
        swipeMeta ? swipeMeta.dx : 0,
        swipeMeta ? swipeMeta.dy : 0,
        swipeMeta ? swipeMeta.rot : 0
      );

      // Snap active card instantaneously back to pink back underneath the flying discard
      activeCard.classList.add('no-transition');
      activeCard.classList.remove('is-flipped');
      cardWrapper.classList.remove('is-flipping');
      cardWrapper.style.transform = '';
      cardFrontImg.src = nextCard.image;
      cardFrontImg.alt = `Carta ${nextCard.number} — ${nextCard.category}`;
      void activeCard.offsetWidth;
      activeCard.classList.remove('no-transition');

      // Flip the fresh card from back -> front on next frame
      requestAnimationFrame(() => {
        cardWrapper.classList.add('is-flipping');
        activeCard.classList.add('is-flipped');
      });
    } else {
      // First draw: flip directly from the resting pink card back
      cardFrontImg.src = nextCard.image;
      cardFrontImg.alt = `Carta ${nextCard.number} — ${nextCard.category}`;
      cardWrapper.classList.remove('is-flipping');
      void cardWrapper.offsetWidth;
      cardWrapper.classList.add('is-flipping');
      activeCard.classList.add('is-flipped');
    }

    SoundFX.playFlip(nextCard.category);
    haptic(14);
    updateControls();

    // Update category tag & pop doodle confetti right as card face reveals (~240ms)
    const isSpecial =
      nextCard.category === 'picante' ||
      nextCard.category === 'caos' ||
      nextCard.category === 'comodín';

    setTimeout(() => {
      setCategoryRibbon(CATEGORY_LABELS[nextCard.category] || nextCard.category, nextCard.category, true);
      Confetti.burst(isSpecial ? 22 : 12);
    }, 220);

    // Unlock interactions early enough to feel super snappy
    setTimeout(() => {
      isAnimating = false;
    }, 420);

    setTimeout(() => {
      cardWrapper.classList.remove('is-flipping');
    }, 680);
  }

  function showPreviousCard() {
    if (isAnimating || currentIndex <= 0) return;

    isAnimating = true;

    // Returning from end-of-deck state back to the last card
    if (currentIndex >= deck.length) {
      emptyDeckCard.hidden = true;
      cardWrapper.style.visibility = '';
      currentIndex = deck.length - 1;
    } else {
      currentIndex -= 1;
    }

    const card = deck[currentIndex];
    cardFrontImg.src = card.image;
    cardFrontImg.alt = `Carta ${card.number} — ${card.category}`;

    activeCard.classList.add('no-transition');
    activeCard.classList.add('is-flipped');
    void activeCard.offsetWidth;
    activeCard.classList.remove('no-transition');

    // Gentle spring pop so the user sees the card switched back
    cardWrapper.animate(
      [
        { transform: 'translateX(-18px) scale(0.95)', opacity: 0.7 },
        { transform: 'translateX(0) scale(1)', opacity: 1 },
      ],
      { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );

    SoundFX.playBack();
    haptic(8);
    setCategoryRibbon(CATEGORY_LABELS[card.category] || card.category, card.category, true);
    updateControls();

    setTimeout(() => {
      isAnimating = false;
    }, 240);
  }

  function resetAndShuffle(withAnimation = true) {
    if (isAnimating) return;

    deck = shuffleCards(ALL_CARDS);
    currentIndex = -1;
    preloadUpcoming(0, 5);

    emptyDeckCard.hidden = true;
    cardWrapper.style.visibility = '';
    cardWrapper.style.transform = '';
    cardWrapper.classList.remove('is-flipping');

    activeCard.classList.add('no-transition');
    activeCard.classList.remove('is-flipped');
    void activeCard.offsetWidth;
    activeCard.classList.remove('no-transition');

    cardFrontImg.src = deck[0].image;
    setCategoryRibbon('Tocá el mazo', null, withAnimation);
    updateControls();

    if (!withAnimation) {
      cardWrapper.classList.add('is-idle');
      return;
    }

    isAnimating = true;
    cardWrapper.classList.remove('is-idle');
    cardWrapper.classList.add('is-shuffling');

    // Trigger 5-card riffle fan animation
    shuffleFan.classList.remove('is-active');
    void shuffleFan.offsetWidth;
    shuffleFan.classList.add('is-active');

    SoundFX.playShuffle();
    haptic([10, 30, 10, 30, 14]);
    showToast('¡Mazo mezclado!');

    setTimeout(() => {
      shuffleFan.classList.remove('is-active');
      cardWrapper.classList.remove('is-shuffling');
      cardWrapper.classList.add('is-idle');
      isAnimating = false;
    }, 700);
  }

  /* =========================================================
     Touch / Pointer Drag, Swipe & Tap Handling
     ========================================================= */
  let pointerActive = false;
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastY = 0;
  let startTime = 0;

  cardWrapper.addEventListener('pointerdown', (e) => {
    if (isAnimating || e.button > 0) return;
    pointerActive = true;
    pointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    lastX = startX;
    lastY = startY;
    startTime = performance.now();
    cardWrapper.setPointerCapture(pointerId);
    cardWrapper.style.transition = 'none';
  });

  cardWrapper.addEventListener('pointermove', (e) => {
    if (!pointerActive || e.pointerId !== pointerId) return;
    lastX = e.clientX;
    lastY = e.clientY;
    const dx = lastX - startX;
    const dy = lastY - startY;

    // Slight resistance on vertical pull so swipe feels weighted like real cardstock
    const dampY = dy * 0.32;
    const rot = Math.max(-18, Math.min(18, dx * 0.055));

    if (Math.hypot(dx, dy) > 6) {
      cardWrapper.classList.remove('is-idle');
      cardWrapper.style.transform = `translate3d(${dx}px, ${dampY}px, 0) rotate(${rot}deg)`;
    }
  });

  function finishPointer(e, canceled = false) {
    if (!pointerActive || e.pointerId !== pointerId) return;
    pointerActive = false;
    try {
      cardWrapper.releasePointerCapture(pointerId);
    } catch (_) {}

    const dx = lastX - startX;
    const dy = lastY - startY;
    const dist = Math.hypot(dx, dy);
    const dt = Math.max(1, performance.now() - startTime);
    const velocityX = Math.abs(dx) / dt; // px/ms

    if (canceled) {
      snapCardBack();
      return;
    }

    // Crisp tap
    if (dist < 14) {
      cardWrapper.style.transition = '';
      cardWrapper.style.transform = '';
      drawNextCard();
      return;
    }

    // Swipe past threshold or quick horizontal flick
    if (Math.abs(dx) > 68 || (Math.abs(dx) > 34 && velocityX > 0.45)) {
      const dir = dx >= 0 ? 1 : -1;
      const rot = Math.max(-18, Math.min(18, dx * 0.055));
      cardWrapper.style.transition = '';
      cardWrapper.style.transform = '';
      drawNextCard({ dir, dx, dy: dy * 0.32, rot });
      return;
    }

    // Otherwise spring gently back to center
    snapCardBack();
  }

  function snapCardBack() {
    cardWrapper.style.transition = 'transform 0.34s cubic-bezier(0.34, 1.56, 0.64, 1)';
    cardWrapper.style.transform = '';
    setTimeout(() => {
      cardWrapper.style.transition = '';
      if (currentIndex < 0) cardWrapper.classList.add('is-idle');
    }, 340);
  }

  cardWrapper.addEventListener('pointerup', (e) => finishPointer(e, false));
  cardWrapper.addEventListener('pointercancel', (e) => finishPointer(e, true));

  // Keyboard accessibility on the card itself
  cardWrapper.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      drawNextCard();
    }
  });

  /* =========================================================
     Button & Modal Listeners
     ========================================================= */
  btnDraw.addEventListener('click', () => drawNextCard());
  btnPrev.addEventListener('click', () => showPreviousCard());
  btnShuffle.addEventListener('click', () => resetAndShuffle(true));
  btnRestart.addEventListener('click', () => resetAndShuffle(true));

  btnSound.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    btnSound.setAttribute('aria-pressed', String(soundEnabled));
    showToast(soundEnabled ? 'Sonido activado' : 'Sonido silenciado');
    if (soundEnabled) SoundFX.playBack();
  });

  function openRules() {
    rulesModal.hidden = false;
    btnCloseRules.focus();
  }

  function closeRules() {
    rulesModal.hidden = true;
    btnRules.focus();
  }

  btnRules.addEventListener('click', openRules);
  btnCloseRules.addEventListener('click', closeRules);
  rulesModal.addEventListener('click', (e) => {
    if (e.target === rulesModal) closeRules();
  });

  window.addEventListener('keydown', (e) => {
    if (!rulesModal.hidden) {
      if (e.key === 'Escape') closeRules();
      return;
    }
    if (e.target.tagName === 'BUTTON') return;
    if (e.key === ' ' || e.key === 'ArrowRight') {
      e.preventDefault();
      drawNextCard();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      showPreviousCard();
    }
  });

  /* =========================================================
     Init
     ========================================================= */
  preloadImage('assets/cards/back.webp');
  preloadImage('assets/cards/card-01.webp');
  resetAndShuffle(false);
})();
