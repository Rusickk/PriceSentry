const appRoot = document.getElementById('appRoot');
const searchInput = document.getElementById('searchInput');
const searchDropdown = document.getElementById('searchDropdown');
const navAuth = document.getElementById('navAuth');
const mobileBottomNav = document.getElementById('mobileBottomNav');
const localePickerWrap = document.getElementById('localePickerWrap');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

const I18N = {
  ru: {
    siteTitle: 'PriceSentry — Игры и цены Steam по регионам',
    searchPlaceholder: 'Поиск игры в Steam...',
    searching: 'Поиск...',
    nothingFound: 'Ничего не найдено',
    searchError: 'Ошибка поиска',
    loginSteam: 'Войти через Steam',
    loginShort: 'Войти',
    wishlistNav: 'Список желаемого',
    wishlistShort: 'Желаемое',
    homeShort: 'Главная',
    steamProfile: 'Профиль Steam',
    logout: 'Выйти',
    regionHeader: 'Регион',
    languageHeader: 'Язык',
    regionSearchPlaceholder: 'Поиск региона...',
    tabPopular: 'Популярное',
    tabTopOnline: 'Топ по онлайну',
    tabSpecials: 'Скидки',
    tabNewReleases: 'Новинки',
    tabComingSoon: 'Скоро выйдут',
    loadingGames: 'Загрузка игр...',
    allLoaded: 'Все игры загружены',
    free: 'Бесплатно',
    soon: 'СКОРО',
    openInSteam: 'Открыть в Steam',
    releaseDate: 'Выход',
    developer: 'Разработчик',
    publisher: 'Издатель',
    discountEndsIn: 'Скидка закончится через',
    daysShort: 'дн.',
    secInfo: 'Информация',
    secOnline: 'Онлайн',
    secMedia: 'Медиа',
    secPrices: 'Цены',
    secDlcEditions: 'DLC и издания',
    secEditions: 'Издания',
    secDlcOnly: 'Дополнения (DLC)',
    editionsSubtitle: 'Издания и наборы',
    dlcsSubtitle: 'Дополнения',
    secAbout: 'Об игре',
    secRequirements: 'Системные требования',
    secLanguages: 'Языки',
    secLanguagesFull: 'Поддерживаемые языки',
    secReviews: 'Рейтинг',
    secReviewsFull: 'Рейтинг пользователей',
    onlineChartTitle: 'График онлайна',
    loadingHistory: 'Загрузка истории игроков...',
    range24h: 'Сегодня',
    range7d: 'Неделя',
    range30d: 'Месяц',
    range1y: 'Год',
    rangeAll: 'Всё время',
    nowPlaying: 'Сейчас в игре',
    periodPeak: 'Пик за период',
    periodAvg: 'Средний онлайн',
    allTimePeak: 'Рекорд за всё время',
    playersWord: 'игроков',
    pointsOnChart: 'Точек на графике',
    videosWord: 'видео',
    screenshotsWord: 'скриншотов',
    pricesTitle: 'Цены по регионам',
    loadingPrices: 'Загрузка цен...',
    currencyLabel: 'Валюта:',
    sortCheapest: 'Сначала дешевле',
    sortExpensive: 'Сначала дороже',
    sortRegion: 'По региону',
    colRegion: 'Регион',
    colSteamPrice: 'Цена в Steam',
    colDiscount: 'Скидка',
    colInCurrency: 'В',
    unavailableRegion: 'Недоступно в регионе',
    minBadge: 'Минимум',
    regionsCount: 'Регионов',
    availableCount: 'Доступно',
    historicalLow: 'Минимум за всё время',
    storeRegionLabel: 'Регион',
    storeUsdGlobal: 'USD (глобально)',
    clickToExpand: 'Развернуть таблицу по регионам',
    noPriceFound: 'Нет цены',
    epicRegionalNote: 'Epic Games закрыт Cloudflare, поэтому без API-ключей доступна глобальная цена в USD. Нажми ниже, чтобы открыть игру в Epic Games Store.',
    gogNotFound: 'Эта игра не найдена в каталоге GOG.',
    openInEpic: 'Открыть в Epic Games',
    openInGog: 'Открыть в GOG',
    colLang: 'Язык',
    colUiSubs: 'Интерфейс и субтитры',
    colAudio: 'Озвучка',
    steamRating: 'Оценка в Steam',
    positive: 'Положительных',
    negative: 'Отрицательных',
    totalReviews: 'Всего отзывов',
    wishlistTitle: 'Список желаемого Steam',
    wishlistSignInPrompt: 'Войди через Steam, чтобы синхронизировать свой список желаемого.',
    wishlistSortDate: 'Новые в списке',
    wishlistSortDiscount: 'Сначала со скидкой',
    wishlistSortPrice: 'Сначала дешевле',
    refresh: 'Обновить',
    wishlistEmptyTitle: 'Список желаемого пуст или скрыт настройками приватности',
    wishlistEmptyDesc: 'Проверь в настройках профиля Steam, что пункт «Сведения об играх» установлен как «Открытый».',
    loadError: 'Ошибка загрузки',
    retry: 'Повторить',
    toHome: 'На главную',
    footerRegionPrefix: 'PriceSentry · Регион витрины:',
    footerSource: 'Данные из Steam Store API',
  },
  en: {
    siteTitle: 'PriceSentry — Steam Games & Regional Prices',
    searchPlaceholder: 'Search Steam games...',
    searching: 'Searching...',
    nothingFound: 'Nothing found',
    searchError: 'Search error',
    loginSteam: 'Sign in with Steam',
    loginShort: 'Sign in',
    wishlistNav: 'Wishlist',
    wishlistShort: 'Wishlist',
    homeShort: 'Home',
    steamProfile: 'Steam Profile',
    logout: 'Sign out',
    regionHeader: 'Region',
    languageHeader: 'Language',
    regionSearchPlaceholder: 'Search region...',
    tabPopular: 'Popular',
    tabTopOnline: 'Top Online',
    tabSpecials: 'Specials',
    tabNewReleases: 'New Releases',
    tabComingSoon: 'Coming Soon',
    loadingGames: 'Loading games...',
    allLoaded: 'All games loaded',
    free: 'Free',
    soon: 'SOON',
    openInSteam: 'Open in Steam',
    releaseDate: 'Release',
    developer: 'Developer',
    publisher: 'Publisher',
    discountEndsIn: 'Sale ends in',
    daysShort: 'd',
    secInfo: 'Info',
    secOnline: 'Online',
    secMedia: 'Media',
    secPrices: 'Prices',
    secDlcEditions: 'DLC & Editions',
    secEditions: 'Editions',
    secDlcOnly: 'Downloadable Content (DLC)',
    editionsSubtitle: 'Editions & Bundles',
    dlcsSubtitle: 'DLCs',
    secAbout: 'About',
    secRequirements: 'System Requirements',
    secLanguages: 'Languages',
    secLanguagesFull: 'Supported Languages',
    secReviews: 'Reviews',
    secReviewsFull: 'User Reviews',
    onlineChartTitle: 'Player Count',
    loadingHistory: 'Loading player history...',
    range24h: 'Today',
    range7d: 'Week',
    range30d: 'Month',
    range1y: 'Year',
    rangeAll: 'All Time',
    nowPlaying: 'In-Game Now',
    periodPeak: 'Period Peak',
    periodAvg: 'Average',
    allTimePeak: 'All-Time Peak',
    playersWord: 'players',
    pointsOnChart: 'Data points',
    videosWord: 'videos',
    screenshotsWord: 'screenshots',
    pricesTitle: 'Regional Steam Prices',
    loadingPrices: 'Loading prices...',
    currencyLabel: 'Currency:',
    sortCheapest: 'Cheapest first',
    sortExpensive: 'Most expensive',
    sortRegion: 'By region',
    colRegion: 'Region',
    colSteamPrice: 'Steam Price',
    colDiscount: 'Discount',
    colInCurrency: 'In',
    unavailableRegion: 'Unavailable in this region',
    minBadge: 'Lowest',
    regionsCount: 'Regions',
    availableCount: 'Available',
    historicalLow: 'Historical low',
    storeRegionLabel: 'Region',
    storeUsdGlobal: 'USD (global)',
    clickToExpand: 'Expand regional table',
    noPriceFound: 'No price',
    epicRegionalNote: 'Epic Games blocks direct datacenter requests via Cloudflare, so only global USD is available without API keys.',
    gogNotFound: 'This game was not found in the GOG catalog.',
    openInEpic: 'Open in Epic Games',
    openInGog: 'Open in GOG',
    colLang: 'Language',
    colUiSubs: 'Interface & Subtitles',
    colAudio: 'Full Audio',
    steamRating: 'Steam Rating',
    positive: 'Positive',
    negative: 'Negative',
    totalReviews: 'Total Reviews',
    wishlistTitle: 'Steam Wishlist',
    wishlistSignInPrompt: 'Sign in with Steam to sync your wishlist.',
    wishlistSortDate: 'Recently added',
    wishlistSortDiscount: 'Biggest discount',
    wishlistSortPrice: 'Lowest price',
    refresh: 'Refresh',
    wishlistEmptyTitle: 'Wishlist is empty or hidden by privacy settings',
    wishlistEmptyDesc: 'Make sure "Game details" is set to "Public" in your Steam Privacy Settings.',
    loadError: 'Loading error',
    retry: 'Retry',
    toHome: 'Back to Home',
    footerRegionPrefix: 'PriceSentry · Store region:',
    footerSource: 'Powered by Steam Store API',
  },
};

function detectBrowserLang() {
  const saved = localStorage.getItem('ps_lang');
  if (saved === 'ru' || saved === 'en') return saved;
  const langs = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || 'en'];
  for (const l of langs) {
    const code = String(l || '').toLowerCase();
    if (code.startsWith('ru')) return 'ru';
    if (code.startsWith('en')) return 'en';
  }
  return 'en';
}

const state = {
  cc: localStorage.getItem('ps_cc') || 'md',
  lang: detectBrowserLang(),
  regions: [
    { cc: 'md', code: 'MD', nameRu: 'Молдова', nameEn: 'Moldova', currency: 'USD' },
    { cc: 'us', code: 'US', nameRu: 'США', nameEn: 'United States', currency: 'USD' },
    { cc: 'de', code: 'EU', nameRu: 'Евросоюз', nameEn: 'European Union', currency: 'EUR' },
    { cc: 'ua', code: 'UA', nameRu: 'Украина', nameEn: 'Ukraine', currency: 'UAH' },
    { cc: 'ru', code: 'RU', nameRu: 'Россия', nameEn: 'Russia', currency: 'RUB' },
    { cc: 'kz', code: 'KZ', nameRu: 'Казахстан', nameEn: 'Kazakhstan', currency: 'KZT' },
  ],
  compareCurrency: localStorage.getItem('steamhub_currency') || 'USD',
  activeTab: 'popular',
  homeData: null,
  spotlightIdx: 0,
  spotlightTimer: null,
  discountTimer: null,
  catalogCache: {},
  catalogLoading: false,
  catalogObserver: null,
  sideNavObserver: null,
  heroParallaxCleanup: null,
  user: null,
  wishlistSort: 'date',
  lightboxItems: [],
  lightboxIdx: 0,
  activeHls: null,
};

function t(key) {
  return I18N[state.lang]?.[key] || I18N.ru[key] || key;
}

function getLocaleCode() {
  return state.lang === 'en' ? 'en-US' : 'ru-RU';
}

function apiParams(extra = {}) {
  const sp = new URLSearchParams({ cc: state.cc, lang: state.lang });
  for (const [k, v] of Object.entries(extra)) {
    if (v != null && v !== '') sp.set(k, String(v));
  }
  return sp.toString();
}

function getRegionInfo(cc = state.cc) {
  return state.regions.find((r) => r.cc === cc) || { cc: cc.toLowerCase(), code: cc.toUpperCase(), nameRu: cc.toUpperCase(), nameEn: cc.toUpperCase(), currency: 'USD' };
}

function getRegionDisplayName(r) {
  return state.lang === 'en' ? (r.nameEn || r.name || r.code) : (r.nameRu || r.name || r.code);
}

function applyStaticTranslations() {
  document.documentElement.lang = state.lang;
  if (searchInput) searchInput.placeholder = t('searchPlaceholder');
  const reg = getRegionInfo(state.cc);
  const footerReg = document.getElementById('footerRegionText');
  if (footerReg) {
    footerReg.textContent = `${t('footerRegionPrefix')} ${getRegionDisplayName(reg)} (${reg.code})`;
  }
  const footerSrc = document.getElementById('footerSourceText');
  if (footerSrc) footerSrc.textContent = t('footerSource');
}

