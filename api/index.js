import crypto from 'node:crypto';

const DEFAULT_CC = 'md';
const COOKIE_NAME = 'pricesentry_sid';

const ALL_REGIONS = [
  { cc: 'md', code: 'MD', nameRu: 'Молдова', nameEn: 'Moldova', currency: 'USD' },
  { cc: 'ua', code: 'UA', nameRu: 'Украина', nameEn: 'Ukraine', currency: 'UAH' },
  { cc: 'ru', code: 'RU', nameRu: 'Россия', nameEn: 'Russia', currency: 'RUB' },
  { cc: 'kz', code: 'KZ', nameRu: 'Казахстан', nameEn: 'Kazakhstan', currency: 'KZT' },
  { cc: 'us', code: 'US', nameRu: 'США', nameEn: 'United States', currency: 'USD' },
  { cc: 'de', code: 'EU', nameRu: 'Евросоюз', nameEn: 'European Union', currency: 'EUR' },
  { cc: 'gb', code: 'GB', nameRu: 'Великобритания', nameEn: 'United Kingdom', currency: 'GBP' },
  { cc: 'pl', code: 'PL', nameRu: 'Польша', nameEn: 'Poland', currency: 'PLN' },
  { cc: 'tr', code: 'TR', nameRu: 'Турция (MENA)', nameEn: 'Turkey (MENA)', currency: 'USD' },
  { cc: 'ar', code: 'AR', nameRu: 'Аргентина (LATAM)', nameEn: 'Argentina (LATAM)', currency: 'USD' },
  { cc: 'br', code: 'BR', nameRu: 'Бразилия', nameEn: 'Brazil', currency: 'BRL' },
  { cc: 'cn', code: 'CN', nameRu: 'Китай', nameEn: 'China', currency: 'CNY' },
  { cc: 'jp', code: 'JP', nameRu: 'Япония', nameEn: 'Japan', currency: 'JPY' },
  { cc: 'in', code: 'IN', nameRu: 'Индия', nameEn: 'India', currency: 'INR' },
  { cc: 'ca', code: 'CA', nameRu: 'Канада', nameEn: 'Canada', currency: 'CAD' },
  { cc: 'au', code: 'AU', nameRu: 'Австралия', nameEn: 'Australia', currency: 'AUD' },
  { cc: 'nz', code: 'NZ', nameRu: 'Новая Зеландия', nameEn: 'New Zealand', currency: 'NZD' },
  { cc: 'ch', code: 'CH', nameRu: 'Швейцария', nameEn: 'Switzerland', currency: 'CHF' },
  { cc: 'no', code: 'NO', nameRu: 'Норвегия', nameEn: 'Norway', currency: 'NOK' },
  { cc: 'kr', code: 'KR', nameRu: 'Южная Корея', nameEn: 'South Korea', currency: 'KRW' },
  { cc: 'tw', code: 'TW', nameRu: 'Тайвань', nameEn: 'Taiwan', currency: 'TWD' },
  { cc: 'hk', code: 'HK', nameRu: 'Гонконг', nameEn: 'Hong Kong', currency: 'HKD' },
  { cc: 'sg', code: 'SG', nameRu: 'Сингапур', nameEn: 'Singapore', currency: 'SGD' },
  { cc: 'my', code: 'MY', nameRu: 'Малайзия', nameEn: 'Malaysia', currency: 'MYR' },
  { cc: 'th', code: 'TH', nameRu: 'Таиланд', nameEn: 'Thailand', currency: 'THB' },
  { cc: 'vn', code: 'VN', nameRu: 'Вьетнам', nameEn: 'Vietnam', currency: 'VND' },
  { cc: 'id', code: 'ID', nameRu: 'Индонезия', nameEn: 'Indonesia', currency: 'IDR' },
  { cc: 'ph', code: 'PH', nameRu: 'Филиппины', nameEn: 'Philippines', currency: 'PHP' },
  { cc: 'mx', code: 'MX', nameRu: 'Мексика', nameEn: 'Mexico', currency: 'MXN' },
  { cc: 'cl', code: 'CL', nameRu: 'Чили', nameEn: 'Chile', currency: 'CLP' },
  { cc: 'co', code: 'CO', nameRu: 'Колумбия', nameEn: 'Colombia', currency: 'COP' },
  { cc: 'pe', code: 'PE', nameRu: 'Перу', nameEn: 'Peru', currency: 'PEN' },
  { cc: 'uy', code: 'UY', nameRu: 'Уругвай', nameEn: 'Uruguay', currency: 'UYU' },
  { cc: 'za', code: 'ZA', nameRu: 'ЮАР', nameEn: 'South Africa', currency: 'ZAR' },
  { cc: 'sa', code: 'SA', nameRu: 'Саудовская Аравия', nameEn: 'Saudi Arabia', currency: 'SAR' },
  { cc: 'ae', code: 'AE', nameRu: 'ОАЭ', nameEn: 'UAE', currency: 'AED' },
  { cc: 'il', code: 'IL', nameRu: 'Израиль', nameEn: 'Israel', currency: 'ILS' },
  { cc: 'kw', code: 'KW', nameRu: 'Кувейт', nameEn: 'Kuwait', currency: 'KWD' },
  { cc: 'qa', code: 'QA', nameRu: 'Катар', nameEn: 'Qatar', currency: 'QAR' },
];

const REGION_MAP = new Map(ALL_REGIONS.map((r) => [r.cc, r]));
const TABLE_REGIONS = ALL_REGIONS.slice(0, 14);

function normalizeCc(cc) {
  const clean = String(cc || '').trim().toLowerCase();
  if (REGION_MAP.has(clean)) return clean;
  if (/^[a-z]{2}$/.test(clean)) return clean;
  return DEFAULT_CC;
}

function normalizeLang(lang) {
  return String(lang || '').toLowerCase() === 'en' ? 'en' : 'ru';
}

function steamLangName(lang) {
  return lang === 'en' ? 'english' : 'russian';
}

function regionCurrency(cc) {
  return REGION_MAP.get(cc)?.currency || 'USD';
}
const FALLBACK_SECRET = crypto
  .createHash('sha256')
  .update(`pricesentry-${process.env.VERCEL_PROJECT_ID || process.env.VERCEL_PROJECT_PRODUCTION_URL || 'local-dev'}`)
  .digest('hex');

function getCookieSecret() {
  if (process.env.COOKIE_SECRET && process.env.COOKIE_SECRET.length >= 16) {
    return process.env.COOKIE_SECRET;
  }
  return FALLBACK_SECRET;
}

// In-memory TTL cache (no database needed)
const cache = new Map();

function getCached(key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.value;
}

function setCached(key, value, ttlMs) {
  cache.set(key, { value, expiresAt: Date.now() + ttlMs });
  if (cache.size > 1000) {
    const firstKey = cache.keys().next().value;
    cache.delete(firstKey);
  }
}

const FALLBACK_RATES_USD = {
  USD: 1,
  MDL: 18.2,
  EUR: 0.92,
  GBP: 0.79,
  RUB: 92,
  KZT: 495,
  UAH: 41.5,
  PLN: 4.0,
  BRL: 5.8,
  CNY: 7.25,
  JPY: 154,
  INR: 84.5,
  CAD: 1.4,
  AUD: 1.54,
  NZD: 1.68,
  CHF: 0.88,
  NOK: 11.0,
  KRW: 1400,
  TWD: 32.5,
  HKD: 7.78,
  SGD: 1.34,
  MYR: 4.45,
  THB: 34.5,
  VND: 25400,
  IDR: 15900,
  PHP: 58.5,
  MXN: 20.2,
  CLP: 970,
  COP: 4350,
  PEN: 3.75,
  UYU: 43,
  ZAR: 18.1,
  SAR: 3.75,
  AED: 3.67,
  ILS: 3.65,
  KWD: 0.31,
  QAR: 3.64,
};

const HARDWARE_REGEX = /\b(steam deck|steam machine|steam controller|steam frame|valve index|docking station)\b/i;

async function fetchJson(url, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        'Accept-Language': 'ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7',
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} for ${url}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function getExchangeRates() {
  const cacheKey = 'exchange_rates_usd';
  const cached = getCached(cacheKey);
  if (cached) return cached;

  try {
    const data = await fetchJson('https://open.er-api.com/v6/latest/USD', 7000);
    if (data?.result === 'success' && data.rates) {
      const result = {
        rates: data.rates,
        updatedAt: data.time_last_update_utc || new Date().toISOString(),
        live: true,
      };
      setCached(cacheKey, result, 6 * 60 * 60 * 1000);
      return result;
    }
  } catch (err) {
    console.warn('Exchange rate fetch failed, using fallback:', err.message);
  }

  return {
    rates: FALLBACK_RATES_USD,
    updatedAt: null,
    live: false,
  };
}

async function fetchSteamLogoInfo(appid) {
  const cacheKey = `logo_info_${appid}`;
  const cached = getCached(cacheKey);
  if (cached !== null) return cached;

  try {
    const data = await fetchJson(`https://api.steamcmd.net/v1/info/${appid}`, 5000);
    const logoObj = data?.data?.[String(appid)]?.common?.library_assets_full?.library_logo;
    const pick = (obj) => {
      if (!obj || typeof obj !== 'object') return null;
      return obj.russian || obj.english || Object.values(obj)[0] || null;
    };
    const relPath = pick(logoObj?.image2x) || pick(logoObj?.image);
    const pos = logoObj?.logo_position;
    const logoPosition = pos?.pinned_position
      ? {
          pinned: String(pos.pinned_position),
          widthPct: Math.min(46, Math.max(22, Number(pos.width_pct) || 40)),
          heightPct: Math.min(52, Math.max(28, Number(pos.height_pct) || 45)),
        }
      : null;

    const info = {
      url: relPath ? `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appid}/${relPath}` : null,
      position: logoPosition,
    };
    setCached(cacheKey, info, info.url ? 24 * 60 * 60 * 1000 : 30 * 60 * 1000);
    return info;
  } catch {
    const empty = { url: null, position: null };
    setCached(cacheKey, empty, 15 * 60 * 1000);
    return empty;
  }
}

