/* ==========================================================================
   My Special Birthday Gift — A Promise From My Queen
   Interactive logic: 22 promises, card flip & keepsake sealing,
   ambient floating petals/sparkles, confetti burst (CDN + offline fallback),
   parallax hero, staggered letter reveal, & gentle Web Audio music toggle.
   ========================================================================== */

const PROMISES_DATA = [
  {
    id: 1,
    number: '01',
    emoji: '🌸',
    title: 'Promise to Always Stay Happy',
    text: 'No matter what situation life brings, you will always take care of your happiness and peace of mind. Never let temporary problems steal your beautiful smile. 🌈',
  },
  {
    id: 2,
    number: '02',
    emoji: '🔥',
    title: 'Promise to Never Give Up',
    text: 'No matter how difficult life becomes, you will never lose hope. You will face every struggle with courage and keep moving forward. 🦋',
  },
  {
    id: 3,
    number: '03',
    emoji: '🎯',
    title: 'Promise to Grow in Your Career',
    text: 'You will always take your career seriously, work hard, keep improving yourself and give your best to achieve every dream you have. 🌟',
  },
  {
    id: 4,
    number: '04',
    emoji: '👑',
    title: 'Promise to Build Your Own Identity',
    text: 'You will work towards becoming so successful that one day you look at yourself and feel truly proud of the person you have become. 🥹',
  },
  {
    id: 5,
    number: '05',
    emoji: '🦋',
    title: 'Promise to Believe in Yourself',
    text: 'No matter what anyone says about you, you will never underestimate your worth. Always believe in yourself and your abilities. 💪',
  },
  {
    id: 6,
    number: '06',
    emoji: '🧠',
    title: 'Promise Not to Overthink Everything',
    text: 'You will not let small things ruin your happiness. You will learn to handle situations calmly and never let unnecessary thoughts steal your peace. ☁️💗',
  },
  {
    id: 7,
    number: '07',
    emoji: '🧸',
    title: 'Promise to Take Care of Yourself',
    text: 'You will take care of your health, food, sleep and rest. You will never become so busy fulfilling responsibilities that you forget to take care of yourself. 🌹',
  },
  {
    id: 8,
    number: '08',
    emoji: '📚',
    title: 'Promise to Keep Learning New Things',
    text: 'Every year, you will learn something new, explore new places, experience new things and become a better version of yourself. 🚀',
  },
  {
    id: 9,
    number: '09',
    emoji: '💌',
    title: 'Promise to Share Everything With Me',
    text: 'Whether you are happy, sad, worried or confused, you will share your feelings with me. You will never feel the need to pretend to be happy in front of me. You can always be your real self. 🥹',
  },
  {
    id: 10,
    number: '10',
    emoji: '🤝',
    title: 'Promise to Understand Each Other',
    text: 'Even when we disagree, we will try to understand each other. We will never let anger make decisions for us or hurt the beautiful bond we share. ❤️',
  },
  {
    id: 11,
    number: '11',
    emoji: '⏳',
    title: 'Promise to Make Time for Each Other',
    text: 'No matter how busy life gets, we will always make time for each other and give our relationship the love and importance it deserves. 💗',
  },
  {
    id: 12,
    number: '12',
    emoji: '👸',
    title: 'Promise to Never Lose Your Self-Respect',
    text: 'You will never lose yourself just to make someone else happy. Your dreams, your choices, your identity and your self-respect will always matter. 💎',
  },
  {
    id: 13,
    number: '13',
    emoji: '🌻',
    title: 'Promise to Enjoy Little Happiness',
    text: 'You will not wait for big achievements to be happy. You will learn to enjoy little moments, small surprises and beautiful memories life gives you every day. 🌈',
  },
  {
    id: 14,
    number: '14',
    emoji: '💰',
    title: 'Promise to Become Financially Independent',
    text: 'You will work hard to become financially strong and independent, so you can make your own decisions with confidence and live life on your own terms. 👑',
  },
  {
    id: 15,
    number: '15',
    emoji: '🫶',
    title: "Promise to Be Each Other's Strength",
    text: "Whenever one of us feels weak, the other will become a source of strength. We will celebrate each other's achievements, support each other's growth and never stop encouraging one another. 🫂",
  },
  {
    id: 16,
    number: '16',
    emoji: '🏡',
    title: 'Promise to Fulfil Our Dreams Together',
    text: "We will fulfil our individual dreams and create new dreams together. We won't just work hard to become successful; we will also travel together, explore new places, enjoy life, laugh together and create countless beautiful memories. ✈️🏖️🌅💕",
  },
  {
    id: 17,
    number: '17',
    emoji: '🥰',
    title: "Promise to Always Bring a Smile to Each Other's Face",
    text: "No matter how busy life gets, we will never stop making each other laugh, bringing happiness into each other's lives and making even the smallest moments special. 🎀",
  },
  {
    id: 18,
    number: '18',
    emoji: '🔐',
    title: 'Promise to Always Trust Each Other',
    text: 'We will build our relationship on trust, not unnecessary doubts or misunderstandings. We will always give each other reasons to feel secure, respected and loved. 💞',
  },
  {
    id: 19,
    number: '19',
    emoji: '🌹',
    title: 'Promise to Accept Each Other Without Trying to Change Each Other',
    text: "We will accept each other's strengths as well as weaknesses. We will never try to change each other, but instead understand one another and help each other become better human beings. ❤️",
  },
  {
    id: 20,
    number: '20',
    emoji: '💗',
    title: 'Promise to Make Every Special Moment Memorable',
    text: 'We will celebrate each other’s birthdays, little and big achievements and every special day of our lives with love. We will always make each other feel special and valued. 🥹',
  },
  {
    id: 21,
    number: '21',
    emoji: '🌍',
    title: 'Promise to Create Beautiful Memories Together',
    text: "We won't spend our entire lives only working, earning money and fulfilling responsibilities. We will travel together, explore new places, learn new things and enjoy every little and big moment of life. 🏕️🌊🌅",
  },
  {
    id: 22,
    number: '22',
    emoji: '♾️',
    title: 'Promise to Always Choose Each Other in Every Situation',
    text: 'No matter how much life changes, we will maintain our love, respect and trust. We will keep moving forward together and build our beautiful future, supporting each other at every step. 💑💍',
  },
];

/* Pure state helpers (also importable by Node unit tests) */
function createPromiseState(promises = PROMISES_DATA, initialSealedIds = []) {
  const validIds = new Set(promises.map((p) => p.id));
  const sealed = new Set(initialSealedIds.filter((id) => validIds.has(id)));
  return sealed;
}

function togglePromiseSealed(sealedSet, id, promises = PROMISES_DATA) {
  const next = new Set(sealedSet);
  const exists = promises.some((p) => p.id === id);
  if (!exists) return next;
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  return next;
}

function filterPromises(promises, sealedSet, filterMode) {
  if (filterMode === 'sealed') {
    return promises.filter((p) => sealedSet.has(p.id));
  }
  if (filterMode === 'unsealed') {
    return promises.filter((p) => !sealedSet.has(p.id));
  }
  return promises.slice();
}

function computePromiseStats(promises, sealedSet) {
  const total = promises.length;
  const sealed = promises.filter((p) => sealedSet.has(p.id)).length;
  const unsealed = total - sealed;
  const percent = total > 0 ? Math.round((sealed / total) * 100) : 0;
  return { total, sealed, unsealed, percent };
}

/* ==========================================================================
   Chapters V–X Pure Data & Helpers
   ========================================================================== */
const VOWS_DATA = [
  {
    id: 1,
    number: '01',
    title: 'I Vow to Always Respect You',
    text: 'Your voice, your choices, your boundaries, and your self-respect will always come first in my heart — in private moments and in front of the world.',
  },
  {
    id: 2,
    number: '02',
    title: 'I Vow to Stand By You Through Every Season',
    text: 'In quiet victories and heavy days alike, you will never have to carry life alone. My shoulder and my strength will always be beside you.',
  },
  {
    id: 3,
    number: '03',
    title: 'I Vow to Stay Loyal & Faithful',
    text: 'My heart, my honesty, and my devotion belong to you — without games, without hidden corners, and without ever making you question your place in my life.',
  },
  {
    id: 4,
    number: '04',
    title: 'I Vow to Listen With Understanding',
    text: 'Even when we disagree, I will pause to hear your heart before reacting. We will solve every storm calmly, gently, and on the same side.',
  },
  {
    id: 5,
    number: '05',
    title: 'I Vow to Protect Your Freedom',
    text: 'I will never cage your spirit or dim your spark. You will always be free to chase what makes you happy, live authentically, and shine in your own way.',
  },
  {
    id: 6,
    number: '06',
    title: 'I Vow to Cheer Loudest for Your Dreams',
    text: 'Your career, your ambitions, and your identity matter deeply to me. I will work beside you, encourage you, and celebrate every milestone you reach.',
  },
  {
    id: 7,
    number: '07',
    title: 'I Vow to Be Your Safe Place',
    text: 'With me, you never have to pretend to be strong when you are tired. Bring your laughter, your worries, your tears, and your real self — I will hold them gently.',
  },
  {
    id: 8,
    number: '08',
    title: 'I Vow to Never Stop Choosing Kindness',
    text: 'Life gets busy and words can slip, so I promise to stay soft with your feelings, apologize sincerely when I am wrong, and care for your peace every single day.',
  },
  {
    id: 9,
    number: '09',
    title: 'I Vow to Keep Making Little Moments Special',
    text: 'From random smiles to birthdays and ordinary evenings, I promise to never take your presence for granted or stop finding reasons to make you feel treasured.',
  },
  {
    id: 10,
    number: '10',
    title: 'I Vow to Grow Together, Not Apart',
    text: 'As the years change us, I will keep learning, improving, and building a future alongside you — hand in hand, dream by dream, forever.',
  },
];