async function loadRegionsList() {
  try {
    const res = await fetch('/api/regions');
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data.regions) && data.regions.length) {
      state.regions = data.regions;
      renderLocalePicker();
      applyStaticTranslations();
    }
  } catch {
    // keep built-in list
  }
}

function setRegionOrLang({ cc, lang, manualRegion = false }) {
  let changed = false;
  if (cc && cc !== state.cc) {
    state.cc = cc;
    localStorage.setItem('ps_cc', cc);
    if (manualRegion) localStorage.setItem('ps_cc_manual', '1');
    changed = true;
  }
  if (lang && lang !== state.lang) {
    state.lang = lang;
    localStorage.setItem('ps_lang', lang);
    changed = true;
  }
  if (!changed) return;
  state.homeData = null;
  state.catalogCache = {};
  applyStaticTranslations();
  renderLocalePicker();
  renderNavAuth();
  renderRoute();
}

function renderLocalePicker() {
  if (!localePickerWrap) return;
  const currentReg = getRegionInfo(state.cc);
  const flagCode = (currentReg.code || currentReg.cc).toLowerCase();

  localePickerWrap.innerHTML = `
    <button class="locale-trigger" id="localeTrigger" type="button" title="${escapeHtml(getRegionDisplayName(currentReg))}">
      <img class="region-flag-icon" src="https://flagcdn.com/w40/${escapeHtml(flagCode)}.png" alt="${escapeHtml(currentReg.code)}" />
      <span>${escapeHtml(currentReg.code)}</span>
      <span class="locale-trigger-sep">/</span>
      <span>${state.lang.toUpperCase()}</span>
    </button>
    <div class="locale-popover hidden" id="localePopover">
      <div class="locale-col-regions">
        <div class="locale-col-header">${escapeHtml(t('regionHeader'))}</div>
        <input class="locale-search" id="localeRegionSearch" type="search" placeholder="${escapeHtml(t('regionSearchPlaceholder'))}" autocomplete="off" />
        <div class="locale-regions-list" id="localeRegionsList"></div>
      </div>
      <div class="locale-col-langs">
        <div class="locale-col-header">${escapeHtml(t('languageHeader'))}</div>
        <button class="locale-lang-btn ${state.lang === 'ru' ? 'active' : ''}" type="button" data-lang="ru">
          <span>Русский</span><span>RU</span>
        </button>
        <button class="locale-lang-btn ${state.lang === 'en' ? 'active' : ''}" type="button" data-lang="en">
          <span>English</span><span>EN</span>
        </button>
      </div>
    </div>
  `;

  const trigger = document.getElementById('localeTrigger');
  const popover = document.getElementById('localePopover');
  const regionSearch = document.getElementById('localeRegionSearch');
  const listEl = document.getElementById('localeRegionsList');

  function paintRegions(filter = '') {
    const q = filter.trim().toLowerCase();
    const filtered = state.regions.filter((r) => {
      if (!q) return true;
      return (
        r.nameRu.toLowerCase().includes(q) ||
        r.nameEn.toLowerCase().includes(q) ||
        r.code.toLowerCase().includes(q) ||
        r.currency.toLowerCase().includes(q)
      );
    });
    listEl.innerHTML = filtered
      .map((r) => {
        const fc = (r.code || r.cc).toLowerCase();
        return `
          <button class="locale-region-btn ${r.cc === state.cc ? 'active' : ''}" type="button" data-cc="${escapeHtml(r.cc)}">
            <img class="region-flag-icon" src="https://flagcdn.com/w40/${escapeHtml(fc)}.png" alt="${escapeHtml(r.code)}" loading="lazy" />
            <span class="locale-region-name">${escapeHtml(getRegionDisplayName(r))}</span>
            <span class="locale-region-cur">${escapeHtml(r.currency)}</span>
          </button>`;
      })
      .join('');

    listEl.querySelectorAll('.locale-region-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        popover.classList.add('hidden');
        setRegionOrLang({ cc: btn.dataset.cc, manualRegion: true });
      });
    });
  }

  paintRegions('');

  regionSearch?.addEventListener('input', () => paintRegions(regionSearch.value));

  trigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = popover.classList.contains('hidden');
    popover.classList.toggle('hidden');
    if (willOpen) {
      regionSearch?.focus();
    }
  });

  popover?.querySelectorAll('.locale-lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      popover.classList.add('hidden');
      setRegionOrLang({ lang: btn.dataset.lang });
    });
  });
}

const ICONS = {
  chevronLeft: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  chevronRight: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
  play: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" aria-hidden="true" viewBox="0 0 18 18"><path d="m14.051 10.723-7.985 4.964a1.98 1.98 0 0 1-2.758-.638A2.06 2.06 0 0 1 3 13.964V4.036C3 2.91 3.895 2 5 2c.377 0 .747.109 1.066.313l7.985 4.964a2.057 2.057 0 0 1 .627 2.808c-.16.257-.373.475-.627.637"></path></svg>',
  externalLink: '<svg class="ui-icon ui-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
  arrowDown: '<svg class="ui-icon ui-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>',
  check: '<svg class="ui-icon ui-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  star: '<svg class="ui-icon ui-icon--sm" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  home: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  user: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>',
  clock: '<svg class="ui-icon ui-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  navInfo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
  navOnline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
  navMedia: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><polygon points="10 9 15 12 10 15 10 9"/></svg>',
  navPrices: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.41 0l6.59-6.59a1 1 0 0 0 0-1.41Z"/><circle cx="7" cy="7" r="1.5"/></svg>',
  navDlc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
  navAbout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h8"/><path d="M8 17h6"/></svg>',
  navReq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
  navLang: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>',
  navReviews: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  chevronDown: '<svg class="ui-icon ui-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  storeSteam: '<img class="store-icon" src="https://cdn.simpleicons.org/steam/f4f4f5" alt="Steam" />',
  storeEpic: '<img class="store-icon" src="https://cdn.simpleicons.org/epicgames/f4f4f5" alt="Epic Games" />',
  storeGog: '<img class="store-icon" src="https://cdn.simpleicons.org/gogdotcom/f4f4f5" alt="GOG" />',
};

const CURRENCY_SYMBOLS = {
  USD: '$',
  MDL: 'MDL',
  EUR: '€',
  GBP: '£',
  RUB: '₽',
  KZT: '₸',
  UAH: '₴',
  PLN: 'zł',
  BRL: 'R$',
  CNY: '¥',
  JPY: '¥',
  INR: '₹',
  CAD: 'CA$',
  AUD: 'A$',
  NZD: 'NZ$',
  CHF: 'CHF',
  NOK: 'kr',
  KRW: '₩',
  TWD: 'NT$',
  HKD: 'HK$',
  SGD: 'S$',
  MYR: 'RM',
  THB: '฿',
  VND: '₫',
  IDR: 'Rp',
  PHP: '₱',
  MXN: 'MX$',
  CLP: 'CLP$',
  COP: 'COL$',
  PEN: 'S/',
  UYU: '$U',
  ZAR: 'R',
  SAR: 'SAR',
  AED: 'AED',
  ILS: '₪',
  KWD: 'KD',
  QAR: 'QR',
};

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeSteamHtml(html = '') {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  doc.querySelectorAll('script, iframe, object, embed, style').forEach((el) => el.remove());
  doc.querySelectorAll('*').forEach((el) => {
    for (const attr of [...el.attributes]) {
      if (attr.name.startsWith('on') || (attr.name === 'href' && attr.value.trim().startsWith('javascript:'))) {
        el.removeAttribute(attr.name);
      }
    }
    if (el.tagName === 'A') {
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    }
  });
  return doc.body.innerHTML;
}

function formatCents(cents, currency = 'USD') {
  if (cents == null) return '—';
  if (cents === 0) return t('free');
  const amount = cents / 100;
  const sym = CURRENCY_SYMBOLS[currency] || currency;
  const formatted = new Intl.NumberFormat(getLocaleCode(), {
    maximumFractionDigits: amount >= 100 ? 0 : 2,
  }).format(amount);
  return currency === 'USD' || currency === 'GBP' || currency === 'EUR'
    ? `${sym}${formatted}`
    : `${formatted} ${sym}`;
}

function formatConverted(usdAmount, targetCurrency, rates) {
  if (usdAmount == null) return '—';
  const rate = rates?.[targetCurrency] || 1;
  const val = usdAmount * rate;
  const sym = CURRENCY_SYMBOLS[targetCurrency] || targetCurrency;
  const formatted = new Intl.NumberFormat(getLocaleCode(), {
    maximumFractionDigits: targetCurrency === 'USD' || targetCurrency === 'EUR' ? 2 : 0,
  }).format(val);
  return targetCurrency === 'USD' || targetCurrency === 'EUR'
    ? `${sym}${formatted}`
    : `${formatted} ${sym}`;
}

function renderSteamPriceTag({ originalPrice, finalPrice, currency = 'USD', discountPercent = 0, inline = false, small = false }) {
  const classes = ['steam-price-tag'];
  if (inline) classes.push('steam-price-tag--inline');
  if (small) classes.push('steam-price-tag--sm');
  const cls = classes.join(' ');

  if (finalPrice === 0) {
    return `
      <div class="${cls}">
        <div class="steam-price-values">
          <span class="steam-price-now steam-price-free">${escapeHtml(t('free'))}</span>
        </div>
      </div>`;
  }

  if (finalPrice == null) return '';

  const hasDiscount = discountPercent > 0 && originalPrice != null && originalPrice > finalPrice;
  const currencySuffix = currency === 'USD' ? ' USD' : '';

  return `
    <div class="${cls}">
      ${hasDiscount ? `<span class="steam-price-discount">-${discountPercent}%</span>` : ''}
      <div class="steam-price-values">
        ${hasDiscount ? `<span class="steam-price-old">${formatCents(originalPrice, currency)}</span>` : ''}
        <span class="steam-price-now">${formatCents(finalPrice, currency)}${currencySuffix}</span>
      </div>
    </div>`;
}

function destroyActiveHls() {
  if (state.activeHls) {
    state.activeHls.destroy();
    state.activeHls = null;
  }
}

function disconnectCatalogObserver() {
  if (state.catalogObserver) {
    state.catalogObserver.disconnect();
    state.catalogObserver = null;
  }
}

function stopSpotlightTimer() {
  if (state.spotlightTimer) {
    clearInterval(state.spotlightTimer);
    state.spotlightTimer = null;
  }
}

function stopDiscountTimer() {
  if (state.discountTimer) {
    clearInterval(state.discountTimer);
    state.discountTimer = null;
  }
}

function disconnectSideNavObserver() {
  if (state.sideNavObserver) {
    state.sideNavObserver.disconnect();
    state.sideNavObserver = null;
  }
}

function stopHeroParallax() {
  if (state.heroParallaxCleanup) {
    state.heroParallaxCleanup();
    state.heroParallaxCleanup = null;
  }
}