function buildSteamAssets(appid, browseAssets = null, logoInfo = null) {
  const base = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appid}`;
  const resolveAsset = (filename) => {
    if (!filename) return null;
    if (browseAssets?.asset_url_format) {
      return `https://shared.fastly.steamstatic.com/store_item_assets/${browseAssets.asset_url_format.replace('${FILENAME}', filename)}`;
    }
    return `${base}/${filename}`;
  };

  const resolvedLogoUrl = typeof logoInfo === 'string' ? logoInfo : logoInfo?.url || null;
  const logoPosition = typeof logoInfo === 'object' ? logoInfo?.position || null : null;

  return {
    header: resolveAsset(browseAssets?.header) || `${base}/header.jpg`,
    poster: resolveAsset(browseAssets?.library_capsule_2x || browseAssets?.library_capsule) || `${base}/library_600x900_2x.jpg`,
    posterFallback: resolveAsset(browseAssets?.library_capsule) || `${base}/library_600x900.jpg`,
    hero: resolveAsset(browseAssets?.library_hero_2x || browseAssets?.library_hero) || `${base}/library_hero.jpg`,
    logo: resolvedLogoUrl || resolveAsset(browseAssets?.library_logo_2x || browseAssets?.library_logo) || `${base}/logo.png`,
    logoPosition,
    capsule: resolveAsset(browseAssets?.main_capsule || browseAssets?.header || browseAssets?.small_capsule_2x || browseAssets?.small_capsule) || `${base}/capsule_616x353.jpg`,
  };
}

async function fetchBrowseItems(appids = [], extraDataRequest = {}, cc = DEFAULT_CC, lang = 'ru') {
  if (!appids.length) return new Map();
  const payload = JSON.stringify({
    ids: appids.map((id) => ({ appid: Number(id) })),
    context: { language: steamLangName(lang), country_code: normalizeCc(cc).toUpperCase() },
    data_request: { include_assets: true, ...extraDataRequest },
  });
  const url = `https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=${encodeURIComponent(payload)}`;
  const map = new Map();
  try {
    const data = await fetchJson(url, 10000);
    for (const item of data?.response?.store_items || []) {
      if (item?.appid) map.set(Number(item.appid), item);
    }
  } catch (err) {
    console.warn('IStoreBrowseService fetch failed:', err.message);
  }
  return map;
}

function normalizeFeaturedList(items = []) {
  const seen = new Set();
  const out = [];
  for (const item of items) {
    const appid = item.id;
    if (!appid || seen.has(appid)) continue;
    if (typeof item.type === 'number' && item.type !== 0) continue;
    if (!item.name || HARDWARE_REGEX.test(item.name)) continue;
    seen.add(appid);
    out.push({
      appid,
      name: item.name,
      discounted: Boolean(item.discounted),
      discountPercent: item.discount_percent || 0,
      originalPrice: item.original_price ?? null,
      finalPrice: item.final_price ?? null,
      currency: item.currency || 'USD',
      windows: Boolean(item.windows_available),
      mac: Boolean(item.mac_available),
      linux: Boolean(item.linux_available),
      headerImage: item.header_image || item.large_capsule_image || buildSteamAssets(appid).header,
      assets: buildSteamAssets(appid),
    });
  }
  return out;
}

async function urlExists(url, timeoutMs = 4000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { method: 'HEAD', signal: controller.signal });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

async function handleHome(cc = DEFAULT_CC, lang = 'ru') {
  const safeCc = normalizeCc(cc);
  const safeLang = normalizeLang(lang);
  const cacheKey = `home_${safeCc}_${safeLang}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const categories = await fetchJson(
    `https://store.steampowered.com/api/featuredcategories?cc=${safeCc}&l=${steamLangName(safeLang)}`
  );

  const topSellers = normalizeFeaturedList(categories?.top_sellers?.items);
  const specials = normalizeFeaturedList(categories?.specials?.items);
  const newReleases = normalizeFeaturedList(categories?.new_releases?.items);
  const comingSoon = normalizeFeaturedList(categories?.coming_soon?.items);

  const seenPopular = new Set();
  const popular = [];
  for (const game of [...topSellers, ...specials]) {
    if (seenPopular.has(game.appid)) continue;
    seenPopular.add(game.appid);
    popular.push(game);
  }

  const candidates = popular.slice(0, 12);
  const [browseMap, logoInfos] = await Promise.all([
    fetchBrowseItems(candidates.map((g) => g.appid), {}, safeCc, safeLang),
    Promise.all(candidates.map((g) => fetchSteamLogoInfo(g.appid))),
  ]);
  candidates.forEach((g, idx) => {
    const bi = browseMap.get(g.appid);
    g.assets = buildSteamAssets(g.appid, bi?.assets || null, logoInfos[idx]);
    g.headerImage = g.assets.header;
  });

  const assetChecks = await Promise.all(
    candidates.map(async (g) => {
      const [hasHero, hasLogo] = await Promise.all([
        urlExists(g.assets.hero),
        urlExists(g.assets.logo),
      ]);
      return hasHero && hasLogo ? g : null;
    })
  );
  const spotlight = assetChecks.filter(Boolean).slice(0, 6);

  const result = {
    cc: safeCc,
    lang: safeLang,
    spotlight: spotlight.length ? spotlight : popular.slice(0, 5),
    popular,
    topSellers,
    specials,
    newReleases,
    comingSoon,
    updatedAt: new Date().toISOString(),
  };

  setCached(cacheKey, result, 10 * 60 * 1000);
  return result;
}

const CATALOG_TABS = {
  popular: 'filter=topsellers&category1=998',
  specials: 'specials=1&filter=topsellers&category1=998',
  newReleases: 'filter=popularnew&category1=998',
  comingSoon: 'filter=popularcomingsoon&category1=998',
};

function decodeHtmlEntities(str = '') {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&reg;/g, '®')
    .replace(/&trade;/g, '™');
}

function parsePriceToCents(text) {
  if (!text) return null;
  const cleaned = text.replace(/[^0-9.,]/g, '').replace(',', '.');
  const num = parseFloat(cleaned);
  return Number.isFinite(num) ? Math.round(num * 100) : null;
}

function parseSteamSearchHtml(html = '') {
  const items = [];
  const seen = new Set();
  const rowRegex = /<a\s+href="https:\/\/store\.steampowered\.com\/app\/(\d+)\/[\s\S]*?<\/a>/g;
  let match;

  while ((match = rowRegex.exec(html)) !== null) {
    const block = match[0];
    const appid = Number(match[1]);
    if (!appid || seen.has(appid)) continue;

    const titleMatch = block.match(/<span class="title">([\s\S]*?)<\/span>/);
    const name = titleMatch ? decodeHtmlEntities(titleMatch[1].trim()) : '';
    if (!name || HARDWARE_REGEX.test(name)) continue;

    seen.add(appid);

    const priceFinalAttr = block.match(/data-price-final="(\d+)"/);
    const discountAttr = block.match(/data-discount="(\d+)"/);
    const origPriceText = block.match(/<div class="discount_original_price">([\s\S]*?)<\/div>/);
    const finalPriceText = block.match(/<div class="discount_final_price[^"]*">([\s\S]*?)<\/div>/);
    const capsuleImgMatch = block.match(/<div class="search_capsule"><img[^>]+src="([^"]+)"/);

    let finalPrice = null;
    const discountPercent = discountAttr ? Number(discountAttr[1]) : 0;
    let originalPrice = origPriceText ? parsePriceToCents(origPriceText[1]) : null;

    if (finalPriceText) {
      const txt = finalPriceText[1].trim();
      if (/бесплат|free/i.test(txt)) {
        finalPrice = 0;
      } else if (priceFinalAttr && Number(priceFinalAttr[1]) > 0) {
        finalPrice = Number(priceFinalAttr[1]);
      } else {
        finalPrice = parsePriceToCents(txt);
      }
    } else if (priceFinalAttr && Number(priceFinalAttr[1]) > 0) {
      finalPrice = Number(priceFinalAttr[1]);
    }

    if (originalPrice === null && finalPrice != null && discountPercent > 0 && discountPercent < 100) {
      originalPrice = Math.round(finalPrice / (1 - discountPercent / 100));
    }

    const assets = buildSteamAssets(appid);
    const fallbackCapsule = capsuleImgMatch ? capsuleImgMatch[1] : assets.header;
    items.push({
      appid,
      name,
      discounted: discountPercent > 0,
      discountPercent,
      originalPrice,
      finalPrice,
      currency: 'USD',
      headerImage: fallbackCapsule,
      assets,
    });
  }

  return items;
}

function formatShortReleaseDate(bi, fallbackText = '') {
  const rel = bi?.release;
  const display = rel?.coming_soon_display || '';

  if (display === 'text_tba' || display === 'text_comingsoon') {
    return '';
  }

  if (rel?.custom_release_date_message) {
    const msg = rel.custom_release_date_message.trim();
    if (/ещё не объяв|еще не объяв|будет объяв|скоро|coming soon|to be announced|tba/i.test(msg)) {
      return '';
    }
    return msg;
  }

  if (rel?.steam_release_date) {
    const d = new Date(rel.steam_release_date * 1000);
    // Steam stores year-only or quarter placeholders as Dec 31 or end-of-quarter
    if (display === 'date_year' || (d.getUTCMonth() === 11 && d.getUTCDate() === 31)) {
      return String(d.getUTCFullYear());
    }
    if (display === 'date_quarter') {
      const q = Math.floor(d.getUTCMonth() / 3) + 1;
      return `Q${q} ${d.getUTCFullYear()}`;
    }
    if (display === 'date_month') {
      return new Intl.DateTimeFormat('ru-RU', { month: 'short', year: 'numeric' })
        .format(d)
        .replace(/\s*г\.?$/i, '');
    }
    return new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
      .format(d)
      .replace(/\s*г\.?$/i, '');
  }

  const fb = (fallbackText || '').replace(/\s*г\.?$/i, '').trim();
  if (/ещё не объяв|еще не объяв|будет объяв|скоро|coming soon|to be announced|tba/i.test(fb)) {
    return '';
  }
  return fb;
}