const FUTURE_DREAMS_DATA = [
  {
    id: 'home',
    number: '01',
    icon: 'home',
    title: 'Our Dream Home 🏡',
    text: 'A warm, peaceful space filled with sunlight, shared laughter, quiet coffee mornings, and memories on every wall — a true home built with love.',
  },
  {
    id: 'business',
    number: '02',
    icon: 'rocket',
    title: 'Our Own Business 🚀',
    text: 'Creating something meaningful and bold together from the ground up — combining our strengths, late-night ideas, and hard work into a shared vision.',
  },
  {
    id: 'freedom',
    number: '03',
    icon: 'compass',
    title: 'Financial Freedom 💰',
    text: 'Building stability and independence together so we can live on our own terms, support our loved ones, and say yes to life without fear.',
  },
  {
    id: 'travel',
    number: '04',
    icon: 'plane',
    title: 'Travelling Together ✈️',
    text: 'Exploring mountains, quiet beaches, new cities, and golden sunsets side by side — collecting stories and passport stamps instead of regrets.',
  },
  {
    id: 'growing',
    number: '05',
    icon: 'sprout',
    title: 'Growing Together 🌱',
    text: 'Becoming wiser, kinder, and stronger each year — lifting one another up, learning new things, and never stopping our curiosity for life.',
  },
  {
    id: 'family',
    number: '06',
    icon: 'heart',
    title: 'A Beautiful Family ❤️',
    text: 'Building a gentle, respectful, joy-filled home where love is spoken aloud, everyone feels safe, and every celebration feels warm and whole.',
  },
];

const OPEN_WHEN_LETTERS = [
  {
    id: 1,
    number: '01',
    title: 'Open When You Miss Me',
    preview: 'A warm reminder that distance never shrinks care.',
    paragraphs: [
      'Take a slow breath and place your hand over your heart — you are never as far from me as the distance makes it feel. Even on days when we are busy or miles apart, you are quietly woven into every little thought I have.',
      'Look at the sky for a minute, remember your favorite smile, and know that somewhere I am working hard for our tomorrow while wishing you peace, warmth, and happiness right now.',
      'We do not have to wait for a special occasion to feel close. Whenever you miss me, just reach out — I am always right here for you.',
    ],
  },
  {
    id: 2,
    number: '02',
    title: 'Open When You Feel Sad',
    preview: 'For soft days when your heart feels a little heavy.',
    paragraphs: [
      'First, please remember that you do not have to hide your sadness or pretend to be okay for anyone. Even the strongest hearts get tired sometimes, and today it is completely alright to just rest.',
      'Whatever is weighing on you right now is temporary, even if it feels loud today. Drink some water, take a gentle breath, and be as kind to yourself as you are to everyone else.',
      'You never have to carry a hard day alone. My heart will always wish the very best for you — and I will sit right beside you until the smile slowly finds its way back.',
    ],
  },
  {
    id: 3,
    number: '03',
    title: 'Open When You Are Angry With Me',
    preview: 'An honest note written with humility and care.',
    paragraphs: [
      'If I said something thoughtless or hurt you without meaning to, I am truly sorry. Your feelings matter more to me than winning any argument or proving a point.',
      'Take whatever quiet time you need to cool down — I will respect your space without disappearing. When you are ready to talk, I promise to listen calmly, understand your side, and do better.',
      'We are on the same team, my Queen. No bad moment will ever be bigger than the respect and love I hold for you.',
    ],
  },
  {
    id: 4,
    number: '04',
    title: 'Open When You Feel Alone',
    preview: 'When the room feels quiet, remember who is in your corner.',
    paragraphs: [
      'There are quiet evenings when the whole world feels loud on the outside and empty on the inside. If tonight feels like that, let this letter remind you of one simple truth: you are deeply valued and never truly alone.',
      'You carry so much grace, strength, and warmth inside you. Even on days nobody notices how hard you are trying, I notice. I appreciate you. I am proud of you.',
      'Whenever silence feels heavy, send me a message or simply read this again — you have a permanent place in my corner, today, tomorrow, and always.',
    ],
  },
  {
    id: 5,
    number: '05',
    title: 'Open When You Need Motivation',
    preview: 'For moments when self-doubt tries to steal your spark.',
    paragraphs: [
      'Stop for one second and remember how far you have already come. Every hard day you survived, every challenge you faced quietly, and every step you took forward proved how capable you truly are.',
      'Do not let anyone’s doubts — or your own overthinking — convince you to shrink your dreams. You deserve success, confidence, independence, and every goal you are working toward.',
      'Take just one small step today. Keep going, keep learning, keep believing in yourself — I will be cheering for you louder than anyone in the room.',
    ],
  },
  {
    id: 6,
    number: '06',
    title: 'Open When You Want to Feel Loved',
    preview: 'A simple note with everything my heart wants to say.',
    paragraphs: [
      'You do not have to earn love by being perfect, busy, or strong all the time. You are loved for your genuine heart, your innocence, your laugh, your quiet effort, and simply being who you are.',
      'I love the idea of growing alongside you — supporting your dreams, celebrating your smallest wins, protecting your smile, and building a peaceful little world where both of us belong.',
      'Never forget your worth, my Queen. You are deeply appreciated, cherished, and loved — far more than a single letter could ever hold.',
    ],
  },
];

function toggleIdInSet(idSet, id, dataList) {
  const next = new Set(idSet);
  const exists = dataList.some((item) => item.id === id);
  if (!exists) return next;
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  return next;
}

function addIdToSet(idSet, id, dataList) {
  const next = new Set(idSet);
  if (dataList.some((item) => item.id === id)) {
    next.add(id);
  }
  return next;
}

/* Pure romantic birthday tap-burst config helpers (also unit-tested in Node) */
const TAP_BURST_PALETTES = {
  hearts: ['#C82E5D', '#E86A8E', '#9E1F46', '#D4A04B'],
  ribbons: ['#D1A04B', '#F0D49B', '#D96F8C', '#A63A59', '#FFF6EA'],
  petals: ['#B5355D', '#E68BA4', '#9A274A'],
  sparkles: ['#F3D99E', '#D1A04B', '#E57A98', '#FFF8EC'],
};

function pickBirthdayEmblem(tapIndex) {
  const emblems = ['balloon', 'crown', 'badge22'];
  const safeIndex = Math.abs(Math.floor(Number(tapIndex) || 0));
  return emblems[safeIndex % emblems.length];
}

function createTapBurstConfig(mode = 'tap', isCompact = false, reducedMotion = false) {
  if (reducedMotion) {
    return {
      enabled: false,
      mode,
      hearts: 0,
      ribbons: 0,
      petals: 0,
      sparkles: 0,
      rings: 0,
      emblems: 0,
      maxRadius: 0,
    };
  }
  const scale = isCompact ? 0.78 : 1;
  if (mode === 'celebrate') {
    return {
      enabled: true,
      mode,
      hearts: Math.round(14 * scale),
      ribbons: Math.round(20 * scale),
      petals: Math.round(8 * scale),
      sparkles: Math.round(18 * scale),
      rings: 3,
      emblems: 2,
      maxRadius: isCompact ? 136 : 178,
    };
  }
  if (mode === 'seal') {
    return {
      enabled: true,
      mode,
      hearts: Math.round(10 * scale),
      ribbons: Math.round(14 * scale),
      petals: Math.round(6 * scale),
      sparkles: Math.round(14 * scale),
      rings: 2,
      emblems: 1,
      maxRadius: isCompact ? 110 : 140,
    };
  }
  return {
    enabled: true,
    mode: 'tap',
    hearts: Math.round(7 * scale),
    ribbons: Math.round(9 * scale),
    petals: Math.round(4 * scale),
    sparkles: Math.round(10 * scale),
    rings: 2,
    emblems: 1,
    maxRadius: isCompact ? 82 : 108,
  };
}