function setupHeroParallax() {
  stopHeroParallax();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const hero = document.querySelector('.game-hero');
  const bg = hero?.querySelector('.game-hero-bg');
  const logoWrap = hero?.querySelector('.game-hero-logo-wrap');
  if (!hero || !bg || !logoWrap) return;

  let targetY = 0;
  let curY = 0;
  let rafId = null;

  function renderFrame() {
    rafId = null;
    curY += (targetY - curY) * 0.28;

    const bgY = curY * 0.22;
    const logoY = -curY * 0.16;

    bg.style.transform = `translate3d(0, ${bgY.toFixed(2)}px, 0) scale(1.11)`;
    logoWrap.style.transform = `translate3d(0, ${logoY.toFixed(2)}px, 0)`;

    if (Math.abs(targetY - curY) > 0.2) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  function onScroll() {
    const scrollY = Math.max(0, window.scrollY || window.pageYOffset || 0);
    const maxScroll = Math.max(hero.offsetHeight * 1.4, 520);
    targetY = Math.min(scrollY, maxScroll);
    if (!rafId) rafId = requestAnimationFrame(renderFrame);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  state.heroParallaxCleanup = () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('scroll', onScroll);
  };
}

function parseSteamLanguages(raw = '') {
  if (!raw) return [];
  const mainPart = raw.split('<br>')[0] || raw;
  return mainPart
    .split(',')
    .map((chunk) => {
      const hasAudio = chunk.includes('*');
      const name = chunk
        .replace(/<[^>]+>/g, '')
        .replace(/\*/g, '')
        .trim();
      if (!name) return null;
      const cap = name.charAt(0).toUpperCase() + name.slice(1);
      return { name: cap, ui: true, audio: hasAudio };
    })
    .filter(Boolean);
}

const colorCache = new Map();

function resetAmbientColor() {
  document.documentElement.style.setProperty('--ambient-color', 'rgba(14, 14, 16, 0)');
}

function extractDominantColor(imageUrl) {
  if (!imageUrl) return Promise.resolve(null);
  if (colorCache.has(imageUrl)) return Promise.resolve(colorCache.get(imageUrl));

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = 24;
        const h = 12;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, w, h);
        const { data } = ctx.getImageData(0, 0, w, h);

        let rSum = 0;
        let gSum = 0;
        let bSum = 0;
        let weightSum = 0;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const sat = max === 0 ? 0 : (max - min) / max;

          // Skip near-black and near-white pixels; favor saturated midtones
          if (luma < 0.08 || luma > 0.92) continue;
          const weight = 0.25 + sat * 2.5;
          rSum += r * weight;
          gSum += g * weight;
          bSum += b * weight;
          weightSum += weight;
        }

        if (weightSum === 0) {
          colorCache.set(imageUrl, null);
          return resolve(null);
        }

        const color = {
          r: Math.round(rSum / weightSum),
          g: Math.round(gSum / weightSum),
          b: Math.round(bSum / weightSum),
        };
        colorCache.set(imageUrl, color);
        resolve(color);
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = `/api/img-proxy?url=${encodeURIComponent(imageUrl)}`;
  });
}

async function applyAmbientColor(imageUrl) {
  const color = await extractDominantColor(imageUrl);
  if (!color) return;
  document.documentElement.style.setProperty(
    '--ambient-color',
    `rgba(${color.r}, ${color.g}, ${color.b}, 0.32)`
  );
}

/* ==================== AUTH & NAVBAR ==================== */
async function loadCurrentUser() {
  try {
    const res = await fetch('/api/me');
    if (!res.ok) return;
    const data = await res.json();
    if (!data.authenticated) {
      state.user = null;
    } else {
      const cacheKey = `ps_profile_${data.steamid}`;
      let saved = null;
      try {
        saved = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      } catch {}

      const merged = {
        ...data,
        name: !data.name.startsWith('Steam ') ? data.name : (saved?.name || data.name),
        avatar: data.avatar || saved?.avatar || '',
        avatarFrame: data.avatarFrame || saved?.avatarFrame || null,
      };
      if (merged.avatar && !merged.name.startsWith('Steam ')) {
        localStorage.setItem(cacheKey, JSON.stringify({
          name: merged.name,
          avatar: merged.avatar,
          avatarFrame: merged.avatarFrame,
        }));
      }
      state.user = merged;

      // On fresh Steam login (or if user hasn't manually overridden after login), auto-apply Steam profile region
      const isFreshLogin = window.location.hash.includes('steam_login=1');
      if (isFreshLogin) {
        localStorage.removeItem('ps_cc_manual');
        window.history.replaceState(null, '', '#/wishlist');
      }
      if (data.countryCode && (isFreshLogin || !localStorage.getItem('ps_cc_manual')) && data.countryCode !== state.cc) {
        state.cc = data.countryCode;
        localStorage.setItem('ps_cc', data.countryCode);
        state.homeData = null;
        state.catalogCache = {};
        applyStaticTranslations();
        renderLocalePicker();
      }
    }
  } catch {
    state.user = null;
  }
  renderNavAuth();
}

function renderMobileBottomNav() {
  if (!mobileBottomNav) return;
  const page = getRoute().page;
  const wishCount = state.user?.wishlistCount != null ? state.user.wishlistCount : null;

  const profileItemHtml = state.user
    ? `
      <button class="mobile-nav-item" id="mobileProfileBtn" type="button">
        <span class="mobile-nav-icon-wrap">
          <span class="mobile-nav-avatar-wrap">
            <img class="user-avatar ${state.user.avatarFrame ? '' : 'user-avatar--default-frame'}" src="${escapeHtml(state.user.avatar)}" alt="" />
            ${state.user.avatarFrame ? `<img class="user-avatar-frame" src="${escapeHtml(state.user.avatarFrame)}" alt="" />` : ''}
          </span>
        </span>
        <span>${escapeHtml(state.user.name)}</span>
      </button>
      <div class="mobile-profile-sheet hidden" id="mobileProfileSheet">
        <a class="user-menu-item" href="${escapeHtml(state.user.profileUrl)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(t('steamProfile'))}</span>
          ${ICONS.externalLink}
        </a>
        <button class="user-menu-item user-menu-item--danger" id="mobileLogoutBtn" type="button">${escapeHtml(t('logout'))}</button>
      </div>`
    : `
      <a class="mobile-nav-item" href="/auth/steam">
        <span class="mobile-nav-icon-wrap">${ICONS.user}</span>
        <span>${escapeHtml(t('loginShort'))}</span>
      </a>`;

  mobileBottomNav.innerHTML = `
    <a class="mobile-nav-item ${page === 'home' ? 'active' : ''}" href="#/">
      <span class="mobile-nav-icon-wrap">${ICONS.home}</span>
      <span>${escapeHtml(t('homeShort'))}</span>
    </a>
    <a class="mobile-nav-item ${page === 'wishlist' ? 'active' : ''}" href="#/wishlist">
      <span class="mobile-nav-icon-wrap">
        ${ICONS.star}
        ${wishCount != null ? `<span class="mobile-nav-count" id="mobileWishlistCount">${wishCount}</span>` : ''}
      </span>
      <span>${escapeHtml(t('wishlistShort'))}</span>
    </a>
    ${profileItemHtml}
  `;

  const sheet = document.getElementById('mobileProfileSheet');
  document.getElementById('mobileProfileBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    sheet?.classList.toggle('hidden');
  });

  document.getElementById('mobileLogoutBtn')?.addEventListener('click', async () => {
    await fetch('/auth/logout', { method: 'POST' });
    state.user = null;
    renderNavAuth();
    if (getRoute().page === 'wishlist') {
      window.location.hash = '#/';
    }
  });
}

function renderNavAuth() {
  if (!navAuth) return;
  renderMobileBottomNav();
  if (!state.user) {
    navAuth.innerHTML = `<a class="btn btn-primary" href="/auth/steam">${escapeHtml(t('loginSteam'))}</a>`;
    return;
  }

  const avatarHtml = state.user.avatar
    ? `<span class="user-avatar-wrap">
        <img class="user-avatar ${state.user.avatarFrame ? '' : 'user-avatar--default-frame'}" src="${escapeHtml(state.user.avatar)}" alt="" />
        ${state.user.avatarFrame ? `<img class="user-avatar-frame" src="${escapeHtml(state.user.avatarFrame)}" alt="" />` : ''}
      </span>`
    : '';

  const countHtml =
    state.user.wishlistCount != null
      ? `<span class="nav-wishlist-count" id="navWishlistCount">${state.user.wishlistCount}</span>`
      : '<span class="nav-wishlist-count" id="navWishlistCount"></span>';

  navAuth.innerHTML = `
    <a class="nav-wishlist-link" href="#/wishlist">
      ${ICONS.star}
      <span>${escapeHtml(t('wishlistNav'))}</span>
      ${countHtml}
    </a>
    <button class="user-trigger" id="userTrigger" type="button">
      ${avatarHtml}
      <span class="user-name">${escapeHtml(state.user.name)}</span>
    </button>
    <div class="user-menu hidden" id="userMenu">
      <a class="user-menu-item" href="#/wishlist">${escapeHtml(t('wishlistNav'))}</a>
      <a class="user-menu-item" href="${escapeHtml(state.user.profileUrl)}" target="_blank" rel="noopener noreferrer">
        <span>${escapeHtml(t('steamProfile'))}</span>
        ${ICONS.externalLink}
      </a>
      <button class="user-menu-item user-menu-item--danger" id="logoutBtn" type="button">${escapeHtml(t('logout'))}</button>
    </div>
  `;

  const trigger = document.getElementById('userTrigger');
  const menu = document.getElementById('userMenu');
  trigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    menu?.classList.toggle('hidden');
  });

  document.getElementById('logoutBtn')?.addEventListener('click', async () => {
    await fetch('/auth/logout', { method: 'POST' });
    state.user = null;
    renderNavAuth();
    if (getRoute().page === 'wishlist') {
      window.location.hash = '#/';
    }
  });
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('#navAuth')) {
    document.getElementById('userMenu')?.classList.add('hidden');
  }
  if (!e.target.closest('#mobileBottomNav')) {
    document.getElementById('mobileProfileSheet')?.classList.add('hidden');
  }
  if (!e.target.closest('#localePickerWrap')) {
    document.getElementById('localePopover')?.classList.add('hidden');
  }
});

/* ==================== ROUTER ==================== */
function getRoute() {
  const hash = window.location.hash || '#/';
  const gameMatch = hash.match(/^#\/game\/(\d+)/);
  if (gameMatch) return { page: 'game', appid: gameMatch[1] };
  if (hash.startsWith('#/wishlist')) return { page: 'wishlist' };
  return { page: 'home' };
}

async function renderRoute() {
  destroyActiveHls();
  disconnectCatalogObserver();
  disconnectSideNavObserver();
  stopHeroParallax();
  stopSpotlightTimer();
  stopDiscountTimer();
  resetAmbientColor();
  const route = getRoute();
  renderMobileBottomNav();
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (route.page === 'game') {
    await renderGamePage(route.appid);
  } else if (route.page === 'wishlist') {
    document.title = `${t('wishlistNav')} — PriceSentry`;
    await renderWishlistPage(false);
  } else {
    document.title = t('siteTitle');
    await renderHomePage();
  }
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && getRoute().page === 'wishlist' && state.user) {
    renderWishlistPage(true);
  }
});

window.addEventListener('hashchange', renderRoute);

/* ==================== LIVE SEARCH ==================== */
let searchTimer = null;

searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  const q = searchInput.value.trim();
  if (q.length < 2) {
    searchDropdown.classList.add('hidden');
    return;
  }
  searchTimer = setTimeout(() => performSearch(q), 260);
});

searchInput.addEventListener('focus', () => {
  if (searchInput.value.trim().length >= 2 && searchDropdown.innerHTML) {
    searchDropdown.classList.remove('hidden');
  }
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('#searchWrap')) {
    searchDropdown.classList.add('hidden');
  }
});

async function performSearch(q) {
  searchDropdown.classList.remove('hidden');
  searchDropdown.innerHTML = `<div class="search-empty">${escapeHtml(t('searching'))}</div>`;
  try {
    const res = await fetch(`/api/search?${apiParams({ q })}`);
    const data = await res.json();
    if (!data.items?.length) {
      searchDropdown.innerHTML = `<div class="search-empty">${escapeHtml(t('nothingFound'))}</div>`;
      return;
    }
    searchDropdown.innerHTML = data.items
      .slice(0, 10)
      .map((item) => {
        const discount =
          item.price && item.price.initial > item.price.final && item.price.initial > 0
            ? Math.round((1 - item.price.final / item.price.initial) * 100)
            : 0;
        const priceTag = item.price
          ? renderSteamPriceTag({
              originalPrice: item.price.initial,
              finalPrice: item.price.final,
              currency: item.price.currency,
              discountPercent: discount,
              inline: true,
              small: true,
            })
          : '';
        return `
      <a class="search-item" href="#/game/${item.appid}">
        <img src="${escapeHtml(item.tinyImage || item.assets.header)}" alt="" loading="lazy" />
        <div class="search-item-info">
          <div class="search-item-title">${escapeHtml(item.name)}</div>
        </div>
        ${priceTag}
      </a>`;
      })
      .join('');

    searchDropdown.querySelectorAll('.search-item').forEach((el) => {
      el.addEventListener('click', () => {
        searchDropdown.classList.add('hidden');
        searchInput.blur();
      });
    });
  } catch {
    searchDropdown.innerHTML = `<div class="search-empty">Ошибка поиска</div>`;
  }
}