async function handleTopOnlineCatalog(start = 0, count = 50, cc = DEFAULT_CC, lang = 'ru') {
  const safeCc = normalizeCc(cc);
  const safeLang = normalizeLang(lang);
  const safeStart = Math.max(0, Math.floor(Number(start) || 0));
  const safeCount = Math.min(50, Math.max(1, Math.floor(Number(count) || 50)));
  const cacheKey = `catalog_${safeCc}_${safeLang}_topOnline_${safeStart}_${safeCount}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const data = await fetchJson(
    'https://api.steampowered.com/ISteamChartsService/GetGamesByConcurrentPlayers/v1/',
    9000
  );
  const allRanks = data?.response?.ranks || [];
  const slice = allRanks.slice(safeStart, safeStart + safeCount);
  const browseMap = await fetchBrowseItems(
    slice.map((r) => r.appid),
    { include_release: true },
    safeCc,
    safeLang
  );
  const cur = regionCurrency(safeCc);

  const items = slice.map((r) => {
    const appid = Number(r.appid);
    const bi = browseMap.get(appid);
    const assets = buildSteamAssets(appid, bi?.assets || null);
    let finalPrice = null;
    let originalPrice = null;
    let discountPercent = 0;

    if (bi?.is_free) {
      finalPrice = 0;
    } else if (bi?.best_purchase_option?.final_price_in_cents != null) {
      finalPrice = Number(bi.best_purchase_option.final_price_in_cents);
      discountPercent = Number(bi.best_purchase_option.discount_pct || 0);
      originalPrice =
        bi.best_purchase_option.original_price_in_cents != null
          ? Number(bi.best_purchase_option.original_price_in_cents)
          : null;
    }

    const isComingSoon = Boolean(bi?.release?.is_coming_soon);
    return {
      appid,
      name: bi?.name || `App ${appid}`,
      rank: Number(r.rank),
      concurrentPlayers: Number(r.concurrent_in_game || 0),
      peakPlayers: Number(r.peak_in_game || 0),
      isDlc: bi?.type === 4,
      isComingSoon,
      releaseDateText: isComingSoon ? formatShortReleaseDate(bi) : '',
      discounted: discountPercent > 0,
      discountPercent,
      originalPrice,
      finalPrice,
      currency: cur,
      headerImage: assets.header,
      assets,
    };
  });

  const nextStart = safeStart + safeCount;
  const result = {
    tab: 'topOnline',
    start: safeStart,
    count: safeCount,
    nextStart,
    totalCount: allRanks.length,
    hasMore: items.length > 0 && nextStart < allRanks.length,
    items,
  };

  setCached(cacheKey, result, 5 * 60 * 1000);
  return result;
}

async function handleCatalog(tab = 'popular', start = 0, count = 50, cc = DEFAULT_CC, lang = 'ru') {
  const safeCc = normalizeCc(cc);
  const safeLang = normalizeLang(lang);
  if (tab === 'topOnline') {
    return handleTopOnlineCatalog(start, count, safeCc, safeLang);
  }
  const safeTab = CATALOG_TABS[tab] ? tab : 'popular';
  const safeStart = Math.max(0, Number.isFinite(Number(start)) ? Math.floor(Number(start)) : 0);
  const safeCount = Math.min(50, Math.max(1, Number.isFinite(Number(count)) ? Math.floor(Number(count)) : 50));

  const cacheKey = `catalog_${safeCc}_${safeLang}_${safeTab}_${safeStart}_${safeCount}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const url = `https://store.steampowered.com/search/results/?query&start=${safeStart}&count=${safeCount}&${CATALOG_TABS[safeTab]}&cc=${safeCc}&l=${steamLangName(safeLang)}&infinite=1`;
  const data = await fetchJson(url);

  const items = parseSteamSearchHtml(data?.results_html || '');
  const cur = regionCurrency(safeCc);
  const browseMap = await fetchBrowseItems(items.map((i) => i.appid), { include_release: true }, safeCc, safeLang);
  for (const item of items) {
    item.currency = cur;
    const bi = browseMap.get(item.appid);
    if (!bi) continue;
    item.isDlc = bi.type === 4;
    item.isComingSoon = Boolean(bi.release?.is_coming_soon || safeTab === 'comingSoon');
    item.releaseDateText = item.isComingSoon ? formatShortReleaseDate(bi, item.releaseDateText) : '';
    if (bi.assets) {
      item.assets = buildSteamAssets(item.appid, bi.assets);
      item.headerImage = item.assets.header;
    }
    if (bi.is_free) {
      item.finalPrice = 0;
      item.discounted = false;
      item.discountPercent = 0;
    } else if (bi.best_purchase_option?.final_price_in_cents != null) {
      item.finalPrice = Number(bi.best_purchase_option.final_price_in_cents);
      item.discountPercent = Number(bi.best_purchase_option.discount_pct || 0);
      item.discounted = item.discountPercent > 0;
      item.originalPrice = bi.best_purchase_option.original_price_in_cents != null
        ? Number(bi.best_purchase_option.original_price_in_cents)
        : null;
    } else if (safeTab === 'comingSoon') {
      item.finalPrice = null;
      item.discounted = false;
      item.discountPercent = 0;
    }
  }

  const totalCount = Number(data?.total_count || 0);
  const nextStart = safeStart + safeCount;
  const hasMore = items.length > 0 && nextStart < totalCount;

  const result = {
    tab: safeTab,
    start: safeStart,
    count: safeCount,
    nextStart,
    totalCount,
    hasMore,
    items,
  };

  setCached(cacheKey, result, 10 * 60 * 1000);
  return result;
}

async function handleSearch(query, cc = DEFAULT_CC, lang = 'ru') {
  const trimmed = (query || '').trim();
  if (!trimmed) return { items: [] };
  const safeCc = normalizeCc(cc);
  const safeLang = normalizeLang(lang);
  const cacheKey = `search_${safeCc}_${safeLang}_${trimmed.toLowerCase()}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const url = `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(trimmed)}&l=${steamLangName(safeLang)}&cc=${safeCc}`;
  const data = await fetchJson(url);

  const items = (data?.items || []).map((item) => ({
    appid: item.id,
    name: item.name,
    tinyImage: item.tiny_image,
    price: item.price
      ? {
          currency: item.price.currency,
          initial: item.price.initial,
          final: item.price.final,
        }
      : null,
    metascore: item.metascore || null,
    assets: buildSteamAssets(item.id),
  }));

  const result = { total: data?.total || items.length, items };
  setCached(cacheKey, result, 5 * 60 * 1000);
  return result;
}

async function fetchJsonWithRetry(url, timeoutMs = 10000, retries = 1) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fetchJson(url, timeoutMs);
    } catch (err) {
      lastErr = err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 450));
      }
    }
  }
  throw lastErr;
}

function mapBrowseScreenshots(bi) {
  const list = [
    ...(bi?.screenshots?.all_ages_screenshots || []),
    ...(bi?.screenshots?.mature_content_screenshots || []),
  ];
  return list.map((s, idx) => {
    const full = `https://shared.fastly.steamstatic.com/store_item_assets/${s.filename}`;
    return { id: idx, thumb: full, full };
  });
}

function mapBrowseTrailers(bi) {
  const list = [
    ...(bi?.trailers?.highlights || []),
    ...(bi?.trailers?.other_trailers || []),
  ];
  return list.map((t) => {
    const fmt = t.trailer_url_format || 'steam/apps/${FILENAME}';
    const resolveVideo = (p) =>
      p ? `https://video.fastly.steamstatic.com/store_trailers/${p}` : null;
    const resolveThumb = (p) =>
      p ? `https://shared.fastly.steamstatic.com/store_item_assets/${fmt.replace('${FILENAME}', p)}` : '';
    const hlsEntry = (t.adaptive_trailers || []).find((a) => a.encoding === 'hls_h264');
    const mp4Entry = (t.microtrailer || []).find((m) => m.type === 'video/mp4');
    return {
      id: t.trailer_id || t.trailer_base_id,
      name: t.trailer_name || 'Трейлер',
      thumbnail: resolveThumb(t.screenshot_medium || t.screenshot_full || t.screenshot_small),
      mp4: resolveVideo(mp4Entry?.filename),
      webm: null,
      hls: resolveVideo(hlsEntry?.cdn_path),
      dash: null,
      highlight: true,
    };
  });
}

function extractDiscountEndDate(browseItem) {
  const discounts = browseItem?.best_purchase_option?.active_discounts || [];
  const endTs = discounts.find((d) => d?.discount_end_date)?.discount_end_date;
  return endTs ? Number(endTs) : null;
}