/* Browser initialization guarded so pure helpers can be unit-tested in Node */
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  const STORAGE_KEY = 'queen_promises_sealed_v1';
  const VOWS_STORAGE_KEY = 'queen_vows_kept_v1';
  const LETTERS_STORAGE_KEY = 'queen_letters_opened_v1';
  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function loadValidIdSet(storageKey, dataList) {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      const validIds = new Set(dataList.map((item) => item.id));
      return new Set(parsed.filter((id) => validIds.has(id)));
    } catch {
      return new Set();
    }
  }

  function saveIdSet(storageKey, idSet) {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(Array.from(idSet)));
    } catch {
      /* Ignore storage quota or private browsing errors */
    }
  }

  const state = {
    sealedIds: loadSealedIds(),
    keptVowIds: loadValidIdSet(VOWS_STORAGE_KEY, VOWS_DATA),
    openedLetterIds: loadValidIdSet(LETTERS_STORAGE_KEY, OPEN_WHEN_LETTERS),
    activeLetterId: null,
    lastFocusedElement: null,
    filter: 'all',
    flippedIds: new Set(),
    toastTimer: null,
  };

  function loadSealedIds() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      return createPromiseState(PROMISES_DATA, parsed);
    } catch {
      return new Set();
    }
  }

  function saveSealedIds() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(state.sealedIds)));
    } catch {
      /* Ignore storage quota or private browsing errors */
    }
  }

  function showToast(message) {
    const el = document.getElementById('toast-region');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    if (state.toastTimer) window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      el.classList.remove('is-visible');
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Image Resilience Fallback
     ------------------------------------------------------------------------ */
  function setupImageFallbacks() {
    document.querySelectorAll('img').forEach((img) => {
      const markFailed = () => img.classList.add('img-failed');
      img.addEventListener('error', markFailed);
      if (img.complete && img.naturalWidth === 0) {
        markFailed();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Render 22 Promises Grid
     ------------------------------------------------------------------------ */
  function createHeartSvg() {
    return `<svg class="back-emblem" viewBox="0 0 24 24" width="34" height="34" fill="currentColor" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>`;
  }

  function renderPromisesGrid() {
    const grid = document.getElementById('promises-grid');
    if (!grid) return;

    grid.innerHTML = '';

    PROMISES_DATA.forEach((promise) => {
      const isSealed = state.sealedIds.has(promise.id);
      const card = document.createElement('article');
      card.className = 'promise-card';
      card.dataset.promiseId = String(promise.id);
      if (isSealed) card.classList.add('is-sealed');

      card.innerHTML = `
        <div class="promise-card-inner">
          <div class="promise-face promise-front">
            <div class="promise-cover-body">
              <div class="promise-card-top">
                <span class="promise-num">${promise.number}</span>
              </div>
              ${createHeartSvg()}
              <h3 class="back-title">${escapeHtml(promise.title)}</h3>
              <p class="back-note">Kept as a forever promise for my 22nd year of life.</p>
              <p class="back-status">${isSealed ? 'Promise Sealed With Love' : 'Waiting for Your Seal'}</p>
            </div>
            <div class="promise-actions">
              <button
                type="button"
                class="promise-action-btn seal-btn"
                data-action="seal"
                data-id="${promise.id}"
                aria-pressed="${isSealed ? 'true' : 'false'}"
                aria-label="${isSealed ? `Unseal promise ${promise.number}` : `Seal promise ${promise.number}`}"
              >
                ${isSealed ? 'Sealed &#10003;' : 'Seal Promise'}
              </button>
              <button
                type="button"
                class="promise-action-btn flip-btn"
                data-action="flip"
                data-id="${promise.id}"
                aria-label="Open promise ${promise.number} details"
              >
                Open Promise
              </button>
            </div>
          </div>

          <div class="promise-face promise-back" aria-hidden="true">
            <div class="promise-card-top">
              <span class="promise-num">${promise.number}</span>
              <span class="promise-emoji" aria-hidden="true">${promise.emoji}</span>
            </div>
            <h3 class="promise-title">${escapeHtml(promise.title)}</h3>
            <p class="promise-text">${escapeHtml(promise.text)}</p>
            <div class="promise-actions">
              <button
                type="button"
                class="promise-action-btn seal-btn"
                data-action="seal"
                data-id="${promise.id}"
                aria-pressed="${isSealed ? 'true' : 'false'}"
                tabindex="-1"
                aria-label="${isSealed ? `Unseal promise ${promise.number}` : `Seal promise ${promise.number}`}"
              >
                ${isSealed ? 'Sealed &#10003;' : 'Seal Promise'}
              </button>
              <button
                type="button"
                class="promise-action-btn flip-btn"
                data-action="flip"
                data-id="${promise.id}"
                tabindex="-1"
                aria-label="Close promise ${promise.number} details"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      `;

      grid.appendChild(card);
    });

    grid.addEventListener('click', handleGridClick);
    syncPromisesUI();
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function handleGridClick(event) {
    if (!(event.target instanceof Element)) return;
    const btn = event.target.closest('button[data-action]');
    if (!btn) {
      // Allow clicking anywhere on a closed heart cover to open the detailed promise
      const frontFace = event.target.closest('.promise-front');
      const card = frontFace ? frontFace.closest('.promise-card') : null;
      if (!card) return;
      const id = Number(card.dataset.promiseId);
      if (!id) return;
      state.flippedIds.add(id);
      syncCardFlip(id);
      return;
    }
    const action = btn.dataset.action;
    const id = Number(btn.dataset.id);
    if (!id) return;

    if (action === 'seal') {
      state.sealedIds = togglePromiseSealed(state.sealedIds, id, PROMISES_DATA);
      saveSealedIds();
      syncPromisesUI();
      const nowSealed = state.sealedIds.has(id);
      const num = String(id).padStart(2, '0');
      const stats = computePromiseStats(PROMISES_DATA, state.sealedIds);

      if (nowSealed && stats.sealed === stats.total) {
        triggerConfettiBurst('celebrate');
        const rect = btn.getBoundingClientRect();
        spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'celebrate');
        showToast('All 22 promises sealed! The best 22nd birthday gift ever.');
      } else if (nowSealed) {
        triggerConfettiBurst('subtle');
        const rect = btn.getBoundingClientRect();
        spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'seal');
        showToast(`Promise ${num} sealed with love.`);
      } else {
        showToast(`Promise ${num} unsealed.`);
      }
    } else if (action === 'flip') {
      if (state.flippedIds.has(id)) {
        state.flippedIds.delete(id);
      } else {
        state.flippedIds.add(id);
      }
      syncCardFlip(id);
    }
  }

  function syncCardFlip(id) {
    const card = document.querySelector(`.promise-card[data-promise-id="${id}"]`);
    if (!card) return;
    const isFlipped = state.flippedIds.has(id);
    card.classList.toggle('is-flipped', isFlipped);

    const front = card.querySelector('.promise-front');
    const back = card.querySelector('.promise-back');
    if (front && back) {
      front.setAttribute('aria-hidden', isFlipped ? 'true' : 'false');
      back.setAttribute('aria-hidden', isFlipped ? 'false' : 'true');
      front.querySelectorAll('button').forEach((b) => {
        b.tabIndex = isFlipped ? -1 : 0;
      });
      back.querySelectorAll('button').forEach((b) => {
        b.tabIndex = isFlipped ? 0 : -1;
      });
    }
  }

  function syncPromisesUI() {
    const stats = computePromiseStats(PROMISES_DATA, state.sealedIds);
    const visibleSet = new Set(
      filterPromises(PROMISES_DATA, state.sealedIds, state.filter).map((p) => p.id)
    );

    const countAll = document.getElementById('count-all');
    const countSealed = document.getElementById('count-sealed');
    const countUnsealed = document.getElementById('count-unsealed');
    const progressText = document.getElementById('sealed-progress-text');
    const progressFill = document.getElementById('sealed-progress-fill');
    const sealAllBtn = document.getElementById('seal-all-btn');
    const emptyState = document.getElementById('empty-filter-state');
    const emptyTitle = document.getElementById('empty-title');

    if (countAll) countAll.textContent = String(stats.total);
    if (countSealed) countSealed.textContent = String(stats.sealed);
    if (countUnsealed) countUnsealed.textContent = String(stats.unsealed);
    if (progressText) {
      progressText.textContent = `${stats.sealed} of ${stats.total} promises sealed`;
    }
    if (progressFill) {
      progressFill.style.width = `${stats.percent}%`;
    }
    if (sealAllBtn) {
      sealAllBtn.textContent = stats.sealed === stats.total ? 'Reset Seals' : 'Seal All 22';
    }

    document.querySelectorAll('.filter-tab').forEach((tab) => {
      const active = tab.dataset.filter === state.filter;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    document.querySelectorAll('.promise-card').forEach((card) => {
      const id = Number(card.dataset.promiseId);
      const isSealed = state.sealedIds.has(id);
      const isVisible = visibleSet.has(id);
      const num = String(id).padStart(2, '0');

      card.hidden = !isVisible;
      card.classList.toggle('is-sealed', isSealed);

      card.querySelectorAll('.seal-btn').forEach((btn) => {
        btn.setAttribute('aria-pressed', isSealed ? 'true' : 'false');
        btn.setAttribute(
          'aria-label',
          isSealed ? `Unseal promise ${num}` : `Seal promise ${num}`
        );
        btn.innerHTML = isSealed ? 'Sealed &#10003;' : 'Seal Promise';
      });

      const backStatus = card.querySelector('.back-status');
      if (backStatus) {
        backStatus.textContent = isSealed
          ? 'Promise Sealed With Love'
          : 'Waiting for Your Seal';
      }
    });

    if (emptyState && emptyTitle) {
      const hasNone = visibleSet.size === 0;
      emptyState.hidden = !hasNone;
      if (hasNone) {
        emptyTitle.textContent =
          state.filter === 'sealed'
            ? 'No promises are sealed yet — tap Seal Promise on any vow.'
            : 'Every single one of the 22 promises is sealed!';
      }
    }
  }

  function setupPromiseControls() {
    document.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.filter = tab.dataset.filter || 'all';
        syncPromisesUI();
      });
    });

    const sealAllBtn = document.getElementById('seal-all-btn');
    if (sealAllBtn) {
      sealAllBtn.addEventListener('click', () => {
        const stats = computePromiseStats(PROMISES_DATA, state.sealedIds);
        if (stats.sealed === stats.total) {
          state.sealedIds = new Set();
          saveSealedIds();
          syncPromisesUI();
          showToast('Promise seals cleared.');
        } else {
          state.sealedIds = new Set(PROMISES_DATA.map((p) => p.id));
          saveSealedIds();
          syncPromisesUI();
          triggerConfettiBurst('celebrate');
          showToast('All 22 promises sealed with love!');
        }
      });
    }

    const showAllBtn = document.getElementById('show-all-promises-btn');
    if (showAllBtn) {
      showAllBtn.addEventListener('click', () => {
        state.filter = 'all';
        syncPromisesUI();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Header Scroll State, Active Nav Link, Mobile Menu & Back to Top
     ------------------------------------------------------------------------ */
  function setupNavigation() {
    const header = document.getElementById('site-header');
    const backToTop = document.getElementById('back-to-top');
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const nav = document.getElementById('site-nav');

    const updateScrollUI = () => {
      const y = window.scrollY || 0;
      if (header) header.classList.toggle('is-scrolled', y > 48);
      if (backToTop) backToTop.hidden = y < 480;
    };

    updateScrollUI();
    window.addEventListener('scroll', updateScrollUI, { passive: true });

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      });
    }

    if (menuToggle && nav) {
      menuToggle.addEventListener('click', () => {
        const open = nav.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        menuToggle.setAttribute(
          'aria-label',
          open ? 'Close navigation menu' : 'Toggle navigation menu'
        );
      });

      nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          nav.classList.remove('is-open');
          menuToggle.setAttribute('aria-expanded', 'false');
          menuToggle.setAttribute('aria-label', 'Toggle navigation menu');
        });
      });
    }

    /* Subtle hero parallax on desktop */
    const heroMedia = document.getElementById('hero-media');
    if (heroMedia && !prefersReducedMotion()) {
      let ticking = false;
      window.addEventListener(
        'scroll',
        () => {
          if (ticking) return;
          ticking = true;
          window.requestAnimationFrame(() => {
            const y = window.scrollY || 0;
            if (y < window.innerHeight * 1.2) {
              heroMedia.style.transform = `translate3d(0, ${Math.min(y * 0.16, 120)}px, 0)`;
            }
            ticking = false;
          });
        },
        { passive: true }
      );
    }

    /* Open Your Gift CTA triggers confetti burst + smooth scroll to letter */
    document.querySelectorAll('[data-open-gift]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rect = btn.getBoundingClientRect();
        spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'celebrate');
        triggerConfettiBurst('celebrate');
        const letter = document.getElementById('letter');
        if (letter) {
          letter.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        }
        revealLetterStagger();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Scroll-triggered Reveal & Staggered Letter Entrance
     ------------------------------------------------------------------------ */
  let letterRevealed = false;

  function revealLetterStagger() {
    if (letterRevealed) return;
    letterRevealed = true;
    const container = document.getElementById('letter-typewriter');
    if (!container) return;
    const lines = container.querySelectorAll('.stagger-line');
    container.classList.remove('is-awaiting-reveal');
    container.classList.add('is-revealed');
    if (prefersReducedMotion()) return;
    lines.forEach((line, index) => {
      line.style.transitionDelay = `${index * 110}ms`;
    });
  }

  function setupScrollReveals() {
    const letterContainer = document.getElementById('letter-typewriter');
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      revealLetterStagger();
      document.querySelectorAll('.reveal-on-scroll, .promise-card').forEach((el) => {
        el.classList.add('is-revealed');
      });
      return;
    }

    if (letterContainer) {
      letterContainer.classList.add('is-awaiting-reveal');
      const letterObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            revealLetterStagger();
            letterObserver.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      letterObserver.observe(letterContainer);
    }

    const targets = document.querySelectorAll('.reveal-on-scroll, .promise-card');
    targets.forEach((el) => el.classList.add('is-reveal-pending'));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.remove('is-reveal-pending');
          el.classList.add('is-revealed');
          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el, idx) => {
      if (el.classList.contains('promise-card')) {
        el.style.transitionDelay = `${(idx % 4) * 55}ms`;
      }
      revealObserver.observe(el);
    });

    /* Safety fallback so nothing stays hidden after fast scroll jumps */
    window.setTimeout(() => {
      document.querySelectorAll('.is-reveal-pending').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.15) {
          el.classList.remove('is-reveal-pending');
          el.classList.add('is-revealed');
        }
      });
    }, 1200);
  }

  /* ------------------------------------------------------------------------
     Floating Ambient Petals & Champagne Sparkles Canvas
     ------------------------------------------------------------------------ */
  function setupAmbientParticles() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas || prefersReducedMotion()) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = width < 640 ? 22 : 40;
    const particles = Array.from({ length: count }, (_, i) => {
      const kind = i % 4 === 0 ? 'heart' : i % 2 === 0 ? 'sparkle' : 'petal';
      const rises = kind === 'heart';
      return {
        kind,
        x: Math.random() * width,
        y: Math.random() * height,
        size:
          kind === 'heart'
            ? 5.5 + Math.random() * 5.5
            : kind === 'sparkle'
              ? 1.5 + Math.random() * 2.5
              : 5 + Math.random() * 6.5,
        speedY: rises
          ? -(0.28 + Math.random() * 0.42)
          : kind === 'sparkle'
            ? 0.14 + Math.random() * 0.24
            : 0.28 + Math.random() * 0.42,
        swayAmp: 0.45 + Math.random() * 0.95,
        phase: Math.random() * Math.PI * 2,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.015,
        opacity:
          kind === 'heart'
            ? 0.2 + Math.random() * 0.26
            : kind === 'sparkle'
              ? 0.28 + Math.random() * 0.45
              : 0.15 + Math.random() * 0.22,
        color:
          kind === 'heart'
            ? i % 8 === 0
              ? '#E3C99B'
              : '#E58FA5'
            : kind === 'sparkle'
              ? '#E8CB96'
              : '#DF9EAD',
      };
    });

    function drawMiniHeart(context, size) {
      context.beginPath();
      context.moveTo(0, size * 0.35);
      context.bezierCurveTo(
        -size * 0.95,
        -size * 0.3,
        -size * 0.9,
        -size * 1.15,
        0,
        -size * 0.45
      );
      context.bezierCurveTo(
        size * 0.9,
        -size * 1.15,
        size * 0.95,
        -size * 0.3,
        0,
        size * 0.35
      );
      context.closePath();
      context.fill();
    }

    let rafId = null;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.y += p.speedY;
        p.phase += 0.015;
        p.x += Math.sin(p.phase) * p.swayAmp;
        p.angle += p.spin;

        if (p.speedY > 0 && p.y > height + 24) {
          p.y = -20;
          p.x = Math.random() * width;
        } else if (p.speedY < 0 && p.y < -28) {
          p.y = height + 24;
          p.x = Math.random() * width;
        }
        if (p.x > width + 24) p.x = -20;
        if (p.x < -24) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        if (p.kind !== 'heart') ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        if (p.kind === 'heart') {
          drawMiniHeart(ctx, p.size);
        } else if (p.kind === 'sparkle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      rafId = window.requestAnimationFrame(draw);
    };

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    });

    rafId = window.requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     Premium Romantic Birthday Tap-Burst Engine (High-DPI Canvas 2D)
     Responds instantly to ANY touch/click anywhere on the screen with
     luminous ripples, glossy vector hearts, champagne confetti ribbons,
     silk rose petals, 4-point star sparkles, and rising birthday emblems.
     ------------------------------------------------------------------------ */
  let tapBurstEngine = null;

  function initTapBurstEngine() {
    const canvas = document.getElementById('tap-burst-canvas');
    if (!canvas || prefersReducedMotion()) return null;

    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let lastTime = 0;
    let tapSequence = 0;
    let totalBursts = 0;
    let particles = [];
    let rings = [];
    let blooms = [];

    const MAX_PARTICLES = 240;
    const MAX_RINGS = 12;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    function drawVectorHeart(size, color, alpha, darkOutline = false) {
      /* Fast soft outer glow halo (no costly shadowBlur kernel) */
      ctx.save();
      ctx.scale(1.22, 1.22);
      ctx.globalAlpha = alpha * 0.22;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, size * 0.42);
      ctx.bezierCurveTo(-size * 1.02, -size * 0.25, -size * 0.96, -size * 1.12, 0, -size * 0.44);
      ctx.bezierCurveTo(size * 0.96, -size * 1.12, size * 1.02, -size * 0.25, 0, size * 0.42);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, size * 0.42);
      ctx.bezierCurveTo(
        -size * 1.02,
        -size * 0.25,
        -size * 0.96,
        -size * 1.12,
        0,
        -size * 0.44
      );
      ctx.bezierCurveTo(
        size * 0.96,
        -size * 1.12,
        size * 1.02,
        -size * 0.25,
        0,
        size * 0.42
      );
      ctx.closePath();
      ctx.fill();

      /* Subtle luminous rim (or dark-rose contour for balloons) & specular jewel gleam */
      ctx.strokeStyle = darkOutline ? 'rgba(92, 18, 42, 0.36)' : 'rgba(255, 248, 236, 0.48)';
      ctx.lineWidth = darkOutline ? 0.9 : 0.75;
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 250, 244, 0.68)';
      ctx.beginPath();
      ctx.ellipse(-size * 0.28, -size * 0.45, size * 0.16, size * 0.09, -0.55, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawFourPointStar(size, color, alpha) {
      /* Fast warm starlight halo */
      ctx.globalAlpha = alpha * 0.28;
      ctx.fillStyle = '#E3BE75';
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.85, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      const inner = size * 0.24;
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(inner * 0.65, -inner * 0.65, size, 0);
      ctx.quadraticCurveTo(inner * 0.65, inner * 0.65, 0, size);
      ctx.quadraticCurveTo(-inner * 0.65, inner * 0.65, -size, 0);
      ctx.quadraticCurveTo(-inner * 0.65, -inner * 0.65, 0, -size);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 253, 246, 0.92)';
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.19, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawConfettiRibbon(w, h, flip, color, alpha) {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      const scaleY = Math.max(0.18, Math.abs(Math.cos(flip)));
      const hh = h * scaleY;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(-w / 2, -hh / 2, w, hh, Math.min(2, hh / 2));
      } else {
        ctx.rect(-w / 2, -hh / 2, w, hh);
      }
      ctx.fill();
      if (color === '#FFF6EA' || color === '#F0D49B') {
        ctx.strokeStyle = 'rgba(141, 45, 76, 0.3)';
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }

    function drawRosePetal(size, color, alpha) {
      ctx.globalAlpha = alpha;
      const grad = ctx.createRadialGradient(-size * 0.2, -size * 0.2, size * 0.1, 0, 0, size);
      grad.addColorStop(0, '#F7C2D1');
      grad.addColorStop(0.55, color);
      grad.addColorStop(1, '#7D1E3C');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.bezierCurveTo(size * 0.9, -size * 0.5, size * 0.82, size * 0.65, 0, size);
      ctx.bezierCurveTo(-size * 0.82, size * 0.65, -size * 0.9, -size * 0.5, 0, -size);
      ctx.closePath();
      ctx.fill();
    }

    function drawBirthdayBalloon(size, color, sway, alpha) {
      ctx.globalAlpha = alpha;
      /* Curving antique-gold balloon ribbon string */
      ctx.strokeStyle = 'rgba(176, 126, 48, 0.9)';
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.moveTo(0, size * 0.48);
      ctx.bezierCurveTo(
        Math.sin(sway) * 8,
        size * 1.15,
        -Math.sin(sway) * 8,
        size * 1.85,
        Math.sin(sway * 0.8) * 6,
        size * 2.6
      );
      ctx.stroke();

      /* Tiny knot triangle */
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-3, size * 0.6);
      ctx.lineTo(3, size * 0.6);
      ctx.lineTo(0, size * 0.34);
      ctx.closePath();
      ctx.fill();

      /* Glossy heart balloon body with subtle dark-rose contour for light backgrounds */
      drawVectorHeart(size, color, alpha, true);
    }

    function drawRoyalCrown(size, alpha) {
      /* Warm golden ambient halo behind crown */
      ctx.globalAlpha = alpha * 0.3;
      ctx.fillStyle = '#E3BE75';
      ctx.beginPath();
      ctx.arc(0, 0, size * 1.24, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = alpha;
      const grad = ctx.createLinearGradient(-size, -size, size, size);
      grad.addColorStop(0, '#FFF4D4');
      grad.addColorStop(0.45, '#E0AC52');
      grad.addColorStop(1, '#9A681E');
      ctx.fillStyle = grad;
      ctx.strokeStyle = 'rgba(98, 60, 14, 0.58)';
      ctx.lineWidth = 1.05;

      ctx.beginPath();
      ctx.moveTo(-size * 0.92, size * 0.44);
      ctx.lineTo(-size * 0.74, -size * 0.46);
      ctx.lineTo(-size * 0.28, size * 0.02);
      ctx.lineTo(0, -size * 0.76);
      ctx.lineTo(size * 0.28, size * 0.02);
      ctx.lineTo(size * 0.74, -size * 0.46);
      ctx.lineTo(size * 0.92, size * 0.44);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      /* Crown base band */
      ctx.beginPath();
      ctx.moveTo(-size * 0.86, size * 0.62);
      ctx.lineTo(size * 0.86, size * 0.62);
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#C99138';
      ctx.stroke();

      /* Center ruby cabochon jewel */
      ctx.fillStyle = '#B82552';
      ctx.beginPath();
      ctx.arc(0, size * 0.26, size * 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 246, 224, 0.72)';
      ctx.lineWidth = 0.65;
      ctx.stroke();

      /* Ruby & pearl tip jewels */
      const tips = [
        { x: 0, y: -size * 0.84, r: size * 0.15, c: '#C82E5D' },
        { x: -size * 0.74, y: -size * 0.54, r: size * 0.11, c: '#FFF8E8' },
        { x: size * 0.74, y: -size * 0.54, r: size * 0.11, c: '#FFF8E8' },
      ];
      tips.forEach((tip) => {
        ctx.fillStyle = tip.c;
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, tip.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(98, 60, 14, 0.4)';
        ctx.lineWidth = 0.65;
        ctx.stroke();
      });
    }

    function drawBadge22(size, alpha) {
      /* Warm champagne-gold halo behind medallion */
      ctx.globalAlpha = alpha * 0.3;
      ctx.fillStyle = '#E3BE75';
      ctx.beginPath();
      ctx.arc(0, 0, size * 1.32, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = alpha;
      /* Outer velvet-rose & antique-gold wax seal medallion */
      const disc = ctx.createRadialGradient(-size * 0.28, -size * 0.28, size * 0.08, 0, 0, size);
      disc.addColorStop(0, '#9E2A55');
      disc.addColorStop(0.65, '#591632');
      disc.addColorStop(1, '#2B0C1B');
      ctx.fillStyle = disc;
      ctx.beginPath();
      ctx.arc(0, 0, size, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#F3D89F';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.strokeStyle = 'rgba(243, 216, 159, 0.55)';
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.82, 0, Math.PI * 2);
      ctx.stroke();

      /* Delicate serif "22" */
      ctx.fillStyle = '#FFF6E2';
      ctx.font = `600 italic ${Math.round(size * 1.04)}px "Cormorant Garamond", Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('22', 0, size * 0.05);

      /* Two flanking diamond sparkles orbiting outside the medallion rim */
      ctx.save();
      ctx.translate(-size * 1.02, -size * 0.66);
      drawFourPointStar(size * 0.29, '#F3D99E', alpha);
      ctx.restore();

      ctx.save();
      ctx.translate(size * 1.04, size * 0.6);
      drawFourPointStar(size * 0.25, '#F3D99E', alpha * 0.94);
      ctx.restore();
    }

    function pushParticle(p) {
      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }
      particles.push(p);
    }

    function startLoop() {
      if (rafId) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(frame);
    }

    function burst(x, y, mode = 'tap') {
      const isCompact = width < 640;
      const cfg = createTapBurstConfig(mode, isCompact, prefersReducedMotion());
      if (!cfg.enabled) return;

      totalBursts += 1;
      canvas.dataset.tapBurstCount = String(totalBursts);

      /* Warm central golden-rose bloom flash */
      blooms.push({
        x,
        y,
        age: 0,
        duration: mode === 'celebrate' ? 0.58 : 0.42,
        radius: mode === 'celebrate' ? 120 : mode === 'seal' ? 94 : 76,
      });

      /* Concentric expanding shockwave rings */
      for (let i = 0; i < cfg.rings; i++) {
        if (rings.length >= MAX_RINGS) rings.shift();
        rings.push({
          x,
          y,
          age: -i * 0.08,
          duration: mode === 'celebrate' ? 0.92 + i * 0.14 : 0.72 + i * 0.13,
          maxRadius: cfg.maxRadius * (0.68 + i * 0.34),
          color: i === 0 ? '#D4577A' : i === 1 ? '#DFB062' : '#F3CBD7',
          lineWidth: i === 0 ? 2.2 : 1.45,
          tickCount: i === 1 ? 8 : 0,
        });
      }

      /* 1. Glossy romantic vector hearts bursting radially upward */
      for (let i = 0; i < cfg.hearts; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.5;
        const speed = (mode === 'celebrate' ? 148 : 108) + Math.random() * 135;
        pushParticle({
          kind: 'heart',
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 36,
          gravity: 118,
          drag: 0.958,
          size: (isCompact ? 7.5 : 9.2) + Math.random() * (isCompact ? 4.8 : 6.2),
          rotation: (Math.random() - 0.5) * 0.65,
          spin: (Math.random() - 0.5) * 1.4,
          swayPhase: Math.random() * Math.PI * 2,
          color: pick(TAP_BURST_PALETTES.hearts),
          age: 0,
          duration: 1.05 + Math.random() * 0.55,
        });
      }

      /* 2. Champagne-gold & rose fluttering birthday confetti ribbons */
      for (let i = 0; i < cfg.ribbons; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (mode === 'celebrate' ? 172 : 122) + Math.random() * 165;
        pushParticle({
          kind: 'ribbon',
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 82,
          gravity: 225,
          drag: 0.962,
          w: (isCompact ? 7 : 8.8) + Math.random() * 4.8,
          h: 3.8 + Math.random() * 2.6,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 8.5,
          flipPhase: Math.random() * Math.PI * 2,
          flipSpeed: 7 + Math.random() * 8,
          swayPhase: Math.random() * Math.PI * 2,
          color: pick(TAP_BURST_PALETTES.ribbons),
          age: 0,
          duration: 1.15 + Math.random() * 0.65,
        });
      }

      /* 3. Delicate drifting silk rose petals */
      for (let i = 0; i < cfg.petals; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.85;
        const speed = 72 + Math.random() * 108;
        pushParticle({
          kind: 'petal',
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 22,
          gravity: 86,
          drag: 0.955,
          size: (isCompact ? 6.5 : 8.2) + Math.random() * 4.2,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 3.2,
          swayPhase: Math.random() * Math.PI * 2,
          color: pick(TAP_BURST_PALETTES.petals),
          age: 0,
          duration: 1.32 + Math.random() * 0.65,
        });
      }

      /* 4. Crisp 4-point celestial starlight sparkles orbiting outward */
      for (let i = 0; i < cfg.sparkles; i++) {
        const angle = (Math.PI * 2 * i) / cfg.sparkles + (Math.random() - 0.5) * 0.35;
        const speed = (mode === 'celebrate' ? 136 : 94) + Math.random() * 112;
        pushParticle({
          kind: 'sparkle',
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 22,
          gravity: 38,
          drag: 0.94,
          size: 5.2 + Math.random() * 5.8,
          rotation: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 3.6,
          twinklePhase: Math.random() * Math.PI * 2,
          color: pick(TAP_BURST_PALETTES.sparkles),
          age: 0,
          duration: 0.72 + Math.random() * 0.45,
        });
      }

      /* 5. Signature rising birthday emblem (Heart Balloon / Royal Crown / "22" Seal) */
      for (let i = 0; i < cfg.emblems; i++) {
        const emblemKind = pickBirthdayEmblem(tapSequence++);
        const spreadX = cfg.emblems === 1 ? (Math.random() - 0.5) * 14 : (i === 0 ? -34 : 34);
        pushParticle({
          kind: emblemKind,
          x: x + spreadX,
          y: y - 16,
          vx: spreadX * 1.1 + (Math.random() - 0.5) * 16,
          vy: -108 - Math.random() * 28,
          gravity: -18,
          drag: 0.975,
          size:
            emblemKind === 'badge22'
              ? isCompact
                ? 16.5
                : 20
              : emblemKind === 'crown'
                ? isCompact
                  ? 13.5
                  : 16.5
                : isCompact
                  ? 13
                  : 16,
          rotation: (Math.random() - 0.5) * 0.18,
          spin: (Math.random() - 0.5) * 0.2,
          swayPhase: Math.random() * Math.PI * 2,
          color: i % 2 === 0 ? '#C82E5D' : '#D4A04B',
          age: 0,
          duration: emblemKind === 'balloon' ? 1.85 : 1.58,
        });
      }

      startLoop();
    }

    /* Delicate throttled stardust trail when gliding across touch/mouse press */
    function trail(x, y) {
      if (prefersReducedMotion()) return;
      const isSpark = Math.random() > 0.35;
      pushParticle({
        kind: isSpark ? 'sparkle' : 'heart',
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 28,
        vy: -24 - Math.random() * 24,
        gravity: 24,
        drag: 0.95,
        size: isSpark ? 3.8 + Math.random() * 3.5 : 5 + Math.random() * 3,
        rotation: (Math.random() - 0.5) * 0.5,
        spin: (Math.random() - 0.5) * 2.2,
        twinklePhase: Math.random() * Math.PI * 2,
        swayPhase: Math.random() * Math.PI * 2,
        color: isSpark ? pick(TAP_BURST_PALETTES.sparkles) : pick(TAP_BURST_PALETTES.hearts),
        age: 0,
        duration: 0.55 + Math.random() * 0.28,
      });
      startLoop();
    }

    function frame(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      /* Central golden-rose blooms */
      blooms = blooms.filter((b) => {
        b.age += dt;
        if (b.age >= b.duration) return false;
        const t = b.age / b.duration;
        const radius = b.radius * easeOutCubic(t);
        const alpha = (1 - t) * (1 - t) * 0.72;
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, Math.max(1, radius));
        grad.addColorStop(0, `rgba(255, 246, 224, ${alpha})`);
        grad.addColorStop(0.45, `rgba(229, 130, 160, ${alpha * 0.55})`);
        grad.addColorStop(1, 'rgba(209, 160, 75, 0)');
        ctx.save();
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, Math.max(1, radius), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return true;
      });

      /* Expanding concentric ripple shockwaves */
      rings = rings.filter((r) => {
        r.age += dt;
        if (r.age < 0) return true;
        if (r.age >= r.duration) return false;
        const t = r.age / r.duration;
        const radius = r.maxRadius * easeOutCubic(t);
        const alpha = (1 - t) * 0.78;
        ctx.save();
        ctx.translate(r.x, r.y);
        ctx.globalAlpha = alpha * 0.25;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = r.lineWidth * 3.2;
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(1, radius), 0, Math.PI * 2);
        ctx.stroke();

        ctx.globalAlpha = alpha;
        ctx.lineWidth = r.lineWidth * (1 - t * 0.55);
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(1, radius), 0, Math.PI * 2);
        ctx.stroke();

        if (r.tickCount > 0) {
          for (let i = 0; i < r.tickCount; i++) {
            const ang = (Math.PI * 2 * i) / r.tickCount + t * 0.45;
            const sx = Math.cos(ang) * radius;
            const sy = Math.sin(ang) * radius;
            ctx.save();
            ctx.translate(sx, sy);
            drawFourPointStar(3.2 * (1 - t * 0.4), '#F3D99E', alpha * 0.9);
            ctx.restore();
          }
        }
        ctx.restore();
        return true;
      });

      /* Active romantic & birthday particles (secondary first, hero emblems on top) */
      const nextParticles = [];
      const foregroundEmblems = [];
      for (const p of particles) {
        p.age += dt;
        if (p.age >= p.duration) continue;

        const t = p.age / p.duration;
        const dragFactor = Math.pow(p.drag, dt * 60);
        p.vx *= dragFactor;
        p.vy = p.vy * dragFactor + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rotation += p.spin * dt;
        p.swayPhase += dt * 3.8;
        if (p.kind === 'heart' || p.kind === 'petal' || p.kind === 'balloon') {
          p.x += Math.sin(p.swayPhase) * 18 * dt;
        }
        if (p.kind === 'ribbon') {
          p.flipPhase += p.flipSpeed * dt;
        }

        const fadeIn = Math.min(1, 0.48 + (t / 0.1) * 0.52);
        const fadeOut = t < 0.65 ? 1 : Math.pow(1 - (t - 0.65) / 0.35, 1.35);
        const alpha = Math.max(0, fadeIn * fadeOut);
        const popScale = t < 0.14 ? 0.55 + easeOutCubic(t / 0.14) * 0.58 : 1.13 - t * 0.22;

        const drawEntry = { p, alpha, popScale };
        if (p.kind === 'balloon' || p.kind === 'crown' || p.kind === 'badge22') {
          foregroundEmblems.push(drawEntry);
        } else {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.scale(popScale, popScale);
          if (p.kind === 'heart') {
            drawVectorHeart(p.size, p.color, alpha * 0.96);
          } else if (p.kind === 'ribbon') {
            drawConfettiRibbon(p.w, p.h, p.flipPhase, p.color, alpha * 0.95);
          } else if (p.kind === 'petal') {
            drawRosePetal(p.size, p.color, alpha * 0.9);
          } else if (p.kind === 'sparkle') {
            const twinkle = 0.65 + Math.abs(Math.sin(p.twinklePhase + p.age * 11)) * 0.55;
            ctx.scale(twinkle, twinkle);
            drawFourPointStar(p.size, p.color, alpha);
          }
          ctx.restore();
        }
        nextParticles.push(p);
      }

      for (const { p, alpha, popScale } of foregroundEmblems) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(popScale, popScale);
        if (p.kind === 'balloon') {
          drawBirthdayBalloon(p.size, p.color, p.swayPhase, alpha * 0.98);
        } else if (p.kind === 'crown') {
          drawRoyalCrown(p.size, alpha * 0.99);
        } else if (p.kind === 'badge22') {
          drawBadge22(p.size, alpha * 0.98);
        }
        ctx.restore();
      }
      particles = nextParticles;

      if (particles.length > 0 || rings.length > 0 || blooms.length > 0) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, width, height);
        rafId = null;
      }
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (
        !document.hidden &&
        !rafId &&
        (particles.length > 0 || rings.length > 0 || blooms.length > 0)
      ) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(frame);
      }
    });

    return { burst, trail };
  }

  function spawnHeartBurst(originX, originY, modeOrCount = 'tap') {
    if (prefersReducedMotion() || !tapBurstEngine) return;
    const mode =
      modeOrCount === 'celebrate' || modeOrCount === 'seal' || modeOrCount === 'tap'
        ? modeOrCount
        : modeOrCount >= 12
          ? 'celebrate'
          : modeOrCount >= 6
            ? 'seal'
            : 'tap';
    tapBurstEngine.burst(originX, originY, mode);
  }

  function setupRomanticInteractions() {
    /* Top scrolling champagne-gold love thread */
    const progressBar = document.getElementById('scroll-progress-bar');
    if (progressBar) {
      let ticking = false;
      const updateBar = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
        progressBar.style.width = `${pct.toFixed(2)}%`;
        ticking = false;
      };
      updateBar();
      window.addEventListener(
        'scroll',
        () => {
          if (ticking) return;
          ticking = true;
          window.requestAnimationFrame(updateBar);
        },
        { passive: true }
      );
    }

    if (prefersReducedMotion()) return;

    tapBurstEngine = initTapBurstEngine();

    /* Pointer spotlight sheen on promise cards */
    const grid = document.getElementById('promises-grid');
    if (grid) {
      grid.addEventListener('pointermove', (event) => {
        if (!(event.target instanceof Element)) return;
        const card = event.target.closest('.promise-card');
        if (!card) return;
        const front = card.querySelector('.promise-front');
        if (!(front instanceof Element)) return;
        const rect = front.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        front.style.setProperty('--mx', `${x.toFixed(1)}%`);
        front.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    }

    /* Fire premium birthday romantic burst on ANY tap/click anywhere on the screen */
    let pointerDownActive = false;
    let lastTrailTime = 0;

    document.addEventListener(
      'pointerdown',
      (event) => {
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        pointerDownActive = true;
        if (tapBurstEngine) {
          tapBurstEngine.burst(event.clientX, event.clientY, 'tap');
        }
      },
      { passive: true }
    );

    document.addEventListener(
      'pointermove',
      (event) => {
        if (!tapBurstEngine) return;
        if (!pointerDownActive && event.pointerType !== 'touch') return;
        const now = performance.now();
        if (now - lastTrailTime < 44) return;
        lastTrailTime = now;
        tapBurstEngine.trail(event.clientX, event.clientY);
      },
      { passive: true }
    );

    const endPointer = () => {
      pointerDownActive = false;
    };
    document.addEventListener('pointerup', endPointer, { passive: true });
    document.addEventListener('pointercancel', endPointer, { passive: true });

    /* Stagger reveal on closing wish items & never-lose lines */
    const wishItems = document.querySelectorAll(
      '.never-lose-list li, .wish-list li, .special-lines p'
    );
    if ('IntersectionObserver' in window) {
      wishItems.forEach((el, idx) => {
        el.classList.add('reveal-on-scroll', 'is-reveal-pending');
        el.style.transitionDelay = `${(idx % 5) * 90}ms`;
      });
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.remove('is-reveal-pending');
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          });
        },
        { threshold: 0.1 }
      );
      wishItems.forEach((el) => io.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     Confetti Burst (canvas-confetti CDN with built-in offline canvas fallback)
     ------------------------------------------------------------------------ */
  let fallbackPieces = [];
  let fallbackRaf = null;

  function triggerConfettiBurst(mode = 'celebrate') {
    if (prefersReducedMotion()) return;

    const colors = ['#C8A26A', '#E3C99B', '#A63A59', '#E6B2BF', '#FAF4EE'];

    if (typeof window.confetti === 'function') {
      try {
        if (mode === 'celebrate') {
          window.confetti({
            particleCount: 95,
            spread: 80,
            origin: { y: 0.6 },
            colors,
            scalar: 0.95,
          });
          window.setTimeout(() => {
            window.confetti({
              particleCount: 45,
              angle: 60,
              spread: 55,
              origin: { x: 0, y: 0.7 },
              colors,
            });
            window.confetti({
              particleCount: 45,
              angle: 120,
              spread: 55,
              origin: { x: 1, y: 0.7 },
              colors,
            });
          }, 220);
        } else {
          window.confetti({
            particleCount: 28,
            spread: 50,
            origin: { y: 0.65 },
            colors,
            scalar: 0.85,
          });
        }
        return;
      } catch {
        /* Fall through to built-in offline canvas burst */
      }
    }

    runFallbackConfetti(mode, colors);
  }

  function runFallbackConfetti(mode, colors) {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const amount = mode === 'celebrate' ? 85 : 24;
    for (let i = 0; i < amount; i++) {
      fallbackPieces.push({
        x: width * 0.5 + (Math.random() - 0.5) * 140,
        y: height * 0.58,
        vx: (Math.random() - 0.5) * (mode === 'celebrate' ? 14 : 8),
        vy: -7 - Math.random() * 9,
        w: 6 + Math.random() * 6,
        h: 3 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length],
        life: 1,
      });
    }

    if (fallbackRaf) return;
    const step = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      fallbackPieces = fallbackPieces.filter((p) => p.life > 0 && p.y < canvas.height + 30);

      for (const p of fallbackPieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.26;
        p.vx *= 0.99;
        p.rot += p.rotSpeed;
        p.life -= 0.008;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      if (fallbackPieces.length > 0) {
        fallbackRaf = window.requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        fallbackRaf = null;
      }
    };

    fallbackRaf = window.requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     Offline Ambient Romantic Music Toggle (Web Audio API, OFF by default)
     ------------------------------------------------------------------------ */
  function setupAmbientMusic() {
    const toggle = document.getElementById('music-toggle');
    const label = document.getElementById('music-label');
    if (!toggle) return;

    let audioCtx = null;
    let masterGain = null;
    let loopTimer = null;
    let playing = false;

    const chordProgression = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 392.0],  // G
    ];
    let chordIndex = 0;

    function playChordStep() {
      if (!audioCtx || !masterGain || !playing) return;
      const now = audioCtx.currentTime;
      const chord = chordProgression[chordIndex % chordProgression.length];
      chordIndex += 1;

      chord.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const noteGain = audioCtx.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.22);

        noteGain.gain.setValueAtTime(0.0001, now + i * 0.22);
        noteGain.gain.exponentialRampToValueAtTime(0.11 / (i + 1.2), now + i * 0.22 + 0.35);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.22 + 3.6);

        osc.connect(noteGain);
        noteGain.connect(masterGain);

        osc.start(now + i * 0.22);
        osc.stop(now + i * 0.22 + 3.8);
      });
    }

    function startMusic() {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) {
        showToast('Ambient audio is not supported in this browser.');
        return;
      }

      if (!audioCtx) {
        audioCtx = new AudioContextCtor();
        masterGain = audioCtx.createGain();
        masterGain.gain.setValueAtTime(0.28, audioCtx.currentTime);
        masterGain.connect(audioCtx.destination);
      }

      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }

      playing = true;
      toggle.setAttribute('aria-pressed', 'true');
      toggle.setAttribute('aria-label', 'Mute ambient birthday music');
      if (label) label.textContent = 'Music On';

      playChordStep();
      loopTimer = window.setInterval(playChordStep, 3900);
      showToast('Gentle birthday melody playing.');
    }

    function stopMusic() {
      playing = false;
      if (loopTimer) {
        window.clearInterval(loopTimer);
        loopTimer = null;
      }
      toggle.setAttribute('aria-pressed', 'false');
      toggle.setAttribute('aria-label', 'Play gentle ambient birthday music');
      if (label) label.textContent = 'Music Off';
    }

    toggle.addEventListener('click', () => {
      if (playing) {
        stopMusic();
      } else {
        startMusic();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Chapters V–X Renderers & Interactive Controls
     ------------------------------------------------------------------------ */
  function getChapterSvg(iconName) {
    const icons = {
      home: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/></svg>`,
      rocket: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4c3 0 6 3 6 6l-7 7-6-6 7-7z"/><path d="M11 7L7 8l-3 3 5 1"/><path d="M17 13l-1 4-3 3-1-5"/><path d="M5 19l2-2"/></svg>`,
      compass: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="10 10 16 8 14 14 8 16 10 10"/></svg>`,
      plane: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>`,
      sprout: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20v-9"/><path d="M12 11c0-4-3-6-7-6 0 4 3 6 7 6z"/><path d="M12 14c0-4 3-6 7-6 0 4-3 6-7 6z"/></svg>`,
      heart: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-7.5-10a4.2 4.2 0 0 1 7.5-2.6 4.2 4.2 0 0 1 7.5 2.6c0 5.3-7.5 10-7.5 10z"/></svg>`,
      spark: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2 6.5L20.5 12 14 14.5 12 21l-2-6.5L3.5 12 10 9.5 12 3z"/></svg>`,
      message: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a7.5 7.5 0 0 1-11.2 6.5L4 20l1.4-4.5A7.5 7.5 0 1 1 20 12z"/></svg>`,
      star: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.4 6 .9-4.3 4.2 1 6-5.3-2.8L6.7 20l1-6-4.3-4.2 6-.9L12 3.5z"/></svg>`,
      smile: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1 1.6 2.2 2.3 3.5 2.3s2.5-.7 3.5-2.3"/><circle cx="9" cy="10" r="0.8" fill="currentColor"/><circle cx="15" cy="10" r="0.8" fill="currentColor"/></svg>`,
      camera: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6.5" width="18" height="12.5" rx="2.5"/><path d="M8.5 6.5l1.5-2.5h4l1.5 2.5"/><circle cx="12" cy="12.8" r="3.4"/></svg>`,
      sun: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.3M12 19.2v2.3M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.3M19.2 12h2.3M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>`,
      bookmark: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 4h11v16.5L12 16.8l-5.5 3.7V4z"/></svg>`,
    };
    return icons[iconName] || icons.heart;
  }

  function renderVowsSection() {
    const grid = document.getElementById('vows-grid');
    if (!grid) return;
    grid.innerHTML = '';

    VOWS_DATA.forEach((vow) => {
      const kept = state.keptVowIds.has(vow.id);
      const card = document.createElement('article');
      card.className = `vow-card reveal-on-scroll${kept ? ' is-kept' : ''}`;
      card.dataset.vowId = String(vow.id);
      card.innerHTML = `
        <div class="vow-card-top">
          <span class="vow-num">${vow.number}</span>
          <button
            type="button"
            class="vow-keep-btn"
            data-vow-action="keep"
            data-vow-id="${vow.id}"
            aria-pressed="${kept ? 'true' : 'false'}"
            aria-label="${kept ? `Unmark vow ${vow.number}` : `Hold vow ${vow.number} close`}"
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="${kept ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M12 20.5s-7.5-4.7-7.5-10a4.2 4.2 0 0 1 7.5-2.6 4.2 4.2 0 0 1 7.5 2.6c0 5.3-7.5 10-7.5 10z"/>
            </svg>
            <span>${kept ? 'Kept Close' : 'Keep Vow'}</span>
          </button>
        </div>
        <h3 class="vow-title">${escapeHtml(vow.title)}</h3>
        <p class="vow-text">${escapeHtml(vow.text)}</p>
      `;
      grid.appendChild(card);
    });

    grid.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const btn = event.target.closest('button[data-vow-action="keep"]');
      if (!btn) return;
      const id = Number(btn.dataset.vowId);
      state.keptVowIds = toggleIdInSet(state.keptVowIds, id, VOWS_DATA);
      saveIdSet(VOWS_STORAGE_KEY, state.keptVowIds);
      const isKept = state.keptVowIds.has(id);
      syncVowsUI();
      if (isKept) {
        const rect = btn.getBoundingClientRect();
        spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'seal');
        if (state.keptVowIds.size === VOWS_DATA.length) {
          triggerConfettiBurst('celebrate');
          showToast('All 10 vows held close — thank you, my Queen.');
        } else {
          showToast(`Vow ${String(id).padStart(2, '0')} kept close.`);
        }
      }
    });

    syncVowsUI();
  }

  function syncVowsUI() {
    const progressEl = document.getElementById('vows-progress-text');
    if (progressEl) {
      progressEl.textContent = `${state.keptVowIds.size} of ${VOWS_DATA.length} vows kept close`;
    }
    document.querySelectorAll('.vow-card').forEach((card) => {
      const id = Number(card.dataset.vowId);
      const kept = state.keptVowIds.has(id);
      card.classList.toggle('is-kept', kept);
      const btn = card.querySelector('.vow-keep-btn');
      if (btn) {
        btn.setAttribute('aria-pressed', kept ? 'true' : 'false');
        btn.setAttribute(
          'aria-label',
          kept
            ? `Unmark vow ${String(id).padStart(2, '0')}`
            : `Hold vow ${String(id).padStart(2, '0')} close`
        );
        const svg = btn.querySelector('svg');
        if (svg) svg.setAttribute('fill', kept ? 'currentColor' : 'none');
        const label = btn.querySelector('span');
        if (label) label.textContent = kept ? 'Kept Close' : 'Keep Vow';
      }
    });
  }

  function renderDreamsSection() {
    const grid = document.getElementById('dreams-grid');
    if (!grid) return;
    grid.innerHTML = '';

    FUTURE_DREAMS_DATA.forEach((dream) => {
      const card = document.createElement('article');
      card.className = 'dream-card reveal-on-scroll';
      card.innerHTML = `
        <div class="dream-card-head">
          <span class="dream-icon">${getChapterSvg(dream.icon)}</span>
          <span class="dream-num">${dream.number}</span>
        </div>
        <h3 class="dream-title">${escapeHtml(dream.title)}</h3>
        <p class="dream-text">${escapeHtml(dream.text)}</p>
      `;
      grid.appendChild(card);
    });
  }

  function renderEnvelopesSection() {
    const grid = document.getElementById('envelopes-grid');
    if (!grid) return;
    grid.innerHTML = '';

    OPEN_WHEN_LETTERS.forEach((letter) => {
      const opened = state.openedLetterIds.has(letter.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `envelope-card reveal-on-scroll${opened ? ' is-opened' : ''}`;
      btn.dataset.letterId = String(letter.id);
      btn.setAttribute('aria-label', `${letter.title}${opened ? ' (opened)' : ' (sealed)'}`);
      btn.innerHTML = `
        <span class="envelope-visual" aria-hidden="true">
          <span class="envelope-flap"></span>
          <span class="envelope-wax-seal">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M12 20.5s-7.5-4.7-7.5-10a4.2 4.2 0 0 1 7.5-2.6 4.2 4.2 0 0 1 7.5 2.6c0 5.3-7.5 10-7.5 10z"/>
            </svg>
          </span>
        </span>
        <span class="envelope-meta">
          <span class="envelope-index-row">
            <span class="envelope-num">Letter ${letter.number}</span>
            <span class="sep" aria-hidden="true">&middot;</span>
            <span class="envelope-state">${opened ? 'Read' : 'Sealed'}</span>
          </span>
          <span class="envelope-title">${escapeHtml(letter.title)}</span>
          <span class="envelope-preview">${escapeHtml(letter.preview)}</span>
          <span class="envelope-cta-text">${opened ? 'Read Again' : 'Break Seal &amp; Read'}</span>
        </span>
      `;
      grid.appendChild(btn);
    });

    grid.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const card = event.target.closest('.envelope-card');
      if (!card) return;
      const id = Number(card.dataset.letterId);
      const rect = card.getBoundingClientRect();
      spawnHeartBurst(rect.left + rect.width / 2, rect.top + 56, 'seal');
      openLetterModal(id, card);
    });

    syncEnvelopesUI();
  }

  function syncEnvelopesUI() {
    const progressEl = document.getElementById('letters-progress-text');
    if (progressEl) {
      progressEl.textContent = `${state.openedLetterIds.size} of ${OPEN_WHEN_LETTERS.length} letters opened`;
    }
    document.querySelectorAll('.envelope-card').forEach((card) => {
      const id = Number(card.dataset.letterId);
      const opened = state.openedLetterIds.has(id);
      const letter = OPEN_WHEN_LETTERS.find((l) => l.id === id);
      card.classList.toggle('is-opened', opened);
      if (letter) {
        card.setAttribute('aria-label', `${letter.title}${opened ? ' (opened)' : ' (sealed)'}`);
      }
      const stateEl = card.querySelector('.envelope-state');
      if (stateEl) stateEl.textContent = opened ? 'Read' : 'Sealed';
      const ctaEl = card.querySelector('.envelope-cta-text');
      if (ctaEl) ctaEl.textContent = opened ? 'Read Again' : 'Break Seal & Read';
    });
  }

  function clearLetterFx() {
    const innerFx = document.getElementById('letter-fx-layer');
    const backdropFx = document.getElementById('letter-backdrop-fx');
    if (innerFx) innerFx.innerHTML = '';
    if (backdropFx) backdropFx.innerHTML = '';
  }

  function triggerLetterOpenAnimation(sheet) {
    if (!sheet) return;
    const innerFx = document.getElementById('letter-fx-layer');
    const backdropFx = document.getElementById('letter-backdrop-fx');
    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    sheet.classList.remove('is-unfolding');
    // Force reflow so switching Previous/Next replays the unfold + sheen + line reveals
    void sheet.offsetWidth;
    sheet.classList.add('is-unfolding');

    if (reduced) {
      clearLetterFx();
      return;
    }

    clearLetterFx();
    const isMobile = window.innerWidth <= 580;

    // 1. Soft hearts, blush rose petals & golden sparkles blooming inside the letter paper
    if (innerFx) {
      const heartColors = ['#b63b64', '#d8668b', '#e588a4', '#9e2c52'];
      const petalGradients = [
        'linear-gradient(145deg, #fbe0e8 0%, #e48aa5 100%)',
        'linear-gradient(145deg, #f9d1de 0%, #d46d8d 100%)',
        'linear-gradient(145deg, #fdeef2 0%, #e9b1c2 100%)',
      ];
      const count = isMobile ? 14 : 22;

      for (let i = 0; i < count; i += 1) {
        const el = document.createElement('span');
        const roll = i % 3;
        const fromCenter = i < 10;
        const startX = fromCenter ? 32 + Math.random() * 36 : 8 + Math.random() * 84;
        const startY = fromCenter ? 14 + Math.random() * 20 : 28 + Math.random() * 62;
        const driftX = (Math.random() - 0.5) * (fromCenter ? 170 : 90);
        const driftY = -(85 + Math.random() * 145);
        const rot = (Math.random() - 0.5) * 260;
        const delay = fromCenter ? Math.random() * 260 : 120 + Math.random() * 620;
        const dur = 1900 + Math.random() * 1200;

        if (roll === 0) {
          el.className = 'letter-fx-particle is-heart';
          el.textContent = '♥';
          el.style.setProperty('--color', heartColors[i % heartColors.length]);
          el.style.setProperty('--size', `${13 + Math.random() * 12}px`);
          el.style.setProperty('--peak-opacity', '0.68');
          el.style.setProperty('--mid-opacity', '0.45');
        } else if (roll === 1) {
          el.className = 'letter-fx-particle is-petal';
          el.style.setProperty('--color', petalGradients[i % petalGradients.length]);
          el.style.setProperty('--size', `${10 + Math.random() * 8}px`);
          el.style.setProperty('--peak-opacity', '0.72');
          el.style.setProperty('--mid-opacity', '0.48');
        } else {
          el.className = 'letter-fx-particle is-sparkle';
          el.textContent = '✦';
          el.style.setProperty('--color', i % 2 === 0 ? '#c8a26a' : '#e3c99b');
          el.style.setProperty('--size', `${11 + Math.random() * 10}px`);
          el.style.setProperty('--peak-opacity', '0.78');
          el.style.setProperty('--mid-opacity', '0.52');
        }

        el.style.setProperty('--x', `${startX.toFixed(1)}%`);
        el.style.setProperty('--y', `${startY.toFixed(1)}%`);
        el.style.setProperty('--tx', `${driftX.toFixed(0)}px`);
        el.style.setProperty('--ty', `${driftY.toFixed(0)}px`);
        el.style.setProperty('--rot', `${rot.toFixed(0)}deg`);
        el.style.setProperty('--delay', `${delay.toFixed(0)}ms`);
        el.style.setProperty('--dur', `${dur.toFixed(0)}ms`);
        el.style.setProperty('--scale', (0.85 + Math.random() * 0.45).toFixed(2));
        innerFx.appendChild(el);
      }
    }

    // 2. Romantic hearts & sparkles radiating around the opened letter in the candlelight
    if (backdropFx) {
      const outerCount = isMobile ? 10 : 18;
      for (let i = 0; i < outerCount; i += 1) {
        const el = document.createElement('span');
        const isSparkle = i % 3 === 2;
        const leftSide = i % 2 === 0;
        const startX = leftSide
          ? 6 + Math.random() * 24
          : 70 + Math.random() * 24;
        const startY = 24 + Math.random() * 64;
        const driftX = (leftSide ? -1 : 1) * (18 + Math.random() * 58);
        const driftY = -(120 + Math.random() * 170);

        el.className = `letter-fx-particle is-ambient ${isSparkle ? 'is-sparkle' : 'is-heart'}`;
        el.textContent = isSparkle ? '✦' : '♥';
        el.style.setProperty('--color', isSparkle ? '#f0d8a8' : '#f1a7b8');
        el.style.setProperty('--size', `${isSparkle ? 14 + Math.random() * 12 : 16 + Math.random() * 14}px`);
        el.style.setProperty('--x', `${startX.toFixed(1)}%`);
        el.style.setProperty('--y', `${startY.toFixed(1)}%`);
        el.style.setProperty('--tx', `${driftX.toFixed(0)}px`);
        el.style.setProperty('--ty', `${driftY.toFixed(0)}px`);
        el.style.setProperty('--rot', `${((Math.random() - 0.5) * 180).toFixed(0)}deg`);
        el.style.setProperty('--delay', `${(100 + Math.random() * 520).toFixed(0)}ms`);
        el.style.setProperty('--dur', `${(2200 + Math.random() * 1400).toFixed(0)}ms`);
        el.style.setProperty('--scale', (0.85 + Math.random() * 0.4).toFixed(2));
        backdropFx.appendChild(el);
      }
    }
  }

  /* Accessible Modal Controllers (Letters & Memory Notes) */
  function openLetterModal(id, triggerEl) {
    const modal = document.getElementById('letter-modal');
    const sheet = modal ? modal.querySelector('.letter-sheet') : null;
    const kicker = document.getElementById('letter-modal-kicker');
    const title = document.getElementById('letter-modal-title');
    const body = document.getElementById('letter-modal-body');
    const letter = OPEN_WHEN_LETTERS.find((item) => item.id === id);
    if (!modal || !sheet || !letter || !kicker || !title || !body) return;

    state.activeLetterId = letter.id;
    if (triggerEl) state.lastFocusedElement = triggerEl;

    state.openedLetterIds = addIdToSet(state.openedLetterIds, letter.id, OPEN_WHEN_LETTERS);
    saveIdSet(LETTERS_STORAGE_KEY, state.openedLetterIds);
    syncEnvelopesUI();

    kicker.textContent = `Letter ${letter.number} of ${String(OPEN_WHEN_LETTERS.length).padStart(2, '0')}`;
    title.textContent = letter.title;
    body.innerHTML = letter.paragraphs
      .map(
        (p, index) =>
          `<p style="--line-delay: ${280 + index * 115}ms">${escapeHtml(p)}</p>`
      )
      .join('');

    const signoffDelay = 320 + letter.paragraphs.length * 115;
    sheet.style.setProperty('--signoff-delay', `${signoffDelay}ms`);
    sheet.style.setProperty('--nav-delay', `${signoffDelay + 90}ms`);

    modal.hidden = false;
    document.body.classList.add('has-modal-open');
    triggerLetterOpenAnimation(sheet);

    const closeBtn = modal.querySelector('.modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (modalId === 'letter-modal') {
      clearLetterFx();
      const sheet = modal.querySelector('.letter-sheet');
      if (sheet) sheet.classList.remove('is-unfolding');
    }
    const anyOpen = document.querySelector('.story-modal:not([hidden])');
    if (!anyOpen) {
      document.body.classList.remove('has-modal-open');
      if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
        state.lastFocusedElement.focus();
        state.lastFocusedElement = null;
      }
    }
  }

  function setupStoryModals() {
    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => {
        closeModal(el.dataset.closeModal);
      });
    });

    const prevBtn = document.getElementById('letter-prev-btn');
    const nextBtn = document.getElementById('letter-next-btn');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const idx = OPEN_WHEN_LETTERS.findIndex((item) => item.id === state.activeLetterId);
        const prevIdx = (idx - 1 + OPEN_WHEN_LETTERS.length) % OPEN_WHEN_LETTERS.length;
        openLetterModal(OPEN_WHEN_LETTERS[prevIdx].id);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const idx = OPEN_WHEN_LETTERS.findIndex((item) => item.id === state.activeLetterId);
        const nextIdx = (idx + 1) % OPEN_WHEN_LETTERS.length;
        openLetterModal(OPEN_WHEN_LETTERS[nextIdx].id);
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      closeModal('letter-modal');
    });
  }

  function setupSecretMessage() {
    const stage = document.getElementById('secret-stage');
    const cover = document.getElementById('secret-cover');
    const panel = document.getElementById('secret-letter-panel');
    const unlockBtn = document.getElementById('secret-unlock-btn');
    const resealBtn = document.getElementById('secret-reseal-btn');
    if (!stage || !cover || !panel || !unlockBtn || !resealBtn) return;

    unlockBtn.addEventListener('click', () => {
      const rect = unlockBtn.getBoundingClientRect();
      spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 'celebrate');
      triggerConfettiBurst('celebrate');
      stage.dataset.state = 'revealed';
      unlockBtn.setAttribute('aria-expanded', 'true');
      cover.hidden = true;
      panel.hidden = false;
      panel.classList.remove('is-opening');
      void panel.offsetWidth;
      panel.classList.add('is-opening');
      showToast('A secret note unlocked just for you, my Queen.');
    });

    resealBtn.addEventListener('click', () => {
      stage.dataset.state = 'sealed';
      unlockBtn.setAttribute('aria-expanded', 'false');
      panel.hidden = true;
      cover.hidden = false;
      unlockBtn.focus();
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    setupImageFallbacks();
    renderPromisesGrid();
    setupPromiseControls();
    renderVowsSection();
    renderDreamsSection();
    renderEnvelopesSection();
    setupStoryModals();
    setupSecretMessage();
    setupNavigation();
    setupScrollReveals();
    setupAmbientParticles();
    setupRomanticInteractions();
    setupAmbientMusic();

    /* Subtle celebratory welcome burst shortly after load */
    if (!prefersReducedMotion()) {
      window.setTimeout(() => {
        triggerConfettiBurst('subtle');
      }, 650);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}

/* CommonJS / ESM-friendly export for unit tests */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    PROMISES_DATA,
    VOWS_DATA,
    FUTURE_DREAMS_DATA,
    OPEN_WHEN_LETTERS,
    TAP_BURST_PALETTES,
    createPromiseState,
    togglePromiseSealed,
    filterPromises,
    computePromiseStats,
    toggleIdInSet,
    addIdToSet,
    pickBirthdayEmblem,
    createTapBurstConfig,
  };
}