/* ==================== HOME PAGE ==================== */
function renderHomeSkeleton() {
  appRoot.innerHTML = `
    <div class="container spotlight-wrap">
      <div class="skeleton" style="width: 100%; aspect-ratio: 3840 / 1240; min-height: 260px;"></div>
    </div>
    <div class="container">
      <div class="games-grid">
        ${Array.from({ length: 8 })
          .map(() => `<div class="skeleton" style="aspect-ratio: 16/9;"></div>`)
          .join('')}
      </div>
    </div>
  `;
}

async function fetchCatalogBatch(tab) {
  if (state.catalogLoading) return;
  let bucket = state.catalogCache[tab];
  if (!bucket) {
    bucket = { items: [], seenIds: new Set(), nextStart: 0, totalCount: 0, hasMore: true };
    state.catalogCache[tab] = bucket;
  }
  if (!bucket.hasMore) return;

  state.catalogLoading = true;
  const loader = document.getElementById('catalogLoader');
  if (loader) loader.textContent = t('loadingGames');

  try {
    const res = await fetch(`/api/catalog?${apiParams({ tab, start: bucket.nextStart, count: 50 })}`);
    if (!res.ok) throw new Error('Ошибка загрузки каталога');
    const data = await res.json();

    const newItems = [];
    for (const item of data.items || []) {
      if (bucket.seenIds.has(item.appid)) continue;
      bucket.seenIds.add(item.appid);
      bucket.items.push(item);
      newItems.push(item);
    }

    bucket.nextStart = data.nextStart;
    bucket.totalCount = data.totalCount || bucket.items.length;
    bucket.hasMore = Boolean(data.hasMore);

    if (state.activeTab === tab && getRoute().page === 'home') {
      const grid = document.getElementById('gamesGrid');
      if (grid && newItems.length) {
        if (grid.dataset.skeleton === '1') {
          grid.innerHTML = '';
          grid.dataset.skeleton = '0';
        }
        grid.insertAdjacentHTML('beforeend', newItems.map(renderGameCardHtml).join(''));
      }
      updateCatalogMeta(bucket);
    }
  } catch (err) {
    if (loader) loader.textContent = err.message || 'Ошибка загрузки';
  } finally {
    state.catalogLoading = false;
  }
}

function updateCatalogMeta(bucket) {
  const loader = document.getElementById('catalogLoader');
  if (loader) {
    loader.textContent = bucket.hasMore ? '' : t('allLoaded');
  }
}

function setupCatalogObserver() {
  disconnectCatalogObserver();
  const sentinel = document.getElementById('catalogSentinel');
  if (!sentinel) return;
  state.catalogObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        fetchCatalogBatch(state.activeTab);
      }
    },
    { rootMargin: '400px 0px' }
  );
  state.catalogObserver.observe(sentinel);
}

async function renderHomePage() {
  if (!state.homeData) {
    renderHomeSkeleton();
    try {
      const res = await fetch(`/api/home?${apiParams()}`);
      if (!res.ok) throw new Error(t('loadError'));
      state.homeData = await res.json();
      state.spotlightIdx = 0;
    } catch (err) {
      appRoot.innerHTML = `
        <div class="container">
          <div class="error-box">
            <h2>${escapeHtml(t('loadError'))}</h2>
            <p style="color: var(--text-muted);">${escapeHtml(err.message)}</p>
            <button class="btn btn-primary" onclick="location.reload()">${escapeHtml(t('retry'))}</button>
          </div>
        </div>`;
      return;
    }
  }

  const data = state.homeData;
  const spotlightPool = (data.spotlight?.length ? data.spotlight : data.popular).slice(0, 6);

  const tabsMeta = [
    { key: 'popular', label: t('tabPopular') },
    { key: 'topOnline', label: t('tabTopOnline') },
    { key: 'specials', label: t('tabSpecials') },
    { key: 'newReleases', label: t('tabNewReleases') },
    { key: 'comingSoon', label: t('tabComingSoon') },
  ];

  const bucket = state.catalogCache[state.activeTab];
  const hasCachedItems = Boolean(bucket && bucket.items.length);

  appRoot.innerHTML = `
    ${spotlightPool.length ? renderSpotlightHtml(spotlightPool) : ''}
    <div class="container">
      <div class="section-bar">
        <h1 class="section-title">${tabsMeta.find((t) => t.key === state.activeTab)?.label || 'Популярное'}</h1>
        <div class="tabs">
          ${tabsMeta
            .map(
              (t) =>
                `<button class="tab-btn ${state.activeTab === t.key ? 'active' : ''}" data-tab="${t.key}">${t.label}</button>`
            )
            .join('')}
        </div>
      </div>

      <div class="games-grid" id="gamesGrid" data-skeleton="${hasCachedItems ? '0' : '1'}">
        ${
          hasCachedItems
            ? bucket.items.map(renderGameCardHtml).join('')
            : Array.from({ length: 12 })
                .map(() => `<div class="skeleton" style="aspect-ratio: 16/9;"></div>`)
                .join('')
        }
      </div>

      <div id="catalogLoader" class="catalog-loader"></div>
      <div id="catalogSentinel" style="height: 1px;"></div>
    </div>
  `;

  if (spotlightPool.length) {
    setupSpotlightControls(spotlightPool);
  }

  appRoot.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.activeTab === btn.dataset.tab) return;
      state.activeTab = btn.dataset.tab;
      renderHomePage();
    });
  });

  if (hasCachedItems) {
    updateCatalogMeta(bucket);
  } else {
    await fetchCatalogBatch(state.activeTab);
  }

  setupCatalogObserver();
}

function setupSpotlightControls(pool) {
  stopSpotlightTimer();
  const total = pool.length;
  const wrap = document.getElementById('spotlightWrap');
  const slides = wrap?.querySelectorAll('.spotlight-slide');
  const thumbs = wrap?.querySelectorAll('.spotlight-thumb');
  if (!wrap || !slides?.length) return;

  let isPaused = false;

  function goToSlide(nextIdx) {
    state.spotlightIdx = (nextIdx + total) % total;
    slides.forEach((el, i) => el.classList.toggle('active', i === state.spotlightIdx));
    thumbs.forEach((el, i) => {
      el.classList.toggle('active', i === state.spotlightIdx);
      if (i === state.spotlightIdx) {
        const bar = el.querySelector('.spotlight-progress');
        if (bar) {
          bar.style.animation = 'none';
          void bar.offsetWidth;
          bar.style.animation = '';
        }
      }
    });
    const activeGame = pool[state.spotlightIdx];
    if (activeGame) applyAmbientColor(activeGame.assets.hero);
  }

  if (pool[state.spotlightIdx]) {
    applyAmbientColor(pool[state.spotlightIdx].assets.hero);
  }

  thumbs.forEach((btn) => {
    btn.addEventListener('click', () => {
      goToSlide(Number(btn.dataset.idx));
      resetAutoplay();
    });
  });

  wrap.querySelector('.spotlight-arrow--prev')?.addEventListener('click', (e) => {
    e.preventDefault();
    goToSlide(state.spotlightIdx - 1);
    resetAutoplay();
  });

  wrap.querySelector('.spotlight-arrow--next')?.addEventListener('click', (e) => {
    e.preventDefault();
    goToSlide(state.spotlightIdx + 1);
    resetAutoplay();
  });

  wrap.addEventListener('mouseenter', () => {
    isPaused = true;
    wrap.classList.add('paused');
  });

  wrap.addEventListener('mouseleave', () => {
    isPaused = false;
    wrap.classList.remove('paused');
  });

  function resetAutoplay() {
    stopSpotlightTimer();
    if (total <= 1) return;
    state.spotlightTimer = setInterval(() => {
      if (!isPaused) goToSlide(state.spotlightIdx + 1);
    }, 6000);
  }

  resetAutoplay();
}

function buildLogoPosAttrs(logoPosition) {
  const pin = logoPosition?.pinned || 'CenterLeft';
  const w = logoPosition?.widthPct || 45;
  const h = logoPosition?.heightPct || 55;
  return `data-pin="${escapeHtml(pin)}" style="--logo-w: ${w}%; --logo-h: ${h}%;"`;
}

function renderSpotlightHtml(pool) {
  return `
    <div class="container spotlight-wrap" id="spotlightWrap">
      <section class="spotlight">
        ${pool
          .map((game, idx) => {
            const priceTag = renderSteamPriceTag({
              originalPrice: game.originalPrice,
              finalPrice: game.finalPrice,
              currency: game.currency,
              discountPercent: game.discountPercent,
            });
            return `
            <a class="spotlight-slide ${idx === state.spotlightIdx ? 'active' : ''}" href="#/game/${game.appid}" title="${escapeHtml(game.name)}">
              <img
                class="spotlight-bg"
                src="${escapeHtml(game.assets.hero)}"
                alt="${escapeHtml(game.name)}"
                onerror="this.onerror=null; this.src='${escapeHtml(game.headerImage)}';"
              />
              <div class="spotlight-main" ${buildLogoPosAttrs(game.assets.logoPosition)}>
                <img
                  class="spotlight-logo"
                  src="${escapeHtml(game.assets.logo)}"
                  alt="${escapeHtml(game.name)}"
                  onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');"
                />
                <h2 class="spotlight-title hidden">${escapeHtml(game.name)}</h2>
              </div>
              ${priceTag}
            </a>`;
          })
          .join('')}

        <button class="spotlight-arrow spotlight-arrow--prev" type="button" aria-label="Предыдущий слайд">${ICONS.chevronLeft}</button>
        <button class="spotlight-arrow spotlight-arrow--next" type="button" aria-label="Следующий слайд">${ICONS.chevronRight}</button>
      </section>

      <div class="spotlight-thumbs">
        ${pool
          .map(
            (item, idx) => `
          <button class="spotlight-thumb ${idx === state.spotlightIdx ? 'active' : ''}" data-idx="${idx}" title="${escapeHtml(item.name)}">
            <img src="${escapeHtml(item.assets.capsule)}" alt="${escapeHtml(item.name)}" onerror="this.onerror=null;this.src='${escapeHtml(item.headerImage)}';" />
            <span class="spotlight-progress"></span>
          </button>`
          )
          .join('')}
      </div>
    </div>
  `;
}

window.__handleCardFallback = function (img, fallbackSrc) {
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = '1';
  img.src = fallbackSrc;
  img.classList.add('card-poster--contain');
  const wrap = img.parentElement;
  if (wrap && !wrap.querySelector('.card-poster-blur')) {
    const blurImg = document.createElement('img');
    blurImg.className = 'card-poster-blur';
    blurImg.src = fallbackSrc;
    blurImg.alt = '';
    blurImg.setAttribute('aria-hidden', 'true');
    wrap.insertBefore(blurImg, img);
  }
};

function renderCornerRibbon({ isDlc, isComingSoon, releaseDateText }) {
  if (isDlc) {
    return `
      <span class="dlc-ribbon" title="Дополнительный контент (DLC)">
        <span class="dlc-ribbon-band">
          <span class="dlc-ribbon-circle">${ICONS.arrowDown}</span>
          <span>DLC</span>
        </span>
      </span>`;
  }
  if (isComingSoon) {
    const raw = (releaseDateText || '').trim();
    const isGenericSoon =
      !raw || /ещё не объяв|еще не объяв|будет объяв|скоро|coming soon|to be announced|tba/i.test(raw);
    const label = isGenericSoon ? t('soon') : raw;
    return `
      <span class="dlc-ribbon dlc-ribbon--soon" title="${escapeHtml(label)}">
        <span class="dlc-ribbon-band">
          ${isGenericSoon ? `<span class="dlc-ribbon-circle">${ICONS.clock}</span>` : ''}
          <span>${escapeHtml(label)}</span>
        </span>
      </span>`;
  }
  return '';
}