function extractEditions(browseItem, cc = DEFAULT_CC) {
  const opts = browseItem?.purchase_options || [];
  const cur = regionCurrency(cc);
  const seen = new Set();
  const out = [];
  for (const po of opts) {
    if (!po || po.final_price_in_cents == null) continue;
    const key = `${po.purchase_option_name}_${po.final_price_in_cents}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      name: po.purchase_option_name || 'Edition',
      isBundle: Boolean(po.bundleid),
      bundleId: po.bundleid || null,
      finalPrice: Number(po.final_price_in_cents),
      originalPrice: po.original_price_in_cents != null ? Number(po.original_price_in_cents) : null,
      discountPercent: Number(po.discount_pct || 0),
      currency: cur,
    });
  }
  return out;
}

async function fetchDlcCards(dlcIds = [], cc = DEFAULT_CC, lang = 'ru') {
  const uniqueIds = [...new Set(dlcIds.map(Number).filter(Boolean))].slice(0, 24);
  if (!uniqueIds.length) return [];
  const safeCc = normalizeCc(cc);
  const cur = regionCurrency(safeCc);
  const map = await fetchBrowseItems(uniqueIds, { include_release: true }, safeCc, lang);
  const list = [];
  for (const id of uniqueIds) {
    const bi = map.get(id);
    if (!bi || !bi.visible) continue;
    const assets = buildSteamAssets(id, bi.assets || null);
    let finalPrice = null;
    let originalPrice = null;
    let discountPercent = 0;
    if (bi.is_free) {
      finalPrice = 0;
    } else if (bi.best_purchase_option?.final_price_in_cents != null) {
      finalPrice = Number(bi.best_purchase_option.final_price_in_cents);
      discountPercent = Number(bi.best_purchase_option.discount_pct || 0);
      originalPrice =
        bi.best_purchase_option.original_price_in_cents != null
          ? Number(bi.best_purchase_option.original_price_in_cents)
          : null;
    }
    const isComingSoon = Boolean(bi.release?.is_coming_soon);
    list.push({
      appid: id,
      name: bi.name || `DLC ${id}`,
      isDlc: true,
      isComingSoon,
      releaseDateText: isComingSoon ? formatShortReleaseDate(bi) : '',
      discounted: discountPercent > 0,
      discountPercent,
      originalPrice,
      finalPrice,
      currency: cur,
      headerImage: assets.header,
      assets,
    });
  }
  return list;
}

async function handleGameDetails(appid, cc = DEFAULT_CC, lang = 'ru') {
  const safeCc = normalizeCc(cc);
  const safeLang = normalizeLang(lang);
  const steamLang = steamLangName(safeLang);
  const cacheKey = `game_${appid}_${safeCc}_${safeLang}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const [detailsRes, playersRes, reviewsRes, browseMap, logoRes] = await Promise.allSettled([
    fetchJsonWithRetry(`https://store.steampowered.com/api/appdetails?appids=${appid}&cc=${safeCc}&l=${steamLang}`, 8000, 1),
    fetchJson(`https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=${appid}`),
    fetchJson(`https://store.steampowered.com/appreviews/${appid}?json=1&language=all&purchase_type=all&num_per_page=0`),
    fetchBrowseItems([appid], {
      include_basic_info: true,
      include_release: true,
      include_screenshots: true,
      include_trailers: true,
      include_reviews: true,
      include_platforms: true,
      include_all_purchase_options: true,
    }, safeCc, safeLang),
    fetchSteamLogoInfo(appid),
  ]);

  const browseItem = browseMap.status === 'fulfilled' ? browseMap.value.get(Number(appid)) : null;
  const resolvedLogoInfo = logoRes.status === 'fulfilled' ? logoRes.value : null;
  const discountEndDate = extractDiscountEndDate(browseItem);
  const editions = extractEditions(browseItem, safeCc);

  if (detailsRes.status === 'fulfilled') {
    const entry = detailsRes.value?.[String(appid)];
    if (entry && entry.success && entry.data) {
      const dlcs = Array.isArray(entry.data.dlc) ? await fetchDlcCards(entry.data.dlc, safeCc, safeLang) : [];
      return buildGamePayload(
        appid,
        entry.data,
        playersRes,
        reviewsRes,
        cacheKey,
        browseItem?.assets,
        resolvedLogoInfo,
        { discountEndDate, editions, dlcs }
      );
    }
    try {
      const fallbackData = await fetchJsonWithRetry(`https://store.steampowered.com/api/appdetails?appids=${appid}&cc=us&l=${steamLang}`, 7000, 0);
      const fbEntry = fallbackData?.[String(appid)];
      if (fbEntry && fbEntry.success && fbEntry.data) {
        const dlcs = Array.isArray(fbEntry.data.dlc) ? await fetchDlcCards(fbEntry.data.dlc, safeCc, safeLang) : [];
        return buildGamePayload(
          appid,
          fbEntry.data,
          playersRes,
          reviewsRes,
          cacheKey,
          browseItem?.assets,
          resolvedLogoInfo,
          { discountEndDate, editions, dlcs }
        );
      }
    } catch {
      // fall through to reliable IStoreBrowseService payload
    }
  }

  // Reliable IStoreBrowseService fallback (never rate-limited on Vercel)
  if (browseItem) {
    const assets = buildSteamAssets(appid, browseItem.assets || null, resolvedLogoInfo);
    const playerCount =
      playersRes.status === 'fulfilled' && playersRes.value?.response?.result === 1
        ? playersRes.value.response.player_count
        : null;
    const priceOpt = browseItem.best_purchase_option;
    const rev = browseItem.reviews?.summary_filtered;
    const releaseTs = browseItem.release?.steam_release_date;
    const releaseDateStr = releaseTs
      ? new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' }).format(
          new Date(releaseTs * 1000)
        )
      : '';

    const payload = {
      appid: Number(appid),
      name: browseItem.name || `App ${appid}`,
      type: browseItem.type === 4 ? 'dlc' : 'game',
      isDlc: browseItem.type === 4,
      isFree: Boolean(browseItem.is_free),
      shortDescription: browseItem.basic_info?.short_description || '',
      detailedDescription: '',
      headerImage: assets.header,
      capsuleImage: assets.capsule,
      background: null,
      assets,
      developers: (browseItem.basic_info?.developers || []).map((x) => x.name),
      publishers: (browseItem.basic_info?.publishers || []).map((x) => x.name),
      releaseDate: {
        coming_soon: Boolean(browseItem.release?.is_coming_soon),
        date: releaseDateStr,
      },
      genres: [],
      categories: [],
      platforms: {
        windows: Boolean(browseItem.platforms?.windows ?? true),
        mac: Boolean(browseItem.platforms?.mac),
        linux: Boolean(browseItem.platforms?.steamos_linux),
      },
      metacritic: null,
      priceOverview:
        priceOpt?.final_price_in_cents != null
          ? {
              currency: 'USD',
              initial: Number(priceOpt.original_price_in_cents ?? priceOpt.final_price_in_cents),
              final: Number(priceOpt.final_price_in_cents),
              discount_percent: Number(priceOpt.discount_pct || 0),
            }
          : null,
      supportedLanguages: '',
      pcRequirements: null,
      screenshots: mapBrowseScreenshots(browseItem),
      movies: mapBrowseTrailers(browseItem),
      playerCount,
      reviews: rev?.review_count
        ? {
            scoreDesc: rev.review_score_label || '',
            totalPositive: Math.round((rev.review_count * (rev.percent_positive || 0)) / 100),
            totalNegative: rev.review_count - Math.round((rev.review_count * (rev.percent_positive || 0)) / 100),
            totalReviews: rev.review_count,
            positivePercent: rev.percent_positive || 0,
          }
        : null,
      steamUrl: `https://store.steampowered.com/app/${appid}/`,
      discountEndDate,
      editions,
      dlcs: [],
    };
    setCached(cacheKey, payload, 5 * 60 * 1000);
    return payload;
  }

  throw new Error('Не удалось загрузить данные игры из Steam');
}

function buildGamePayload(appid, d, playersRes, reviewsRes, cacheKey, browseAssets = null, resolvedLogoUrl = null, extra = {}) {
  const playerCount =
    playersRes.status === 'fulfilled' && playersRes.value?.response?.result === 1
      ? playersRes.value.response.player_count
      : null;

  const reviewSummary =
    reviewsRes.status === 'fulfilled' && reviewsRes.value?.query_summary
      ? {
          scoreDesc: reviewsRes.value.query_summary.review_score_desc,
          totalPositive: reviewsRes.value.query_summary.total_positive,
          totalNegative: reviewsRes.value.query_summary.total_negative,
          totalReviews: reviewsRes.value.query_summary.total_reviews,
          positivePercent:
            reviewsRes.value.query_summary.total_reviews > 0
              ? Math.round(
                  (reviewsRes.value.query_summary.total_positive /
                    reviewsRes.value.query_summary.total_reviews) *
                    100
                )
              : null,
        }
      : null;

  const movies = (d.movies || []).map((m) => ({
    id: m.id,
    name: m.name,
    thumbnail: m.thumbnail,
    mp4: m.mp4?.max || m.mp4?.['480'] || null,
    webm: m.webm?.max || m.webm?.['480'] || null,
    hls: m.hls_h264 || null,
    dash: m.dash_h264 || null,
    highlight: Boolean(m.highlight),
  }));

  const screenshots = (d.screenshots || []).map((s) => ({
    id: s.id,
    thumb: s.path_thumbnail,
    full: s.path_full,
  }));

  const payload = {
    appid: Number(appid),
    name: d.name,
    type: d.type,
    isDlc: d.type === 'dlc',
    isFree: Boolean(d.is_free),
    shortDescription: d.short_description || '',
    detailedDescription: d.detailed_description || d.about_the_game || '',
    headerImage: d.header_image,
    capsuleImage: d.capsule_image,
    background: d.background_raw || d.background || null,
    assets: buildSteamAssets(appid, browseAssets, resolvedLogoUrl),
    developers: d.developers || [],
    publishers: d.publishers || [],
    releaseDate: d.release_date || { coming_soon: false, date: '' },
    genres: (d.genres || []).map((g) => g.description),
    categories: (d.categories || []).map((c) => c.description),
    platforms: d.platforms || { windows: true, mac: false, linux: false },
    metacritic: d.metacritic || null,
    priceOverview: d.price_overview || null,
    supportedLanguages: d.supported_languages || '',
    pcRequirements: d.pc_requirements || null,
    screenshots,
    movies,
    playerCount,
    reviews: reviewSummary,
    steamUrl: `https://store.steampowered.com/app/${appid}/`,
    discountEndDate: extra.discountEndDate || null,
    editions: extra.editions || [],
    dlcs: extra.dlcs || [],
  };

  setCached(cacheKey, payload, 20 * 60 * 1000);
  return payload;
}

async function handlePlayersHistory(appid) {
  const cacheKey = `players_history_${appid}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const [chartRes, liveRes] = await Promise.allSettled([
    fetchJson(`https://steamcharts.com/app/${appid}/chart-data.json`, 9000),
    fetchJson(`https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=${appid}`, 6000),
  ]);

  let points = [];
  if (chartRes.status === 'fulfilled' && Array.isArray(chartRes.value)) {
    points = chartRes.value
      .filter((p) => Array.isArray(p) && p.length >= 2 && Number.isFinite(p[0]) && Number.isFinite(p[1]))
      .map((p) => [Number(p[0]), Number(p[1])]);
  }

  const liveCount =
    liveRes.status === 'fulfilled' && liveRes.value?.response?.result === 1
      ? Number(liveRes.value.response.player_count)
      : null;

  if (liveCount !== null) {
    const now = Date.now();
    const last = points[points.length - 1];
    if (!last || now - last[0] > 60 * 1000) {
      points.push([now, liveCount]);
    }
  }

  let peakAllTime = null;
  let peakAllTimeDate = null;
  for (const [ts, val] of points) {
    if (peakAllTime === null || val > peakAllTime) {
      peakAllTime = val;
      peakAllTimeDate = ts;
    }
  }

  const now = Date.now();
  const cutoff24h = now - 24 * 60 * 60 * 1000;
  let peak24h = null;
  for (const [ts, val] of points) {
    if (ts >= cutoff24h && (peak24h === null || val > peak24h)) {
      peak24h = val;
    }
  }

  const result = {
    appid: Number(appid),
    current: liveCount ?? (points.length ? points[points.length - 1][1] : null),
    peak24h,
    peakAllTime,
    peakAllTimeDate,
    points,
  };

  setCached(cacheKey, result, 15 * 60 * 1000);
  return result;
}

const CHEAPSHARK_HEADERS = {
  'User-Agent': 'PriceSentry/1.0 (https://github.com/Rusickk/PriceSentry)',
};