function renderGameCardHtml(game) {
  const priceTagHtml = renderSteamPriceTag({
    originalPrice: game.originalPrice,
    finalPrice: game.finalPrice,
    currency: game.currency,
    discountPercent: game.discountPercent,
  });

  const onlineBadgeHtml =
    game.concurrentPlayers > 0
      ? `<span class="card-online-badge" title="Сейчас в игре в Steam">
          ${game.rank ? `<span class="card-online-rank">#${game.rank}</span>` : ''}
          <span class="card-online-dot"></span>
          <span>${new Intl.NumberFormat('ru-RU').format(game.concurrentPlayers)}</span>
        </span>`
      : '';

  return `
    <a class="game-card" href="#/game/${game.appid}" title="${escapeHtml(game.name)}">
      <div class="card-poster-wrap">
        <img
          class="card-poster"
          src="${escapeHtml(game.assets.capsule)}"
          alt="${escapeHtml(game.name)}"
          loading="lazy"
          onerror="window.__handleCardFallback(this, '${escapeHtml(game.headerImage)}')"
        />
        ${
          onlineBadgeHtml ||
          renderCornerRibbon({
            isDlc: game.isDlc,
            isComingSoon: game.isComingSoon,
            releaseDateText: game.releaseDateText,
          })
        }
        ${priceTagHtml}
      </div>
    </a>
  `;
}

/* ==================== GAME DETAIL PAGE ==================== */
function renderGameSkeleton() {
  appRoot.innerHTML = `
    <div class="container game-hero-wrap">
      <div class="skeleton" style="width: 100%; aspect-ratio: 3840 / 1240; min-height: 260px;"></div>
    </div>
  `;
}

async function renderGamePage(appid) {
  renderGameSkeleton();

  let game;
  try {
    const res = await fetch(`/api/game/${appid}?${apiParams()}`);
    if (!res.ok) throw new Error(t('loadError'));
    game = await res.json();
  } catch (err) {
    appRoot.innerHTML = `
      <div class="container">
        <div class="error-box">
          <h2>${escapeHtml(t('loadError'))}</h2>
          <p style="color: var(--text-muted);">${escapeHtml(err.message)}</p>
          <a href="#/" class="btn btn-primary">${escapeHtml(t('toHome'))}</a>
        </div>
      </div>`;
    return;
  }

  document.title = `${game.name} — PriceSentry`;

  const mediaItems = [
    ...(game.movies || []).map((m) => ({ type: 'video', ...m })),
    ...(game.screenshots || []).map((s) => ({ type: 'image', ...s })),
  ];
  state.lightboxItems = (game.screenshots || []).map((s) => s.full);

  const onlineHtml =
    game.playerCount != null
      ? `<span class="stat-badge">Онлайн: ${new Intl.NumberFormat('ru-RU').format(game.playerCount)}</span>`
      : '';

  const reviewHtml =
    game.reviews && game.reviews.totalReviews > 0
      ? `<span class="stat-badge">Отзывы: ${escapeHtml(game.reviews.scoreDesc)} (${game.reviews.positivePercent}%)</span>`
      : '';

  const metaHtml = game.metacritic
    ? `<span class="stat-badge">Metacritic: ${game.metacritic.score}</span>`
    : '';

  const heroFallback = game.screenshots?.[0]?.full || game.headerImage;
  const heroPriceTag = renderSteamPriceTag({
    originalPrice: game.priceOverview?.initial ?? null,
    finalPrice: game.isFree ? 0 : (game.priceOverview?.final ?? null),
    currency: game.priceOverview?.currency || 'USD',
    discountPercent: game.priceOverview?.discount_percent || 0,
  });

  const languages = parseSteamLanguages(game.supportedLanguages);
  const isComingSoon = Boolean(game.releaseDate?.coming_soon);
  const hasMedia = mediaItems.length > 0;
  const hasAbout = Boolean(game.detailedDescription && game.detailedDescription.trim());
  const hasRequirements = Boolean(game.pcRequirements?.minimum || game.pcRequirements?.recommended);
  const hasLanguages = languages.length > 0;
  const hasReviews = !isComingSoon && Boolean(game.reviews && game.reviews.totalReviews > 0);
  const showOnline = !isComingSoon;
  const showPrices = !game.isFree;
  const editions = Array.isArray(game.editions) ? game.editions : [];
  const dlcs = Array.isArray(game.dlcs) ? game.dlcs : [];
  const hasDlcOrEditions = editions.length > 1 || dlcs.length > 0;
  const hasActiveDiscountTimer = Boolean(
    game.discountEndDate && game.discountEndDate * 1000 > Date.now() && (game.priceOverview?.discount_percent || 0) > 0
  );

  const navItems = [
    { id: 'sec-info', label: t('secInfo'), icon: ICONS.navInfo },
    ...(showPrices ? [{ id: 'sec-prices', label: t('secPrices'), icon: ICONS.navPrices }] : []),
    ...(showOnline ? [{ id: 'sec-online', label: t('secOnline'), icon: ICONS.navOnline }] : []),
    ...(hasMedia ? [{ id: 'sec-media', label: t('secMedia'), icon: ICONS.navMedia }] : []),
    ...(hasDlcOrEditions ? [{ id: 'sec-dlc', label: dlcs.length ? t('secDlcEditions') : t('secEditions'), icon: ICONS.navDlc }] : []),
    ...(hasAbout ? [{ id: 'sec-about', label: t('secAbout'), icon: ICONS.navAbout }] : []),
    ...(hasRequirements ? [{ id: 'sec-requirements', label: t('secRequirements'), icon: ICONS.navReq }] : []),
    ...(hasLanguages ? [{ id: 'sec-languages', label: t('secLanguages'), icon: ICONS.navLang }] : []),
    ...(hasReviews ? [{ id: 'sec-reviews', label: t('secReviews'), icon: ICONS.navReviews }] : []),
  ];

  const reviewsHtml = hasReviews
    ? `
        <div class="reviews-summary-grid">
          <div class="review-stat-card">
            <div class="review-stat-label">${escapeHtml(t('steamRating'))}</div>
            <div class="review-stat-value">${escapeHtml(game.reviews.scoreDesc)}</div>
          </div>
          <div class="review-stat-card">
            <div class="review-stat-label">${escapeHtml(t('positive'))}</div>
            <div class="review-stat-value review-stat-value--pos">${game.reviews.positivePercent}% (${new Intl.NumberFormat(getLocaleCode()).format(game.reviews.totalPositive)})</div>
          </div>
          <div class="review-stat-card">
            <div class="review-stat-label">${escapeHtml(t('negative'))}</div>
            <div class="review-stat-value review-stat-value--neg">${new Intl.NumberFormat(getLocaleCode()).format(game.reviews.totalNegative)}</div>
          </div>
          <div class="review-stat-card">
            <div class="review-stat-label">${escapeHtml(t('totalReviews'))}</div>
            <div class="review-stat-value">${new Intl.NumberFormat(getLocaleCode()).format(game.reviews.totalReviews)}</div>
          </div>
        </div>
        <div class="review-bar-track">
          <div class="review-bar-fill" style="width: ${game.reviews.positivePercent}%;"></div>
        </div>`
    : '';

  appRoot.innerHTML = `
    <div class="container game-hero-wrap">
      <section class="game-hero">
        <img
          class="game-hero-bg"
          src="${escapeHtml(game.assets.hero)}"
          alt=""
          onerror="this.onerror=null; this.src='${escapeHtml(heroFallback)}';"
        />
        <div class="game-hero-logo-wrap" ${buildLogoPosAttrs(game.assets.logoPosition)}>
          <img
            class="hero-logo"
            src="${escapeHtml(game.assets.logo)}"
            alt="${escapeHtml(game.name)}"
            onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');"
          />
          <h1 class="hero-title hidden">${escapeHtml(game.name)}</h1>
        </div>
        ${renderCornerRibbon({
          isDlc: game.isDlc || game.type === 'dlc',
          isComingSoon: Boolean(game.releaseDate?.coming_soon),
          releaseDateText: game.releaseDate?.date || '',
        })}
        ${heroPriceTag}
      </section>
    </div>

    <div class="container game-detail-layout">
      <aside class="side-nav" id="gameSideNav" aria-label="Разделы">
        ${navItems
          .map(
            (item, idx) =>
              `<button class="side-nav-btn ${idx === 0 ? 'active' : ''}" type="button" data-target="${item.id}">${item.icon}<span>${escapeHtml(item.label)}</span></button>`
          )
          .join('')}
      </aside>

      <div class="game-detail-main">
        <!-- 1. Информация -->
        <section class="game-section panel" id="sec-info">
          <div class="game-info-top">
            <div class="badges-row" style="margin-bottom: 0;">
              ${hasActiveDiscountTimer ? `<span class="discount-timer-badge" id="discountTimerBadge">${ICONS.clock}<span id="discountTimerText"></span></span>` : ''}
              ${metaHtml}
              ${game.releaseDate?.date ? `<span class="stat-badge">${escapeHtml(t('releaseDate'))}: ${escapeHtml(game.releaseDate.date)}</span>` : ''}
            </div>
            <div class="store-btns-row">
              <a class="store-btn" href="${escapeHtml(game.steamUrl)}" target="_blank" rel="noopener noreferrer">
                ${ICONS.storeSteam}
                <span>Steam</span>
              </a>
              <a class="store-btn hidden" id="epicStoreBtn" href="#" target="_blank" rel="noopener noreferrer">
                ${ICONS.storeEpic}
                <span>Epic Games</span>
              </a>
              <a class="store-btn hidden" id="gogStoreBtn" href="#" target="_blank" rel="noopener noreferrer">
                ${ICONS.storeGog}
                <span>GOG</span>
              </a>
            </div>
          </div>

          ${game.shortDescription ? `<p class="hero-short-desc">${escapeHtml(game.shortDescription)}</p>` : ''}

          ${
            game.genres?.length
              ? `<div class="genre-pills">${game.genres.map((g) => `<span class="genre-pill">${escapeHtml(g)}</span>`).join('')}</div>`
              : ''
          }

          ${
            game.developers?.length || game.publishers?.length
              ? `<div class="hero-meta-grid" style="margin-bottom: 0;">
                  ${game.developers?.length ? `<div>${escapeHtml(t('developer'))}: <strong>${escapeHtml(game.developers.join(', '))}</strong></div>` : ''}
                  ${game.publishers?.length ? `<div>${escapeHtml(t('publisher'))}: <strong>${escapeHtml(game.publishers.join(', '))}</strong></div>` : ''}
                </div>`
              : ''
          }
        </section>

        <!-- 2. Цены -->
        ${
          showPrices
            ? `
          <section class="game-section panel" id="sec-prices">
            <div class="panel-header">
              <div>
                <h2 class="panel-title">${escapeHtml(t('pricesTitle'))}</h2>
                <p class="panel-subtitle" id="pricesSubtitle">${escapeHtml(t('loadingPrices'))}</p>
              </div>
              <div class="price-controls">
                <label style="font-size: 0.84rem; color: var(--text-muted);">${escapeHtml(t('currencyLabel'))}</label>
                <select id="compareCurrencySelect" class="select-control">
                  <option value="USD" ${state.compareCurrency === 'USD' ? 'selected' : ''}>USD ($)</option>
                  <option value="MDL" ${state.compareCurrency === 'MDL' ? 'selected' : ''}>MDL</option>
                  <option value="EUR" ${state.compareCurrency === 'EUR' ? 'selected' : ''}>EUR (€)</option>
                  <option value="RUB" ${state.compareCurrency === 'RUB' ? 'selected' : ''}>RUB (₽)</option>
                  <option value="UAH" ${state.compareCurrency === 'UAH' ? 'selected' : ''}>UAH (₴)</option>
                </select>
                <select id="priceSortSelect" class="select-control">
                  <option value="cheapest" selected>${escapeHtml(t('sortCheapest'))}</option>
                  <option value="expensive">${escapeHtml(t('sortExpensive'))}</option>
                  <option value="region">${escapeHtml(t('sortRegion'))}</option>
                </select>
              </div>
            </div>
            <div id="pricesTableContainer">
              <div class="skeleton" style="height: 300px;"></div>
            </div>
          </section>`
            : ''
        }

        <!-- 3. Онлайн -->
        ${
          showOnline
            ? `
          <section class="game-section panel" id="sec-online">
            <div class="panel-header">
              <div>
                <h2 class="panel-title">${escapeHtml(t('onlineChartTitle'))}</h2>
                <p class="panel-subtitle" id="onlineSubtitle">${escapeHtml(t('loadingHistory'))}</p>
              </div>
              <div class="tabs" id="onlineRangeTabs">
                <button class="tab-btn" type="button" data-range="24h">${escapeHtml(t('range24h'))}</button>
                <button class="tab-btn active" type="button" data-range="7d">${escapeHtml(t('range7d'))}</button>
                <button class="tab-btn" type="button" data-range="30d">${escapeHtml(t('range30d'))}</button>
                <button class="tab-btn" type="button" data-range="1y">${escapeHtml(t('range1y'))}</button>
                <button class="tab-btn" type="button" data-range="all">${escapeHtml(t('rangeAll'))}</button>
              </div>
            </div>
            <div id="onlineChartArea">
              <div class="skeleton" style="height: 300px;"></div>
            </div>
          </section>`
            : ''
        }

        <!-- 4. Медиа -->
        ${
          hasMedia
            ? `
          <section class="game-section panel" id="sec-media">
            <div class="panel-header">
              <div>
                <h2 class="panel-title">${escapeHtml(t('secMedia'))}</h2>
                <p class="panel-subtitle">${game.movies.length} ${escapeHtml(t('videosWord'))} · ${game.screenshots.length} ${escapeHtml(t('screenshotsWord'))}</p>
              </div>
            </div>
            <div class="media-stage" id="mediaStage"></div>
            <div class="media-strip" id="mediaStrip">
              ${mediaItems
                .map(
                  (m, idx) => `
                <button class="media-thumb ${idx === 0 ? 'active' : ''}" data-media-idx="${idx}" title="${escapeHtml(m.name || '')}">
                  <img src="${escapeHtml(m.type === 'video' ? m.thumbnail : m.thumb)}" alt="" loading="lazy" />
                  ${m.type === 'video' ? `<span class="play-badge"><span>${ICONS.play}</span></span>` : ''}
                </button>`
                )
                .join('')}
            </div>
          </section>`
            : ''
        }

        <!-- 4.5. DLC и издания -->
        ${
          hasDlcOrEditions
            ? `
          <section class="game-section panel" id="sec-dlc">
            <div class="panel-header">
              <h2 class="panel-title">${escapeHtml(dlcs.length && editions.length > 1 ? t('secDlcEditions') : dlcs.length ? t('secDlcOnly') : t('secEditions'))}</h2>
            </div>
            ${
              editions.length > 1
                ? `
              <div class="dlc-subsection-title">${escapeHtml(t('editionsSubtitle'))}</div>
              <div class="editions-list">
                ${editions
                  .map(
                    (ed) => `
                  <div class="edition-row">
                    <span class="edition-name">${escapeHtml(ed.name)}</span>
                    ${renderSteamPriceTag({
                      originalPrice: ed.originalPrice,
                      finalPrice: ed.finalPrice,
                      currency: ed.currency,
                      discountPercent: ed.discountPercent,
                      inline: true,
                      small: true,
                    })}
                  </div>`
                  )
                  .join('')}
              </div>`
                : ''
            }
            ${
              dlcs.length
                ? `
              ${editions.length > 1 ? `<div class="dlc-subsection-title">${escapeHtml(t('dlcsSubtitle'))} (${dlcs.length})</div>` : ''}
              <div class="dlc-grid">${dlcs.map(renderGameCardHtml).join('')}</div>`
                : ''
            }
          </section>`
            : ''
        }

        <!-- 5. Об игре -->
        ${
          hasAbout
            ? `
          <section class="game-section panel" id="sec-about">
            <div class="panel-header">
              <h2 class="panel-title">${escapeHtml(t('secAbout'))}</h2>
            </div>
            <div class="steam-description">${sanitizeSteamHtml(game.detailedDescription)}</div>
          </section>`
            : ''
        }

        <!-- 6. Системные требования -->
        ${
          hasRequirements
            ? `
          <section class="game-section panel" id="sec-requirements">
            <div class="panel-header">
              <h2 class="panel-title">${escapeHtml(t('secRequirements'))}</h2>
            </div>
            <div class="req-grid">
              ${game.pcRequirements?.minimum ? `<div class="req-box">${sanitizeSteamHtml(game.pcRequirements.minimum)}</div>` : ''}
              ${game.pcRequirements?.recommended ? `<div class="req-box">${sanitizeSteamHtml(game.pcRequirements.recommended)}</div>` : ''}
            </div>
          </section>`
            : ''
        }

        <!-- 7. Поддерживаемые языки -->
        ${
          hasLanguages
            ? `
          <section class="game-section panel" id="sec-languages">
            <div class="panel-header">
              <h2 class="panel-title">${escapeHtml(t('secLanguagesFull'))}</h2>
            </div>
            <div class="table-wrap">
              <table class="prices-table">
                <thead>
                  <tr>
                    <th>${escapeHtml(t('colLang'))}</th>
                    <th>${escapeHtml(t('colUiSubs'))}</th>
                    <th>${escapeHtml(t('colAudio'))}</th>
                  </tr>
                </thead>
                <tbody>
                  ${languages
                    .map(
                      (lang) => `
                    <tr>
                      <td><strong>${escapeHtml(lang.name)}</strong></td>
                      <td><span class="lang-check">${ICONS.check}</span></td>
                      <td>${lang.audio ? `<span class="lang-check">${ICONS.check}</span>` : '<span class="lang-dash">—</span>'}</td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </section>`
            : ''
        }

        <!-- 8. Рейтинг пользователей -->
        ${
          hasReviews
            ? `
          <section class="game-section panel" id="sec-reviews">
            <div class="panel-header">
              <h2 class="panel-title">${escapeHtml(t('secReviewsFull'))}</h2>
            </div>
            ${reviewsHtml}
          </section>`
            : ''
        }
      </div>
    </div>
  `;

  const heroImgEl = document.querySelector('.game-hero-bg');
  if (heroImgEl) {
    const syncColor = () => applyAmbientColor(heroImgEl.currentSrc || heroImgEl.src);
    if (heroImgEl.complete && heroImgEl.naturalWidth > 0) {
      syncColor();
    } else {
      heroImgEl.addEventListener('load', syncColor);
    }
  }

  setupHeroParallax();
  setupSideNav(navItems);

  if (hasActiveDiscountTimer) {
    startDiscountCountdown(game.discountEndDate);
  }

  if (hasMedia) {
    setupMediaStage(mediaItems);
  }

  if (showOnline) {
    loadOnlineChart(game);
  }
  if (showPrices) {
    loadRegionalPrices(game);
  }
}

function startDiscountCountdown(endUnixSec) {
  stopDiscountTimer();
  const textEl = document.getElementById('discountTimerText');
  const badgeEl = document.getElementById('discountTimerBadge');
  if (!textEl || !badgeEl) return;

  function tick() {
    const diffSec = Math.floor(endUnixSec - Date.now() / 1000);
    if (diffSec <= 0) {
      badgeEl.remove();
      stopDiscountTimer();
      return;
    }
    const days = Math.floor(diffSec / 86400);
    const hours = Math.floor((diffSec % 86400) / 3600);
    const mins = Math.floor((diffSec % 3600) / 60);
    const secs = diffSec % 60;
    const pad2 = (n) => String(n).padStart(2, '0');
    const timeStr =
      days > 0
        ? `${days} ${t('daysShort')} ${pad2(hours)}:${pad2(mins)}:${pad2(secs)}`
        : `${pad2(hours)}:${pad2(mins)}:${pad2(secs)}`;
    textEl.textContent = `${t('discountEndsIn')} ${timeStr}`;
  }

  tick();
  state.discountTimer = setInterval(tick, 1000);
}

function removeSectionAndNav(secId) {
  document.getElementById(secId)?.remove();
  document.querySelector(`#gameSideNav .side-nav-btn[data-target="${secId}"]`)?.remove();
}

async function loadOnlineChart(game) {
  const area = document.getElementById('onlineChartArea');
  const subtitle = document.getElementById('onlineSubtitle');
  const tabsWrap = document.getElementById('onlineRangeTabs');
  if (!area) return;

  let historyData;
  try {
    const res = await fetch(`/api/game/${game.appid}/players-history`);
    if (!res.ok) {
      removeSectionAndNav('sec-online');
      return;
    }
    historyData = await res.json();
  } catch {
    removeSectionAndNav('sec-online');
    return;
  }

  const allPoints = historyData.points || [];
  if (allPoints.length < 2) {
    removeSectionAndNav('sec-online');
    return;
  }

  const RANGE_MS = {
    '24h': 24 * 60 * 60 * 1000,
    '7d': 7 * 24 * 60 * 60 * 1000,
    '30d': 30 * 24 * 60 * 60 * 1000,
    '1y': 365 * 24 * 60 * 60 * 1000,
    all: null,
  };

  let activeRange = '7d';
  const fmtNum = (n) => (n != null ? new Intl.NumberFormat('ru-RU').format(Math.round(n)) : '—');
  const fmtShortDate = (ts) =>
    new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(ts));

  function getFilteredPoints(range) {
    const ms = RANGE_MS[range];
    if (!ms) return allPoints;
    const latestTs = allPoints[allPoints.length - 1][0];
    const cutoff = latestTs - ms;
    const sliced = allPoints.filter((p) => p[0] >= cutoff);
    return sliced.length >= 2 ? sliced : allPoints.slice(-Math.min(allPoints.length, 24));
  }

  function formatAxisDate(ts, range) {
    const d = new Date(ts);
    if (range === '24h') {
      return new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit' }).format(d);
    }
    if (range === '7d' || range === '30d') {
      return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' }).format(d);
    }
    return new Intl.DateTimeFormat('ru-RU', { month: 'short', year: '2-digit' }).format(d);
  }

  function formatTooltipDate(ts) {
    return new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ts));
  }

  function formatYAxis(val) {
    if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(1)}M`;
    if (val >= 1_000) return `${(val / 1_000).toFixed(val >= 10_000 ? 0 : 1)}K`;
    return String(Math.round(val));
  }

  function renderChartForRange(range) {
    activeRange = range;
    const pts = getFilteredPoints(range);
    const values = pts.map((p) => p[1]);
    const periodPeak = Math.max(...values);
    const periodAvg = values.reduce((a, b) => a + b, 0) / values.length;

    if (subtitle) {
      subtitle.textContent = `${t('pointsOnChart')}: ${pts.length} · ${fmtShortDate(pts[0][0])} — ${fmtShortDate(pts[pts.length - 1][0])}`;
    }

    area.innerHTML = `
      <div class="chart-stats-grid">
        <div class="review-stat-card">
          <div class="review-stat-label">${escapeHtml(t('nowPlaying'))}</div>
          <div class="review-stat-value review-stat-value--pos">${fmtNum(historyData.current)}</div>
        </div>
        <div class="review-stat-card">
          <div class="review-stat-label">${escapeHtml(t('periodPeak'))}</div>
          <div class="review-stat-value">${fmtNum(periodPeak)}</div>
        </div>
        <div class="review-stat-card">
          <div class="review-stat-label">${escapeHtml(t('periodAvg'))}</div>
          <div class="review-stat-value">${fmtNum(periodAvg)}</div>
        </div>
        <div class="review-stat-card">
          <div class="review-stat-label">${escapeHtml(t('allTimePeak'))}</div>
          <div class="review-stat-value">${fmtNum(historyData.peakAllTime)}</div>
          ${historyData.peakAllTimeDate ? `<div class="chart-stat-sub">${fmtShortDate(historyData.peakAllTimeDate)}</div>` : ''}
        </div>
      </div>
      <div class="chart-canvas-wrap" id="chartWrap">
        <canvas id="onlineCanvas"></canvas>
        <div class="chart-tooltip hidden" id="chartTooltip">
          <div class="chart-tooltip-date" id="chartTooltipDate"></div>
          <div class="chart-tooltip-val" id="chartTooltipVal"></div>
        </div>
      </div>
    `;

    const wrap = document.getElementById('chartWrap');
    const canvas = document.getElementById('onlineCanvas');
    const tooltip = document.getElementById('chartTooltip');
    const tipDate = document.getElementById('chartTooltipDate');
    const tipVal = document.getElementById('chartTooltipVal');
    const ctx = canvas.getContext('2d');

    const pad = { top: 20, right: 18, bottom: 32, left: 54 };
    const minTs = pts[0][0];
    const maxTs = pts[pts.length - 1][0] || minTs + 1;
    const minVal = 0;
    const rawMax = Math.max(...values, 1);
    const maxVal = rawMax * 1.12;

    let hoverIdx = -1;

    function draw() {
      const rect = wrap.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const W = rect.width;
      const H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const plotW = W - pad.left - pad.right;
      const plotH = H - pad.top - pad.bottom;

      const xFor = (ts) => pad.left + ((ts - minTs) / Math.max(1, maxTs - minTs)) * plotW;
      const yFor = (val) => pad.top + plotH - ((val - minVal) / (maxVal - minVal)) * plotH;

      ctx.clearRect(0, 0, W, H);

      // Horizontal grid + Y labels
      const gridLines = 4;
      ctx.font = '500 11px "Google Sans", sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      for (let i = 0; i <= gridLines; i++) {
        const ratio = i / gridLines;
        const val = maxVal * (1 - ratio);
        const y = pad.top + plotH * ratio;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pad.left, y);
        ctx.lineTo(W - pad.right, y);
        ctx.stroke();

        ctx.fillStyle = '#71717a';
        ctx.fillText(formatYAxis(val), pad.left - 10, y);
      }

      // X-axis date labels
      const xTicks = Math.min(6, Math.max(2, Math.floor(plotW / 120)));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = '#71717a';
      for (let i = 0; i <= xTicks; i++) {
        const ts = minTs + ((maxTs - minTs) * i) / xTicks;
        const x = xFor(ts);
        ctx.fillText(formatAxisDate(ts, range), x, pad.top + plotH + 10);
      }

      // Area fill
      ctx.beginPath();
      pts.forEach(([ts, val], idx) => {
        const x = xFor(ts);
        const y = yFor(val);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.lineTo(xFor(pts[pts.length - 1][0]), pad.top + plotH);
      ctx.lineTo(xFor(pts[0][0]), pad.top + plotH);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + plotH);
      grad.addColorStop(0, 'rgba(34, 197, 94, 0.24)');
      grad.addColorStop(1, 'rgba(34, 197, 94, 0.0)');
      ctx.fillStyle = grad;
      ctx.fill();

      // Line stroke
      ctx.beginPath();
      pts.forEach(([ts, val], idx) => {
        const x = xFor(ts);
        const y = yFor(val);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Hover crosshair + point
      if (hoverIdx >= 0 && hoverIdx < pts.length) {
        const [ts, val] = pts[hoverIdx];
        const x = xFor(ts);
        const y = yFor(val);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(x, pad.top);
        ctx.lineTo(x, pad.top + plotH);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#22c55e';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#0e0e10';
        ctx.stroke();
      }
    }

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const plotW = rect.width - pad.left - pad.right;
      const ratio = Math.max(0, Math.min(1, (mx - pad.left) / Math.max(1, plotW)));
      const targetTs = minTs + ratio * (maxTs - minTs);

      // Binary search nearest point
      let lo = 0;
      let hi = pts.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (pts[mid][0] < targetTs) lo = mid + 1;
        else hi = mid;
      }
      if (lo > 0 && Math.abs(pts[lo - 1][0] - targetTs) < Math.abs(pts[lo][0] - targetTs)) {
        lo -= 1;
      }

      hoverIdx = lo;
      const [ts, val] = pts[hoverIdx];
      tipDate.textContent = formatTooltipDate(ts);
      tipVal.textContent = `${fmtNum(val)} ${t('playersWord')}`;
      tooltip.classList.remove('hidden');

      const tipW = tooltip.offsetWidth;
      const leftPos = mx + 14 + tipW > rect.width ? mx - tipW - 14 : mx + 14;
      tooltip.style.left = `${Math.max(8, leftPos)}px`;
      draw();
    });

    canvas.addEventListener('mouseleave', () => {
      hoverIdx = -1;
      tooltip.classList.add('hidden');
      draw();
    });

    draw();
  }

  tabsWrap?.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      tabsWrap.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderChartForRange(btn.dataset.range);
    });
  });

  renderChartForRange(activeRange);
}

function setupSideNav(navItems) {
  disconnectSideNavObserver();
  const buttons = [...document.querySelectorAll('#gameSideNav .side-nav-btn')];
  if (!buttons.length) return;

  function setActive(id) {
    buttons.forEach((btn) => btn.classList.toggle('active', btn.dataset.target === id));
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (target) {
        setActive(btn.dataset.target);
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const sections = navItems.map((item) => document.getElementById(item.id)).filter(Boolean);
  state.sideNavObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) {
        setActive(visible[0].target.id);
      }
    },
    { rootMargin: '-80px 0px -65% 0px', threshold: 0 }
  );

  sections.forEach((sec) => state.sideNavObserver.observe(sec));
}

function setupMediaStage(mediaItems) {
  const stage = document.getElementById('mediaStage');
  const thumbs = document.querySelectorAll('#mediaStrip .media-thumb');

  function showMedia(idx) {
    destroyActiveHls();
    thumbs.forEach((t, i) => t.classList.toggle('active', i === idx));
    const item = mediaItems[idx];

    if (item.type === 'video') {
      const posterAttr = item.thumbnail ? `poster="${escapeHtml(item.thumbnail)}"` : '';
      const mediaTag = item.hls
        ? `<hls-video src="${escapeHtml(item.hls)}" ${posterAttr} playsinline crossorigin="anonymous"></hls-video>`
        : `<video src="${escapeHtml(item.mp4 || item.webm || '')}" ${posterAttr} playsinline></video>`;

      stage.innerHTML = `
        <video-player lang="${state.lang}">
          <video-skin>
            ${mediaTag}
          </video-skin>
        </video-player>
      `;
    } else {
      const screenshotIdx = state.lightboxItems.indexOf(item.full);
      stage.innerHTML = `<img src="${escapeHtml(item.full)}" alt="Скриншот игры" />`;
      stage.querySelector('img').addEventListener('click', () => {
        openLightbox(screenshotIdx >= 0 ? screenshotIdx : 0);
      });
    }
  }

  thumbs.forEach((btn) => {
    btn.addEventListener('click', () => showMedia(Number(btn.dataset.mediaIdx)));
  });

  showMedia(0);
}

async function loadRegionalPrices(game) {
  const container = document.getElementById('pricesTableContainer');
  const subtitle = document.getElementById('pricesSubtitle');
  const currencySelect = document.getElementById('compareCurrencySelect');
  const sortSelect = document.getElementById('priceSortSelect');

  if (game.isFree) {
    subtitle.textContent = 'Бесплатная игра во всех регионах Steam.';
    container.innerHTML = `<div style="padding: 16px; color: var(--green); font-weight: 700;">Бесплатно</div>`;
    return;
  }

  let priceData;
  try {
    const res = await fetch(`/api/game/${game.appid}/prices?${apiParams({ name: game.name, isDlc: game.isDlc ? '1' : '0', v: '5' })}`);
    if (!res.ok) {
      removeSectionAndNav('sec-prices');
      return;
    }
    priceData = await res.json();
  } catch {
    removeSectionAndNav('sec-prices');
    return;
  }

  const hasAnyPrice = (priceData.regions || []).some((r) => r.status === 'ok' && r.price);
  if (!hasAnyPrice) {
    removeSectionAndNav('sec-prices');
    return;
  }

  let epicData = null;
  let epicLoading = false;
  let gogData = null;
  let gogLoading = false;
  const openState = { steam: false, epic: false, gog: false };

  function buildRegionsTableHtml(regionsList, rates, targetCur, sortMode, storeHeaderLabel) {
    const validPrices = regionsList.filter((r) => r.status === 'ok' && r.priceUsd != null);
    const minUsd = validPrices.length ? Math.min(...validPrices.map((r) => r.priceUsd)) : null;

    const sorted = [...regionsList].sort((a, b) => {
      const aName = getRegionDisplayName(a);
      const bName = getRegionDisplayName(b);
      if (sortMode === 'region') return aName.localeCompare(bName, getLocaleCode());
      const aOk = a.status === 'ok' && a.priceUsd != null;
      const bOk = b.status === 'ok' && b.priceUsd != null;
      if (aOk && !bOk) return -1;
      if (!aOk && bOk) return 1;
      if (!aOk && !bOk) return aName.localeCompare(bName, getLocaleCode());
      return sortMode === 'expensive' ? b.priceUsd - a.priceUsd : a.priceUsd - b.priceUsd;
    });

    return `
      <div class="table-wrap">
        <table class="prices-table">
          <thead>
            <tr>
              <th>${escapeHtml(t('colRegion'))}</th>
              <th>${escapeHtml(storeHeaderLabel)}</th>
              <th>${escapeHtml(t('colDiscount'))}</th>
              <th>${escapeHtml(t('colInCurrency'))} ${escapeHtml(targetCur)}</th>
            </tr>
          </thead>
          <tbody>
            ${sorted
              .map((r) => {
                const flagCode = (r.code || r.cc).toLowerCase();
                const regName = getRegionDisplayName(r);
                const flagImg = `<img class="region-flag-icon" src="https://flagcdn.com/w40/${escapeHtml(flagCode)}.png" alt="${escapeHtml(r.code)}" loading="lazy" />`;

                if (r.status !== 'ok' || !r.price) {
                  return `
                    <tr>
                      <td><div class="region-cell">${flagImg} <span>${escapeHtml(regName)}</span></div></td>
                      <td colspan="3" style="color: var(--text-dim);">${escapeHtml(t('unavailableRegion'))}</td>
                    </tr>`;
                }

                const isBest = minUsd != null && r.priceUsd === minUsd;

                return `
                  <tr class="${isBest ? 'best-row' : ''}">
                    <td>
                      <div class="region-cell">
                        ${flagImg}
                        <span>${escapeHtml(regName)}</span>
                        ${isBest ? `<span class="best-tag">${escapeHtml(t('minBadge'))}</span>` : ''}
                      </div>
                    </td>
                    <td>
                      ${
                        r.price.discountPercent > 0 && r.price.initialFormatted
                          ? `<span class="price-old" style="margin-right: 8px;">${escapeHtml(r.price.initialFormatted)}</span>`
                          : ''
                      }
                      <strong>${escapeHtml(r.price.finalFormatted)}</strong>
                    </td>
                    <td>
                      ${r.price.discountPercent > 0 ? `<span class="discount-tag">-${r.price.discountPercent}%</span>` : '<span style="color: var(--text-dim);">—</span>'}
                    </td>
                    <td><strong>${formatConverted(r.priceUsd, targetCur, rates)}</strong></td>
                  </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>`;
  }

  // Show Epic / GOG buttons in #sec-info ONLY when direct store URLs exist
  if (priceData.stores?.epic?.url) {
    const eb = document.getElementById('epicStoreBtn');
    if (eb) {
      eb.href = priceData.stores.epic.url;
      eb.classList.remove('hidden');
    }
  }
  if (priceData.stores?.gog?.url) {
    const gb = document.getElementById('gogStoreBtn');
    if (gb) {
      gb.href = priceData.stores.gog.url;
      gb.classList.remove('hidden');
    }
  }

  function renderTable() {
    const targetCur = currencySelect.value;
    state.compareCurrency = targetCur;
    localStorage.setItem('steamhub_currency', targetCur);

    const sortMode = sortSelect.value;
    const validSteam = priceData.regions.filter((r) => r.status === 'ok' && r.priceUsd != null);
    const stores = priceData.stores || {};

    const lowStr =
      stores.cheapestEver?.priceUsd != null
        ? ` · ${t('historicalLow')}: ${formatConverted(stores.cheapestEver.priceUsd, targetCur, priceData.rates)}`
        : '';

    subtitle.textContent = `${t('regionsCount')}: ${priceData.regions.length} · ${t('availableCount')}: ${validSteam.length}${lowStr}`;

    const currentSteamRow = priceData.regions.find((r) => r.cc === state.cc && r.status === 'ok' && r.price) || validSteam[0];
    const steamHeaderPrice = currentSteamRow
      ? renderSteamPriceTag({
          originalPrice: Math.round(currentSteamRow.price.initial * 100),
          finalPrice: Math.round(currentSteamRow.price.final * 100),
          currency: currentSteamRow.price.currency,
          discountPercent: currentSteamRow.price.discountPercent,
          inline: true,
          small: true,
        })
      : `<span class="store-acc-sub">${escapeHtml(t('noPriceFound'))}</span>`;

    const currentEpicRow = epicData?.regions?.find((r) => r.cc === state.cc && r.status === 'ok' && r.price);
    const epicHeaderPrice = currentEpicRow
      ? renderSteamPriceTag({
          originalPrice: Math.round(currentEpicRow.price.initial * 100),
          finalPrice: Math.round(currentEpicRow.price.final * 100),
          currency: currentEpicRow.price.currency,
          discountPercent: currentEpicRow.price.discountPercent,
          inline: true,
          small: true,
        })
      : stores.epic
      ? renderSteamPriceTag({
          originalPrice: Math.round((stores.epic.retail ?? stores.epic.retailUsd) * 100),
          finalPrice: Math.round((stores.epic.price ?? stores.epic.priceUsd) * 100),
          currency: stores.epic.currency || 'USD',
          discountPercent: stores.epic.discountPercent,
          inline: true,
          small: true,
        })
      : `<span class="store-acc-sub">${escapeHtml(t('noPriceFound'))}</span>`;

    const currentGogRow = gogData?.regions?.find((r) => r.cc === state.cc && r.status === 'ok' && r.price);
    const gogHeaderPrice = currentGogRow
      ? renderSteamPriceTag({
          originalPrice: Math.round(currentGogRow.price.initial * 100),
          finalPrice: Math.round(currentGogRow.price.final * 100),
          currency: currentGogRow.price.currency,
          discountPercent: currentGogRow.price.discountPercent,
          inline: true,
          small: true,
        })
      : stores.gog
      ? renderSteamPriceTag({
          originalPrice: Math.round((stores.gog.retail ?? stores.gog.retailUsd) * 100),
          finalPrice: Math.round((stores.gog.price ?? stores.gog.priceUsd) * 100),
          currency: stores.gog.currency || 'USD',
          discountPercent: stores.gog.discountPercent,
          inline: true,
          small: true,
        })
      : `<span class="store-acc-sub">${escapeHtml(t('clickToExpand'))}</span>`;

    const steamBodyHtml = buildRegionsTableHtml(priceData.regions, priceData.rates, targetCur, sortMode, t('colSteamPrice'));

    let epicBodyHtml = `<div class="skeleton" style="height: 180px;"></div>`;
    if (epicData) {
      if (epicData.found && epicData.regions?.some((r) => r.status === 'ok')) {
        epicBodyHtml = buildRegionsTableHtml(epicData.regions, epicData.rates, targetCur, sortMode, 'Epic Games');
      } else {
        epicBodyHtml = `<p class="store-acc-note" style="margin:0;">${escapeHtml(t('noPriceFound'))}</p>`;
      }
    } else if (!stores.epic?.hasRegionalApi) {
      if (stores.epic?.regions?.length) {
        const epicRegionsEnriched = stores.epic.regions.map((r) => {
          const rate = priceData.rates?.[r.currency] || (r.currency === 'GBP' ? 0.79 : 1);
          return { ...r, priceUsd: Number((r.price.final / rate).toFixed(2)) };
        });
        epicBodyHtml = buildRegionsTableHtml(epicRegionsEnriched, priceData.rates, targetCur, sortMode, 'Epic Games');
      } else if (stores.epic) {
        epicBodyHtml = `<p class="store-acc-note"><strong>$${stores.epic.priceUsd.toFixed(2)} USD</strong> (${escapeHtml(formatConverted(stores.epic.priceUsd, targetCur, priceData.rates))})</p>`;
      }
    }

    let gogBodyHtml = `<div class="skeleton" style="height: 180px;"></div>`;
    if (gogData) {
      if (gogData.found && gogData.regions?.some((r) => r.status === 'ok')) {
        gogBodyHtml = buildRegionsTableHtml(gogData.regions, gogData.rates, targetCur, sortMode, 'GOG');
      } else {
        gogBodyHtml = `<p class="store-acc-note" style="margin:0;">${escapeHtml(t('gogNotFound'))}</p>`;
      }
    }

    const epicAccHtml = stores.epic
      ? `
        <div class="store-acc ${openState.epic ? 'open' : ''}" data-store="epic">
          <button class="store-acc-header" type="button">
            <div class="store-acc-left">
              ${ICONS.storeEpic}
              <div>
                <div class="store-acc-title">Epic Games</div>
                <div class="store-acc-sub">${escapeHtml(t('clickToExpand'))}</div>
              </div>
            </div>
            <div class="store-acc-right">
              ${epicHeaderPrice}
              <span class="store-acc-chevron">${ICONS.chevronDown}</span>
            </div>
          </button>
          <div class="store-acc-body">${epicBodyHtml}</div>
        </div>`
      : '';

    const gogAccHtml = stores.gog
      ? `
        <div class="store-acc ${openState.gog ? 'open' : ''}" data-store="gog">
          <button class="store-acc-header" type="button">
            <div class="store-acc-left">
              ${ICONS.storeGog}
              <div>
                <div class="store-acc-title">GOG</div>
                <div class="store-acc-sub">${escapeHtml(t('clickToExpand'))}</div>
              </div>
            </div>
            <div class="store-acc-right">
              ${gogHeaderPrice}
              <span class="store-acc-chevron">${ICONS.chevronDown}</span>
            </div>
          </button>
          <div class="store-acc-body">${gogBodyHtml}</div>
        </div>`
      : '';

    container.innerHTML = `
      <div class="store-accordions">
        <div class="store-acc ${openState.steam ? 'open' : ''}" data-store="steam">
          <button class="store-acc-header" type="button">
            <div class="store-acc-left">
              ${ICONS.storeSteam}
              <div>
                <div class="store-acc-title">Steam</div>
                <div class="store-acc-sub">${escapeHtml(t('clickToExpand'))}</div>
              </div>
            </div>
            <div class="store-acc-right">
              ${steamHeaderPrice}
              <span class="store-acc-chevron">${ICONS.chevronDown}</span>
            </div>
          </button>
          <div class="store-acc-body">${steamBodyHtml}</div>
        </div>
        ${epicAccHtml}
        ${gogAccHtml}
      </div>
    `;

    container.querySelectorAll('.store-acc-header').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const acc = btn.closest('.store-acc');
        const storeKey = acc.dataset.store;
        openState[storeKey] = !openState[storeKey];
        acc.classList.toggle('open', openState[storeKey]);

        if (storeKey === 'epic' && openState.epic && stores.epic?.hasRegionalApi && !epicData && !epicLoading) {
          epicLoading = true;
          try {
            const res = await fetch(
              `/api/epic/prices?${apiParams({
                name: game.name,
                offerId: stores.epic.offerId || '',
                isDlc: game.isDlc ? '1' : '0',
              })}`
            );
            epicData = res.ok ? await res.json() : { found: false, regions: [] };
            if (epicData.storeUrl) {
              const eb = document.getElementById('epicStoreBtn');
              if (eb) eb.href = epicData.storeUrl;
            }
          } catch {
            epicData = { found: false, regions: [] };
          } finally {
            epicLoading = false;
            renderTable();
          }
        }

        if (storeKey === 'gog' && openState.gog && !gogData && !gogLoading) {
          gogLoading = true;
          try {
            const res = await fetch(
              `/api/gog/prices?${apiParams({
                name: game.name,
                gogId: stores.gog?.gogId || '',
                isDlc: game.isDlc ? '1' : '0',
              })}`
            );
            gogData = res.ok ? await res.json() : { found: false, regions: [] };
            if (gogData.storeUrl && !gogData.storeUrl.includes('/games?query=')) {
              const gb = document.getElementById('gogStoreBtn');
              if (gb) gb.href = gogData.storeUrl;
            }
          } catch {
            gogData = { found: false, regions: [] };
          } finally {
            gogLoading = false;
            renderTable();
          }
        }
      });
    });
  }

  currencySelect.addEventListener('change', renderTable);
  sortSelect.addEventListener('change', renderTable);
  renderTable();
}

/* ==================== LIGHTBOX ==================== */
function openLightbox(idx) {
  if (!state.lightboxItems.length) return;
  state.lightboxIdx = idx;
  updateLightbox();
  lightbox.classList.remove('hidden');
}

function updateLightbox() {
  lightboxImg.src = state.lightboxItems[state.lightboxIdx];
  lightboxCounter.textContent = `${state.lightboxIdx + 1} / ${state.lightboxItems.length}`;
}

function closeLightbox() {
  lightbox.classList.add('hidden');
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
lightboxPrev.addEventListener('click', () => {
  state.lightboxIdx = (state.lightboxIdx - 1 + state.lightboxItems.length) % state.lightboxItems.length;
  updateLightbox();
});
lightboxNext.addEventListener('click', () => {
  state.lightboxIdx = (state.lightboxIdx + 1) % state.lightboxItems.length;
  updateLightbox();
});
document.addEventListener('keydown', (e) => {
  if (lightbox.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lightboxPrev.click();
  if (e.key === 'ArrowRight') lightboxNext.click();
});

/* ==================== WISHLIST PAGE ==================== */
async function renderWishlistPage(fresh = false) {
  if (!state.user) {
    await loadCurrentUser();
  }

  if (!state.user) {
    appRoot.innerHTML = `
      <div class="container wishlist-header">
        <div class="wishlist-empty">
          <h2 style="margin: 0 0 8px; color: var(--text);">${escapeHtml(t('wishlistTitle'))}</h2>
          <p style="margin: 0 0 20px;">${escapeHtml(t('wishlistSignInPrompt'))}</p>
          <a class="btn btn-primary" href="/auth/steam">${escapeHtml(t('loginSteam'))}</a>
        </div>
      </div>`;
    return;
  }

  if (!fresh) {
    appRoot.innerHTML = `
      <div class="container wishlist-header">
        <div class="section-bar">
          <h1 class="section-title">${escapeHtml(t('wishlistShort'))}</h1>
        </div>
        <div class="games-grid">
          ${Array.from({ length: 8 })
            .map(() => `<div class="skeleton" style="aspect-ratio: 16/9;"></div>`)
            .join('')}
        </div>
      </div>`;
  }

  let data;
  try {
    const res = await fetch(`/api/wishlist?${apiParams(fresh ? { fresh: '1' } : {})}`);
    if (res.status === 401) {
      state.user = null;
      renderNavAuth();
      return renderWishlistPage(false);
    }
    if (!res.ok) throw new Error(t('loadError'));
    data = await res.json();
  } catch (err) {
    appRoot.innerHTML = `
      <div class="container wishlist-header">
        <div class="error-box">
          <h2>${escapeHtml(t('loadError'))}</h2>
          <p style="color: var(--text-muted);">${escapeHtml(err.message)}</p>
          <button class="btn btn-primary" id="retryWishlistBtn" type="button">${escapeHtml(t('retry'))}</button>
        </div>
      </div>`;
    document.getElementById('retryWishlistBtn')?.addEventListener('click', () => renderWishlistPage(true));
    return;
  }

  const items = data.items || [];
  if (state.user) {
    state.user.wishlistCount = items.length;
    const countEl = document.getElementById('navWishlistCount');
    if (countEl) countEl.textContent = String(items.length);
    const mobileCountEl = document.getElementById('mobileWishlistCount');
    if (mobileCountEl) mobileCountEl.textContent = String(items.length);
  }

  function sortItems(list, mode) {
    const copy = [...list];
    if (mode === 'discount') {
      return copy.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));
    }
    if (mode === 'price') {
      return copy.sort((a, b) => {
        const ap = a.finalPrice == null ? Infinity : a.finalPrice;
        const bp = b.finalPrice == null ? Infinity : b.finalPrice;
        return ap - bp;
      });
    }
    return copy.sort((a, b) => (b.dateAdded || 0) - (a.dateAdded || 0));
  }

  function paint() {
    const sorted = sortItems(items, state.wishlistSort);
    appRoot.innerHTML = `
      <div class="container wishlist-header">
        <div class="section-bar">
          <h1 class="section-title">${escapeHtml(t('wishlistShort'))} (${items.length})</h1>
          <div class="price-controls">
            <select id="wishlistSortSelect" class="select-control">
              <option value="date" ${state.wishlistSort === 'date' ? 'selected' : ''}>${escapeHtml(t('wishlistSortDate'))}</option>
              <option value="discount" ${state.wishlistSort === 'discount' ? 'selected' : ''}>${escapeHtml(t('wishlistSortDiscount'))}</option>
              <option value="price" ${state.wishlistSort === 'price' ? 'selected' : ''}>${escapeHtml(t('wishlistSortPrice'))}</option>
            </select>
            <button class="btn btn-ghost" id="refreshWishlistBtn" type="button">${escapeHtml(t('refresh'))}</button>
          </div>
        </div>
        ${
          sorted.length
            ? `<div class="games-grid">${sorted.map(renderGameCardHtml).join('')}</div>`
            : `<div class="wishlist-empty">
                <p style="margin: 0 0 8px; color: var(--text); font-weight: 600;">${escapeHtml(t('wishlistEmptyTitle'))}</p>
                <p style="margin: 0; font-size: 0.88rem;">${escapeHtml(t('wishlistEmptyDesc'))}</p>
              </div>`
        }
      </div>
    `;

    document.getElementById('wishlistSortSelect')?.addEventListener('change', (e) => {
      state.wishlistSort = e.target.value;
      paint();
    });

    document.getElementById('refreshWishlistBtn')?.addEventListener('click', () => {
      renderWishlistPage(true);
    });
  }

  paint();
}

applyStaticTranslations();
renderLocalePicker();
loadRegionsList();
loadCurrentUser().then(() => renderRoute());