async function resolveCleanStoreUrl(startUrl, allowedHostRegex) {
  if (!startUrl) return null;
  let current = startUrl;
  for (let hop = 0; hop < 8; hop++) {
    let parsed;
    try {
      parsed = new URL(current);
    } catch {
      return null;
    }
    if (allowedHostRegex && allowedHostRegex.test(parsed.hostname)) {
      return `${parsed.origin}${parsed.pathname}`;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const res = await fetch(current, {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: CHEAPSHARK_HEADERS,
      });
      const loc = res.headers.get('location');
      res.body?.cancel?.();
      if (!loc || res.status < 300 || res.status >= 400) break;
      current = new URL(loc, current).toString();
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }
  try {
    const parsed = new URL(current);
    if (!allowedHostRegex || allowedHostRegex.test(parsed.hostname)) {
      return `${parsed.origin}${parsed.pathname}`;
    }
  } catch {
    // ignore
  }
  return null;
}

async function fetchNexardaStores(gameName = '') {
  const cleanName = (gameName || '').trim();
  if (!cleanName) return null;
  try {
    const searchRes = await fetch(
      `https://www.nexarda.com/api/v3/search?type=games&q=${encodeURIComponent(cleanName)}`,
      { headers: CHEAPSHARK_HEADERS }
    );
    if (!searchRes.ok) return null;
    const searchData = await searchRes.json();
    const items = searchData?.results?.items || [];
    const targetNorm = normalizeTitleForMatch(cleanName);
    // Strict exact normalized title match so base games never match Deluxe/Ultimate/DLC editions
    const match =
      items.find((it) => {
        const stripped = String(it.title || '').replace(/\s*\(\d{4}\)\s*$/, '');
        return normalizeTitleForMatch(stripped) === targetNorm;
      }) || null;

    if (!match?.game_info?.id) return null;
    const gameId = match.game_info.id;

    // Fetch USD, EUR, GBP in parallel for real regional Epic Games prices
    const [usdData, eurData, gbpData] = await Promise.all(
      ['USD', 'EUR', 'GBP'].map(async (cur) => {
        try {
          const r = await fetch(
            `https://www.nexarda.com/api/v3/prices?type=game&id=${encodeURIComponent(gameId)}&currency=${cur}`,
            { headers: CHEAPSHARK_HEADERS }
          );
          return r.ok ? await r.json() : null;
        } catch {
          return null;
        }
      })
    );

    const findStore = (data, regex) =>
      (data?.prices?.list || []).find((x) => regex.test(x?.store?.name || '')) || null;

    const epicUsd = findStore(usdData, /epic/i);
    const epicEur = findStore(eurData, /epic/i);
    const epicGbp = findStore(gbpData, /epic/i);
    const gogUsd = findStore(usdData, /\bgog\b/i);

    const [cleanEpicUrl, cleanGogUrl] = await Promise.all([
      epicUsd?.url ? resolveCleanStoreUrl(epicUsd.url, /epicgames\.com$/i) : Promise.resolve(null),
      gogUsd?.url ? resolveCleanStoreUrl(gogUsd.url, /gog\.com$/i) : Promise.resolve(null),
    ]);

    const buildDeal = (entry, cleanUrl) => {
      if (!entry || entry.price == null || !cleanUrl) return null;
      const price = Number(entry.price);
      if (!Number.isFinite(price) || price < 0) return null;
      const discount = Math.round(Number(entry.discount || 0));
      const retail =
        discount > 0 && discount < 100
          ? Number((price / (1 - discount / 100)).toFixed(2))
          : price;
      return {
        priceUsd: price,
        retailUsd: retail,
        discountPercent: discount,
        url: cleanUrl,
      };
    };

    const epicRegions = [];
    const pushRegion = (cc, code, nameRu, nameEn, cur, sym, entry) => {
      if (!entry || entry.price == null) return;
      const finalVal = Number(entry.price);
      if (!Number.isFinite(finalVal) || finalVal < 0) return;
      const disc = Math.round(Number(entry.discount || 0));
      const initVal = disc > 0 && disc < 100 ? Number((finalVal / (1 - disc / 100)).toFixed(2)) : finalVal;
      epicRegions.push({
        cc,
        code,
        nameRu,
        nameEn,
        currency: cur,
        status: 'ok',
        price: {
          currency: cur,
          initial: initVal,
          final: finalVal,
          discountPercent: disc,
          initialFormatted: disc > 0 ? `${sym}${initVal.toFixed(2)}` : '',
          finalFormatted: `${sym}${finalVal.toFixed(2)}`,
        },
      });
    };

    pushRegion('us', 'US', 'США', 'United States', 'USD', '$', epicUsd);
    pushRegion('de', 'EU', 'Евросоюз', 'European Union', 'EUR', '€', epicEur);
    pushRegion('gb', 'GB', 'Великобритания', 'United Kingdom', 'GBP', '£', epicGbp);

    const builtEpic = epicUsd ? buildDeal(epicUsd, cleanEpicUrl) : null;
    const builtGog = gogUsd ? buildDeal(gogUsd, cleanGogUrl) : null;

    return {
      epic: builtEpic ? { ...builtEpic, regions: epicRegions } : null,
      gog: builtGog,
    };
  } catch {
    return null;
  }
}

async function fetchOtherStoresPrices(appid, gameName = '', selectedCc = DEFAULT_CC, isDlc = false) {
  const safeCc = normalizeCc(selectedCc);
  const cacheKey = `other_stores_${appid}_${safeCc}_${isDlc ? 'dlc' : 'base'}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const result = { epic: null, gog: null, cheapestEver: null };

  const [egdata, gogDirect, nexarda, cheapshark] = await Promise.allSettled([
    fetchEgdataSummary(gameName, safeCc, isDlc),
    fetchGogSummary(gameName, safeCc, isDlc),
    fetchNexardaStores(gameName),
    (async () => {
      const out = { epic: null, gog: null, cheapestEver: null };
      const lookupRes = await fetch(
        `https://www.cheapshark.com/api/1.0/games?steamAppID=${encodeURIComponent(appid)}`,
        { headers: CHEAPSHARK_HEADERS }
      );
      if (lookupRes.ok) {
        const list = await lookupRes.json();
        const first = Array.isArray(list) ? list[0] : null;
        if (first?.gameID) {
          const detRes = await fetch(
            `https://www.cheapshark.com/api/1.0/games?id=${encodeURIComponent(first.gameID)}`,
            { headers: CHEAPSHARK_HEADERS }
          );
          if (detRes.ok) {
            const det = await detRes.json();
            if (det?.cheapestPriceEver?.price != null) {
              out.cheapestEver = {
                priceUsd: Number(det.cheapestPriceEver.price),
                date: Number(det.cheapestPriceEver.date || 0),
              };
            }
            for (const deal of det?.deals || []) {
              const payload = {
                priceUsd: Number(deal.price),
                retailUsd: Number(deal.retailPrice),
                discountPercent: Math.round(Number(deal.savings || 0)),
                url: `https://www.cheapshark.com/redirect?dealID=${deal.dealID}`,
              };
              if (String(deal.storeID) === '25' && !out.epic) {
                out.epic = payload;
              } else if (String(deal.storeID) === '7' && !out.gog) {
                out.gog = payload;
              }
            }
          }
        }
      }
      return out;
    })(),
  ]);

  const eg = egdata.status === 'fulfilled' ? egdata.value : null;
  const gogOfficial = gogDirect.status === 'fulfilled' ? gogDirect.value : null;
  const nx = nexarda.status === 'fulfilled' ? nexarda.value : null;
  const cs = cheapshark.status === 'fulfilled' ? cheapshark.value : null;

  // Prefer EGData (exact regional price for user's selected region + 14-region table)
  let epicDeal = eg || nx?.epic || null;
  if (!epicDeal && cs?.epic?.url) {
    const clean = await resolveCleanStoreUrl(cs.epic.url, /epicgames\.com$/i);
    if (clean) epicDeal = { ...cs.epic, url: clean };
  }

  // Prefer official GOG catalog (clean www.gog.com URL + exact selected-region price)
  let gogDeal = gogOfficial || nx?.gog || null;
  if (!gogDeal && cs?.gog?.url) {
    const clean = await resolveCleanStoreUrl(cs.gog.url, /gog\.com$/i);
    if (clean) gogDeal = { ...cs.gog, url: clean };
  }
  if (gogDeal?.url && /^https?:\/\/af\.gog\.com\//i.test(gogDeal.url)) {
    gogDeal = { ...gogDeal, url: gogDeal.url.replace(/^https?:\/\/af\.gog\.com\//i, 'https://www.gog.com/en/') };
  }

  result.epic = epicDeal;
  result.gog = gogDeal;
  result.cheapestEver = cs?.cheapestEver || null;

  setCached(cacheKey, result, 30 * 60 * 1000);
  return result;
}

function normalizeTitleForMatch(str = '') {
  return String(str)
    .toLowerCase()
    .replace(/[®™©:–—\-_'’`.,!?]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getEgdataApiKey() {
  return (process.env.EGDATA_API_KEY || '').trim();
}

async function egdataFetchJson(apiPath, timeoutMs = 7000) {
  const apiKey = getEgdataApiKey();
  if (!apiKey) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`https://api.egdata.app${apiPath}`, {
      signal: controller.signal,
      headers: {
        'X-API-Key': apiKey,
        Accept: 'application/json',
        'User-Agent': 'PriceSentry/1.0',
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function buildEpicStoreUrlFromOffer(offer) {
  const mappingSlug = Array.isArray(offer?.offerMappings)
    ? offer.offerMappings.find((m) => m?.pageSlug)?.pageSlug
    : null;
  const rawSlug = mappingSlug || offer?.productSlug || offer?.urlSlug || '';
  const cleanSlug = String(rawSlug).replace(/^\/+/, '').replace(/\/home$/i, '').trim();
  if (!cleanSlug) return null;
  return `https://store.epicgames.com/p/${cleanSlug}`;
}

function parseEgdataPricePayload(priceData) {
  const d = priceData?.data || priceData;
  if (!d || d.discountPrice == null || d.originalPrice == null) return null;
  const precision = Number.isFinite(Number(d.precision)) ? Number(d.precision) : 2;
  const divisor = 10 ** precision;
  const finalVal = Number(d.discountPrice) / divisor;
  const initVal = Number(d.originalPrice) / divisor;
  if (!Number.isFinite(finalVal) || !Number.isFinite(initVal)) return null;
  const currency = String(d.currencyCode || d.price?.currencyCode || 'USD').toUpperCase();
  const discountPercent =
    initVal > finalVal && initVal > 0 ? Math.round((1 - finalVal / initVal) * 100) : 0;
  const fmt = (val) => {
    const num = precision === 0 ? String(Math.round(val)) : val.toFixed(2);
    if (currency === 'USD') return `$${num}`;
    if (currency === 'EUR') return `€${num}`;
    if (currency === 'GBP') return `£${num}`;
    return `${num} ${currency}`;
  };
  let discountEndDate = null;
  if (discountPercent > 0 && Array.isArray(d.appliedRules)) {
    const activeRule =
      d.appliedRules.find((r) => r?.endDate && r.promotionStatus === 'ACTIVE') ||
      d.appliedRules.find((r) => r?.endDate);
    if (activeRule?.endDate) {
      const ms = Date.parse(activeRule.endDate);
      if (Number.isFinite(ms) && ms > Date.now()) {
        discountEndDate = Math.floor(ms / 1000);
      }
    }
  }
  return {
    currency,
    initial: initVal,
    final: finalVal,
    discountPercent,
    discountEndDate,
    initialFormatted: discountPercent > 0 ? fmt(initVal) : '',
    finalFormatted: fmt(finalVal),
  };
}

async function findEgdataOffer(gameName = '', cc = DEFAULT_CC, isDlc = false) {
  const cleanName = (gameName || '').trim();
  if (!cleanName || !getEgdataApiKey()) return null;
  const search = await egdataFetchJson(
    `/v1/search?title=${encodeURIComponent(cleanName)}&country=${cc.toUpperCase()}&limit=15`,
    7000
  );
  const items = Array.isArray(search?.data) ? search.data : [];
  const targetNorm = normalizeTitleForMatch(cleanName);
  const exactMatches = items.filter((it) => normalizeTitleForMatch(it?.title) === targetNorm);
  if (!exactMatches.length) return null;

  const candidates = isDlc
    ? exactMatches.filter((it) => it.offerType === 'DLC' || it.offerType === 'ADD_ON')
    : exactMatches.filter((it) => it.offerType === 'BASE_GAME');
  const pool = (candidates.length ? candidates : exactMatches.filter((it) => !['CONSUMABLE', 'DIGITAL_EXTRA', 'OTHERS'].includes(it.offerType))).slice(0, 5);
  if (!pool.length) return null;

  const evaluated = await Promise.all(
    pool.map(async (cand) => {
      const [detail, selPriceRaw, usPriceRaw] = await Promise.all([
        egdataFetchJson(`/v1/offers/${encodeURIComponent(cand.id)}?country=${cc.toUpperCase()}`, 6500),
        egdataFetchJson(`/v1/offers/${encodeURIComponent(cand.id)}/price?country=${cc.toUpperCase()}`, 6000),
        cc.toUpperCase() === 'US'
          ? Promise.resolve(null)
          : egdataFetchJson(`/v1/offers/${encodeURIComponent(cand.id)}/price?country=US`, 6000),
      ]);
      const offer = detail?.data || detail || cand;
      const storeUrl = buildEpicStoreUrlFromOffer(offer);
      const selPrice = parseEgdataPricePayload(selPriceRaw);
      const usPrice = cc.toUpperCase() === 'US' ? selPrice : parseEgdataPricePayload(usPriceRaw);
      const picked = selPrice || usPrice;
      if (!storeUrl || !picked) return null;

      let score = 0;
      if (selPrice) score += 100;
      if (!offer.prePurchase) score += 20;
      if (picked.discountPercent > 0) score += 15;
      if (offer.urlSlug && !/^[0-9a-f]{24,}$/i.test(offer.urlSlug)) score += 10;
      if (offer.productSlug || (Array.isArray(offer.offerMappings) && offer.offerMappings.length)) score += 5;

      return {
        id: cand.id,
        title: offer.title || cand.title,
        offerType: offer.offerType || cand.offerType,
        storeUrl,
        selPrice,
        picked,
        score,
      };
    })
  );

  const valid = evaluated.filter(Boolean).sort((a, b) => b.score - a.score);
  return valid[0] || null;
}

async function fetchEgdataSummary(gameName = '', selectedCc = DEFAULT_CC, isDlc = false) {
  if (!getEgdataApiKey()) return null;
  const [offer, ratesInfo] = await Promise.all([
    findEgdataOffer(gameName, selectedCc, isDlc),
    getExchangeRates(),
  ]);
  if (!offer?.id || !offer.storeUrl || !offer.picked) return null;

  const picked = offer.picked;
  const rate = ratesInfo.rates[picked.currency] || 1;
  const priceUsd = picked.currency === 'USD' ? picked.final : Number((picked.final / rate).toFixed(2));
  const retailUsd = picked.currency === 'USD' ? picked.initial : Number((picked.initial / rate).toFixed(2));

  return {
    offerId: offer.id,
    cc: offer.selPrice ? selectedCc : 'us',
    currency: picked.currency,
    price: picked.final,
    retail: picked.initial,
    priceUsd,
    retailUsd,
    discountPercent: picked.discountPercent,
    discountEndDate: picked.discountEndDate || null,
    url: offer.storeUrl,
    hasRegionalApi: true,
  };
}

async function handleEpicRegionalPrices(gameName = '', offerId = '', selectedCc = DEFAULT_CC, isDlc = false) {
  const safeCc = normalizeCc(selectedCc);
  if (!getEgdataApiKey()) {
    return { found: false, regions: [] };
  }

  const cleanName = (gameName || '').trim();
  const cacheKey = `epic_prices_${offerId || normalizeTitleForMatch(cleanName)}_${safeCc}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  let resolvedId = (offerId || '').trim();
  let storeUrl = null;
  let title = cleanName;

  if (!resolvedId) {
    const foundOffer = await findEgdataOffer(cleanName, safeCc, isDlc);
    if (!foundOffer?.id) {
      const notFound = { found: false, regions: [] };
      setCached(cacheKey, notFound, 30 * 60 * 1000);
      return notFound;
    }
    resolvedId = foundOffer.id;
    storeUrl = foundOffer.storeUrl;
    title = foundOffer.title;
  } else {
    const detail = await egdataFetchJson(`/v1/offers/${encodeURIComponent(resolvedId)}?country=${safeCc.toUpperCase()}`, 6000);
    const offer = detail?.data || detail;
    if (offer) {
      storeUrl = buildEpicStoreUrlFromOffer(offer);
      title = offer.title || title;
    }
  }

  const targetRegions = [...TABLE_REGIONS];
  if (!targetRegions.some((r) => r.cc === safeCc) && REGION_MAP.has(safeCc)) {
    targetRegions.unshift(REGION_MAP.get(safeCc));
  }

  const [ratesInfo, ...regionResults] = await Promise.all([
    getExchangeRates(),
    ...targetRegions.map(async (region) => {
      try {
        const raw = await egdataFetchJson(
          `/v1/offers/${encodeURIComponent(resolvedId)}/price?country=${region.cc.toUpperCase()}`,
          7000
        );
        const parsed = parseEgdataPricePayload(raw);
        if (!parsed) {
          return { ...region, status: 'unavailable', price: null };
        }
        return {
          ...region,
          status: 'ok',
          price: parsed,
        };
      } catch {
        return { ...region, status: 'unavailable', price: null };
      }
    }),
  ]);

  const rates = ratesInfo.rates;
  const enriched = regionResults.map((row) => {
    if (row.status !== 'ok' || !row.price) return { ...row, priceUsd: null };
    const rate = rates[row.price.currency];
    const priceUsd = rate ? Number((row.price.final / rate).toFixed(2)) : null;
    return { ...row, priceUsd };
  });

  const payload = {
    found: enriched.some((r) => r.status === 'ok'),
    offerId: resolvedId,
    title,
    storeUrl,
    regions: enriched,
    rates: {
      USD: 1,
      MDL: rates.MDL || FALLBACK_RATES_USD.MDL,
      EUR: rates.EUR || FALLBACK_RATES_USD.EUR,
      RUB: rates.RUB || FALLBACK_RATES_USD.RUB,
      UAH: rates.UAH || FALLBACK_RATES_USD.UAH,
      KZT: rates.KZT || FALLBACK_RATES_USD.KZT,
    },
    updatedAt: new Date().toISOString(),
  };

  setCached(cacheKey, payload, 30 * 60 * 1000);
  return payload;
}

async function fetchGogSummary(gameName = '', selectedCc = DEFAULT_CC, isDlc = false) {
  const cleanName = (gameName || '').trim();
  if (!cleanName) return null;
  const safeCc = normalizeCc(selectedCc);
  try {
    const searchUrl = `https://catalog.gog.com/v1/catalog?limit=15&query=like%3A${encodeURIComponent(cleanName)}&countryCode=${safeCc.toUpperCase()}`;
    const searchData = await fetchJson(searchUrl, 7000);
    const targetNorm = normalizeTitleForMatch(cleanName);
    const products = searchData?.products || [];
    const exactMatches = products.filter((p) => normalizeTitleForMatch(p.title) === targetNorm);
    if (!exactMatches.length) return null;

    const product = isDlc
      ? exactMatches.find((p) => p.productType === 'dlc') || exactMatches[0]
      : exactMatches.find((p) => p.productType === 'game' || p.productType === 'pack') || exactMatches[0];
    if (!product?.id || !product.storeLink) return null;

    const finalMoney = product.price?.finalMoney;
    const baseMoney = product.price?.baseMoney || finalMoney;
    const finalVal = finalMoney?.amount != null ? Number(finalMoney.amount) : null;
    const initVal = baseMoney?.amount != null ? Number(baseMoney.amount) : finalVal;
    const curCode = String(finalMoney?.currency || 'USD').toUpperCase();
    if (finalVal == null || !Number.isFinite(finalVal)) return null;

    const discountPercent =
      initVal > finalVal && initVal > 0 ? Math.round((1 - finalVal / initVal) * 100) : 0;

    const ratesInfo = await getExchangeRates();
    const rate = ratesInfo.rates[curCode] || 1;
    const priceUsd = curCode === 'USD' ? finalVal : Number((finalVal / rate).toFixed(2));
    const retailUsd = curCode === 'USD' ? initVal : Number((initVal / rate).toFixed(2));

    return {
      gogId: String(product.id),
      cc: safeCc,
      currency: curCode,
      price: finalVal,
      retail: initVal,
      priceUsd,
      retailUsd,
      discountPercent,
      url: product.storeLink,
    };
  } catch {
    return null;
  }
}

async function handleGogRegionalPrices(gameName = '', selectedCc = DEFAULT_CC, gogIdParam = '', isDlc = false) {
  const cleanName = (gameName || '').trim();
  const safeCc = normalizeCc(selectedCc);
  const directId = String(gogIdParam || '').trim();
  if (!cleanName && !directId) return { found: false, regions: [] };
  const cacheKey = `gog_prices_${directId || normalizeTitleForMatch(cleanName)}_${safeCc}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  let product = directId ? { id: directId, title: cleanName, storeLink: null } : null;
  if (!product) {
    try {
      const searchUrl = `https://catalog.gog.com/v1/catalog?limit=15&query=like%3A${encodeURIComponent(cleanName)}&countryCode=US`;
      const searchData = await fetchJson(searchUrl, 8000);
      const targetNorm = normalizeTitleForMatch(cleanName);
      const products = searchData?.products || [];
      const exactMatches = products.filter((p) => normalizeTitleForMatch(p.title) === targetNorm);
      product = isDlc
        ? exactMatches.find((p) => p.productType === 'dlc') || exactMatches[0] || null
        : exactMatches.find((p) => p.productType === 'game' || p.productType === 'pack') || exactMatches[0] || null;
    } catch {
      return { found: false, regions: [] };
    }
  }

  if (!product?.id) {
    const notFound = { found: false, regions: [] };
    setCached(cacheKey, notFound, 30 * 60 * 1000);
    return notFound;
  }

  const targetRegions = [...TABLE_REGIONS];
  if (!targetRegions.some((r) => r.cc === safeCc) && REGION_MAP.has(safeCc)) {
    targetRegions.unshift(REGION_MAP.get(safeCc));
  }

  const [ratesInfo, ...regionResults] = await Promise.all([
    getExchangeRates(),
    ...targetRegions.map(async (region) => {
      try {
        const data = await fetchJson(
          `https://api.gog.com/products/${product.id}/prices?countryCode=${region.cc.toUpperCase()}`,
          7000
        );
        const prices = data?._embedded?.prices || [];
        const picked =
          prices.find((p) => p.currency?.code === region.currency) ||
          prices.find((p) => p.currency?.code === 'USD') ||
          prices[0];
        if (!picked || !picked.finalPrice) {
          return { ...region, status: 'unavailable', price: null };
        }
        const curCode = picked.currency?.code || 'USD';
        const finalCents = Number(String(picked.finalPrice).split(' ')[0]);
        const baseCents = Number(String(picked.basePrice || picked.finalPrice).split(' ')[0]);
        if (!Number.isFinite(finalCents)) {
          return { ...region, status: 'unavailable', price: null };
        }
        const discountPercent =
          baseCents > finalCents && baseCents > 0
            ? Math.round((1 - finalCents / baseCents) * 100)
            : 0;
        const fmt = (cents) => {
          const val = (cents / 100).toFixed(cents % 100 === 0 && cents >= 10000 ? 0 : 2);
          return `${val} ${curCode}`;
        };
        return {
          ...region,
          status: 'ok',
          price: {
            currency: curCode,
            initial: baseCents / 100,
            final: finalCents / 100,
            discountPercent,
            initialFormatted: discountPercent > 0 ? fmt(baseCents) : '',
            finalFormatted: fmt(finalCents),
          },
        };
      } catch {
        return { ...region, status: 'unavailable', price: null };
      }
    }),
  ]);

  const rates = ratesInfo.rates;
  const enriched = regionResults.map((row) => {
    if (row.status !== 'ok' || !row.price) return { ...row, priceUsd: null };
    const rate = rates[row.price.currency];
    const priceUsd = rate ? Number((row.price.final / rate).toFixed(2)) : null;
    return { ...row, priceUsd };
  });

  const payload = {
    found: true,
    gogId: product.id,
    title: product.title,
    storeUrl: product.storeLink || `https://www.gog.com/en/games?query=${encodeURIComponent(cleanName)}`,
    regions: enriched,
    rates: {
      USD: 1,
      MDL: rates.MDL || FALLBACK_RATES_USD.MDL,
      EUR: rates.EUR || FALLBACK_RATES_USD.EUR,
      RUB: rates.RUB || FALLBACK_RATES_USD.RUB,
      UAH: rates.UAH || FALLBACK_RATES_USD.UAH,
      KZT: rates.KZT || FALLBACK_RATES_USD.KZT,
    },
    updatedAt: new Date().toISOString(),
  };

  setCached(cacheKey, payload, 30 * 60 * 1000);
  return payload;
}

async function handleRegionalPrices(appid, selectedCc = DEFAULT_CC, gameName = '', isDlc = false) {
  const safeCc = normalizeCc(selectedCc);
  const cacheKey = `prices_${appid}_${safeCc}_${isDlc ? 'dlc' : 'base'}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const targetRegions = [...TABLE_REGIONS];
  if (!targetRegions.some((r) => r.cc === safeCc) && REGION_MAP.has(safeCc)) {
    targetRegions.unshift(REGION_MAP.get(safeCc));
  }

  const [ratesInfo, otherStores, ...regionResults] = await Promise.all([
    getExchangeRates(),
    fetchOtherStoresPrices(appid, gameName, safeCc, isDlc),
    ...targetRegions.map(async (region) => {
      try {
        const payload = JSON.stringify({
          ids: [{ appid: Number(appid) }],
          context: { language: 'russian', country_code: region.cc.toUpperCase() },
          data_request: {},
        });
        const data = await fetchJson(
          `https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=${encodeURIComponent(payload)}`,
          8000
        );
        const item = data?.response?.store_items?.[0];
        if (!item || !item.visible) {
          return { ...region, status: 'unavailable', price: null };
        }
        const po = item.best_purchase_option;
        if (!po || po.final_price_in_cents == null) {
          return { ...region, status: 'no_price', price: null };
        }
        const finalCents = Number(po.final_price_in_cents);
        const initialCents = Number(po.original_price_in_cents ?? finalCents);
        return {
          ...region,
          status: 'ok',
          price: {
            currency: region.currency,
            initial: initialCents / 100,
            final: finalCents / 100,
            discountPercent: Number(po.discount_pct || 0),
            initialFormatted: po.formatted_original_price || '',
            finalFormatted: po.formatted_final_price || '',
          },
        };
      } catch {
        return { ...region, status: 'error', price: null };
      }
    }),
  ]);

  const rates = ratesInfo.rates;

  const enriched = regionResults.map((row) => {
    if (row.status !== 'ok' || !row.price) return { ...row, priceUsd: null };
    const rate = rates[row.price.currency];
    const priceUsd = rate ? Number((row.price.final / rate).toFixed(2)) : null;
    return { ...row, priceUsd };
  });

  const payload = {
    appid: Number(appid),
    regions: enriched,
    stores: otherStores,
    rates: {
      USD: 1,
      MDL: rates.MDL || FALLBACK_RATES_USD.MDL,
      EUR: rates.EUR || FALLBACK_RATES_USD.EUR,
      RUB: rates.RUB || FALLBACK_RATES_USD.RUB,
      UAH: rates.UAH || FALLBACK_RATES_USD.UAH,
      KZT: rates.KZT || FALLBACK_RATES_USD.KZT,
    },
    ratesLive: ratesInfo.live,
    updatedAt: new Date().toISOString(),
  };

  setCached(cacheKey, payload, 30 * 60 * 1000);
  return payload;
}

function signSteamId(steamid) {
  const sig = crypto.createHmac('sha256', getCookieSecret()).update(steamid).digest('hex').slice(0, 32);
  return `${steamid}.${sig}`;
}

function verifySteamIdCookie(cookieHeader = '') {
  const parts = cookieHeader.split(';').map((c) => c.trim());
  const match = parts.find((c) => c.startsWith(`${COOKIE_NAME}=`));
  if (!match) return null;
  const raw = decodeURIComponent(match.slice(COOKIE_NAME.length + 1));
  const [steamid, sig] = raw.split('.');
  if (!steamid || !sig || !/^\d{17}$/.test(steamid)) return null;
  const expected = crypto.createHmac('sha256', getCookieSecret()).update(steamid).digest('hex').slice(0, 32);
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  return steamid;
}

function extractXmlTag(xml, tag) {
  const re = new RegExp(`<${tag}>(?:<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>|([\\s\\S]*?))<\\/${tag}>`, 'i');
  const m = xml.match(re);
  if (!m) return '';
  return (m[1] ?? m[2] ?? '').trim();
}

async function fetchSteamProfile(steamid) {
  const cacheKey = `profile_${steamid}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const COMMUNITY_CDN = 'https://shared.fastly.steamstatic.com/community_assets/images/';
  const buildCommunityImg = (p) => {
    if (!p) return null;
    return p.startsWith('http') ? p : `${COMMUNITY_CDN}${p}`;
  };

  const accountId = (BigInt(steamid) - 76561197960265728n).toString();
  const steamApiKey = process.env.STEAM_API_KEY || '';

  try {
    const [summaryRes, miniRes, xmlRes, itemsRes, wishCountRes] = await Promise.allSettled([
      steamApiKey
        ? fetchJson(
            `https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/?key=${encodeURIComponent(steamApiKey)}&steamids=${steamid}`,
            6000
          )
        : Promise.resolve(null),
      fetchJson(`https://steamcommunity.com/miniprofile/${accountId}/json`, 6000),
      (async () => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 6000);
        try {
          const res = await fetch(`https://steamcommunity.com/profiles/${steamid}/?xml=1`, {
            signal: controller.signal,
            headers: { 'User-Agent': 'Mozilla/5.0' },
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return await res.text();
        } finally {
          clearTimeout(timer);
        }
      })(),
      fetchJson(
        `https://api.steampowered.com/IPlayerService/GetProfileItemsEquipped/v1/?steamid=${steamid}`,
        7000
      ),
      fetchJson(
        `https://api.steampowered.com/IWishlistService/GetWishlistItemCount/v1/?steamid=${steamid}`,
        6000
      ),
    ]);

    const player = summaryRes.status === 'fulfilled' ? summaryRes.value?.response?.players?.[0] : null;
    const mini = miniRes.status === 'fulfilled' ? miniRes.value : null;
    const xml = xmlRes.status === 'fulfilled' ? xmlRes.value : '';
    const equipped = itemsRes.status === 'fulfilled' ? itemsRes.value?.response || {} : {};
    const wishlistCount =
      wishCountRes.status === 'fulfilled' && wishCountRes.value?.response?.count != null
        ? Number(wishCountRes.value.response.count)
        : null;

    const animAvatar = buildCommunityImg(
      equipped.animated_avatar?.image_small || equipped.animated_avatar?.image_large
    );
    const avatarFrame =
      buildCommunityImg(equipped.avatar_frame?.image_small || equipped.avatar_frame?.image_large) ||
      mini?.avatar_frame ||
      null;

    const staticAvatar =
      player?.avatarfull ||
      player?.avatarmedium ||
      mini?.avatar_url ||
      extractXmlTag(xml, 'avatarFull') ||
      extractXmlTag(xml, 'avatarMedium') ||
      extractXmlTag(xml, 'avatarIcon') ||
      '';

    const resolvedName =
      player?.personaname ||
      mini?.persona_name ||
      extractXmlTag(xml, 'steamID') ||
      '';

    const rawCountry = (player?.loccountrycode || '').toLowerCase();
    let countryCode = rawCountry && REGION_MAP.has(rawCountry) ? rawCountry : null;
    if (!countryCode && xml) {
      const locText = extractXmlTag(xml, 'location').toLowerCase();
      if (locText) {
        const found = ALL_REGIONS.find(
          (r) =>
            locText.includes(r.nameEn.toLowerCase()) ||
            locText.includes(r.nameRu.toLowerCase())
        );
        if (found) countryCode = found.cc;
      }
    }

    const profile = {
      steamid,
      name: resolvedName || `Steam ${steamid.slice(-4)}`,
      avatar: animAvatar || staticAvatar,
      avatarFrame,
      wishlistCount,
      countryCode,
      profileUrl: `https://steamcommunity.com/profiles/${steamid}/`,
    };

    // Only cache when we actually got real profile info
    if (resolvedName && profile.avatar) {
      setCached(cacheKey, profile, 15 * 60 * 1000);
    }
    return profile;
  } catch {
    return {
      steamid,
      name: `Steam ${steamid.slice(-4)}`,
      avatar: '',
      avatarFrame: null,
      wishlistCount: null,
      profileUrl: `https://steamcommunity.com/profiles/${steamid}/`,
    };
  }
}

async function handleWishlist(steamid, fresh = false, cc = DEFAULT_CC, lang = 'ru') {
  const safeCc = normalizeCc(cc);
  const safeLang = normalizeLang(lang);
  const cacheKey = `wishlist_${steamid}_${safeCc}_${safeLang}`;
  if (!fresh) {
    const cached = getCached(cacheKey);
    if (cached) return cached;
  }

  const data = await fetchJson(
    `https://api.steampowered.com/IWishlistService/GetWishlist/v1/?steamid=${steamid}`,
    10000
  );

  const rawItems = data?.response?.items || [];
  if (!rawItems.length) {
    const emptyRes = { steamid, items: [], updatedAt: new Date().toISOString() };
    setCached(cacheKey, emptyRes, 30 * 1000);
    return emptyRes;
  }

  const cur = regionCurrency(safeCc);
  const browseMap = new Map();
  const appids = rawItems.map((i) => Number(i.appid)).filter(Boolean);
  for (let i = 0; i < appids.length; i += 50) {
    const chunk = appids.slice(i, i + 50);
    const chunkMap = await fetchBrowseItems(chunk, { include_release: true }, safeCc, safeLang);
    for (const [k, v] of chunkMap.entries()) {
      browseMap.set(k, v);
    }
  }

  const items = rawItems
    .map((entry) => {
      const appid = Number(entry.appid);
      const bi = browseMap.get(appid);
      const assets = buildSteamAssets(appid, bi?.assets || null);
      let finalPrice = null;
      let originalPrice = null;
      let discountPercent = 0;

      if (bi?.is_free) {
        finalPrice = 0;
      } else if (bi?.best_purchase_option?.final_price_in_cents != null) {
        finalPrice = Number(bi.best_purchase_option.final_price_in_cents);
        discountPercent = Number(bi.best_purchase_option.discount_pct || 0);
        originalPrice =
          bi.best_purchase_option.original_price_in_cents != null
            ? Number(bi.best_purchase_option.original_price_in_cents)
            : null;
      }

      const isComingSoon = Boolean(bi?.release?.is_coming_soon);

      return {
        appid,
        name: bi?.name || `App ${appid}`,
        isDlc: bi?.type === 4,
        isComingSoon,
        releaseDateText: isComingSoon ? formatShortReleaseDate(bi) : '',
        priority: Number(entry.priority || 0),
        dateAdded: Number(entry.date_added || 0),
        discounted: discountPercent > 0,
        discountPercent,
        originalPrice,
        finalPrice,
        currency: cur,
        headerImage: assets.header,
        assets,
      };
    })
    .filter((i) => i.appid);

  const result = {
    steamid,
    items,
    updatedAt: new Date().toISOString(),
  };

  setCached(cacheKey, result, 30 * 1000);
  return result;
}

function sendJson(res, statusCode, data, cacheControl = 'public, max-age=60, s-maxage=300, stale-while-revalidate=600') {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': cacheControl,
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(body);
}

function getRequestOrigin(req) {
  const protoHeader = req.headers['x-forwarded-proto'];
  const proto = protoHeader ? String(protoHeader).split(',')[0].trim() : 'http';
  const hostHeader = req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000';
  const host = String(hostHeader).split(',')[0].trim();
  const isHttps = proto === 'https';
  return { origin: `${isHttps ? 'https' : 'http'}://${host}`, isHttps };
}

function buildCookieHeader(value, maxAge, isHttps) {
  const attrs = [
    `${COOKIE_NAME}=${value}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAge}`,
  ];
  if (isHttps) attrs.push('Secure');
  return attrs.join('; ');
}

export default async function handler(req, res) {
  try {
    const { origin, isHttps } = getRequestOrigin(req);
    const url = new URL(req.url, origin);
    const searchParams = url.searchParams;
    const rawPath = searchParams.get('__path');
    if (rawPath) searchParams.delete('__path');
    const pathname = rawPath || url.pathname;

    if (pathname === '/auth/steam') {
      const params = new URLSearchParams({
        'openid.ns': 'http://specs.openid.net/auth/2.0',
        'openid.mode': 'checkid_setup',
        'openid.return_to': `${origin}/auth/steam/callback`,
        'openid.realm': origin,
        'openid.identity': 'http://specs.openid.net/auth/2.0/identifier_select',
        'openid.claimed_id': 'http://specs.openid.net/auth/2.0/identifier_select',
      });
      res.writeHead(302, {
        Location: `https://steamcommunity.com/openid/login?${params.toString()}`,
        'Cache-Control': 'no-store',
      });
      return res.end();
    }

    if (pathname === '/auth/steam/callback') {
      const verifyParams = new URLSearchParams();
      for (const [k, v] of searchParams.entries()) {
        if (k.startsWith('openid.')) {
          verifyParams.set(k, v);
        }
      }
      verifyParams.set('openid.mode', 'check_authentication');

      const verifyRes = await fetch('https://steamcommunity.com/openid/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: verifyParams.toString(),
      });
      const verifyText = await verifyRes.text();
      const claimedId = searchParams.get('openid.claimed_id') || '';
      const idMatch = claimedId.match(/^https?:\/\/steamcommunity\.com\/openid\/id\/(\d{17})$/);

      if (verifyText.includes('is_valid:true') && idMatch) {
        const steamid = idMatch[1];
        const cookieVal = encodeURIComponent(signSteamId(steamid));
        res.writeHead(302, {
          'Set-Cookie': buildCookieHeader(cookieVal, 2592000, isHttps),
          'Cache-Control': 'no-store',
          Location: '/#/wishlist?steam_login=1',
        });
        return res.end();
      }

      res.writeHead(302, { Location: '/#/', 'Cache-Control': 'no-store' });
      return res.end();
    }

    if (pathname === '/auth/logout') {
      res.writeHead(200, {
        'Set-Cookie': buildCookieHeader('', 0, isHttps),
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      return res.end(JSON.stringify({ ok: true }));
    }

    if (pathname === '/api/me') {
      const steamid = verifySteamIdCookie(req.headers.cookie || '');
      if (!steamid) {
        return sendJson(res, 200, { authenticated: false }, 'no-store');
      }
      const profile = await fetchSteamProfile(steamid);
      return sendJson(res, 200, { authenticated: true, ...profile }, 'no-store');
    }

    const ccParam = searchParams.get('cc') || DEFAULT_CC;
    const langParam = searchParams.get('lang') || 'ru';

    if (pathname === '/api/regions') {
      return sendJson(res, 200, { regions: ALL_REGIONS }, 'public, max-age=86400, s-maxage=86400');
    }

    if (pathname === '/api/wishlist') {
      const steamid = verifySteamIdCookie(req.headers.cookie || '');
      if (!steamid) {
        return sendJson(res, 401, { error: 'Требуется вход через Steam' }, 'no-store');
      }
      const fresh = searchParams.get('fresh') === '1';
      const data = await handleWishlist(steamid, fresh, ccParam, langParam);
      return sendJson(res, 200, data, 'no-store');
    }

    if (pathname === '/api/home') {
      const data = await handleHome(ccParam, langParam);
      return sendJson(res, 200, data, 'public, max-age=120, s-maxage=600, stale-while-revalidate=1200');
    }

    if (pathname === '/api/catalog') {
      const data = await handleCatalog(
        searchParams.get('tab') || 'popular',
        searchParams.get('start') || 0,
        searchParams.get('count') || 50,
        ccParam,
        langParam
      );
      return sendJson(res, 200, data, 'public, max-age=120, s-maxage=600, stale-while-revalidate=1200');
    }

    if (pathname === '/api/search') {
      const q = searchParams.get('q') || '';
      const data = await handleSearch(q, ccParam, langParam);
      return sendJson(res, 200, data, 'public, max-age=60, s-maxage=300, stale-while-revalidate=600');
    }

    if (pathname === '/api/img-proxy') {
      const target = searchParams.get('url') || '';
      let parsed;
      try {
        parsed = new URL(target);
      } catch {
        return sendJson(res, 400, { error: 'Invalid url' }, 'no-store');
      }
      const allowedHosts = new Set([
        'shared.fastly.steamstatic.com',
        'shared.akamai.steamstatic.com',
        'cdn.akamai.steamstatic.com',
        'cdn.cloudflare.steamstatic.com',
        'steamcdn-a.akamaihd.net',
      ]);
      if (parsed.protocol !== 'https:' || !allowedHosts.has(parsed.hostname)) {
        return sendJson(res, 403, { error: 'Host not allowed' }, 'no-store');
      }
      const upstream = await fetch(target, {
        redirect: 'error',
        headers: { 'User-Agent': 'Mozilla/5.0' },
      });
      if (!upstream.ok) {
        res.writeHead(upstream.status);
        return res.end();
      }
      const contentType = upstream.headers.get('content-type') || '';
      if (!contentType.startsWith('image/')) {
        return sendJson(res, 415, { error: 'Not an image' }, 'no-store');
      }
      const buf = Buffer.from(await upstream.arrayBuffer());
      if (buf.byteLength > 5 * 1024 * 1024) {
        return sendJson(res, 413, { error: 'Image too large' }, 'no-store');
      }
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400, s-maxage=86400',
        'X-Content-Type-Options': 'nosniff',
      });
      return res.end(buf);
    }

    if (pathname === '/api/gog/prices') {
      const data = await handleGogRegionalPrices(
        searchParams.get('name') || '',
        ccParam,
        searchParams.get('gogId') || '',
        searchParams.get('isDlc') === '1'
      );
      return sendJson(res, 200, data, 'public, max-age=300, s-maxage=1800, stale-while-revalidate=3600');
    }

    if (pathname === '/api/epic/prices') {
      const data = await handleEpicRegionalPrices(
        searchParams.get('name') || '',
        searchParams.get('offerId') || '',
        ccParam,
        searchParams.get('isDlc') === '1'
      );
      return sendJson(res, 200, data, 'public, max-age=300, s-maxage=1800, stale-while-revalidate=3600');
    }

    const historyMatch = pathname.match(/^\/api\/game\/(\d+)\/players-history$/);
    if (historyMatch) {
      const data = await handlePlayersHistory(historyMatch[1]);
      return sendJson(res, 200, data, 'public, max-age=300, s-maxage=900, stale-while-revalidate=1800');
    }

    const pricesMatch = pathname.match(/^\/api\/game\/(\d+)\/prices$/);
    if (pricesMatch) {
      const data = await handleRegionalPrices(
        pricesMatch[1],
        ccParam,
        searchParams.get('name') || '',
        searchParams.get('isDlc') === '1'
      );
      return sendJson(res, 200, data, 'public, max-age=300, s-maxage=1800, stale-while-revalidate=3600');
    }

    const gameMatch = pathname.match(/^\/api\/game\/(\d+)$/);
    if (gameMatch) {
      const data = await handleGameDetails(gameMatch[1], ccParam, langParam);
      if (!data) return sendJson(res, 404, { error: 'Игра не найдена в Steam' }, 'no-store');
      return sendJson(res, 200, data, 'public, max-age=300, s-maxage=1200, stale-while-revalidate=2400');
    }

    return sendJson(res, 404, { error: 'Not found' }, 'no-store');
  } catch (err) {
    console.error('Request error:', err);
    return sendJson(res, 500, { error: 'Внутренняя ошибка сервера' }, 'no-store');
  }
}
