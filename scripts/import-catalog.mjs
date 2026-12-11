import fs from "node:fs";
import path from "node:path";
import sanitizeHtml from "sanitize-html";

const SHOP_ID = 22240;
const DOMAIN = "homemore.mn";
const YOUTUBE_CHANNEL_ID = "UCLLgSqv_tCquur9WALvQ0Gw";

const CYRILLIC_MAP = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z",
  и: "i", й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", ө: "o", п: "p",
  р: "r", с: "s", т: "t", у: "u", ү: "u", ф: "f", х: "kh", ц: "ts", ч: "ch",
  ш: "sh", щ: "sh", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

function slugify(name, id) {
  const translit = String(name || "")
    .toLowerCase()
    .split("")
    .map((ch) => CYRILLIC_MAP[ch] ?? ch)
    .join("");
  const base = translit
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "item"}-${id}`;
}

function cleanHtmlToText(html) {
  if (!html) return "";
  const withBreaks = String(html)
    .replace(/<\/(p|div|li|br|h[1-6])>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n");
  const stripped = sanitizeHtml(withBreaks, { allowedTags: [], allowedAttributes: {} });
  return stripped
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function decodeXmlEntities(str) {
  return String(str || "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function parseImages(raw) {
  if (!raw) return [];
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((item) => (typeof item === "string" ? item : item?.url))
    .filter((u) => typeof u === "string" && u.startsWith("http"));
}

function parseOptions(raw) {
  if (!raw) return [];
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((opt) => ({
      name: String(opt?.name || opt?.title || "").trim(),
      values: Array.isArray(opt?.values)
        ? opt.values.map((v) => String(v?.name || v || "").trim()).filter(Boolean)
        : [],
    }))
    .filter((o) => o.name && o.values.length > 0);
}

function flattenCategories(nodes) {
  const out = [];
  for (const node of nodes || []) {
    if (node.status && node.status !== "enabled") continue;
    out.push({
      id: Number(node.id),
      name: String(node.name || "").trim(),
      parentId: node.parent_id ? Number(node.parent_id) : null,
      level: Number(node.level ?? 0),
      image: node.image || null,
      isFeatured: Boolean(node.is_featured),
      children: flattenCategories(node.children || []),
    });
  }
  return out;
}

function buildCategoryIndex(roots) {
  const map = new Map();
  function walk(n, topDeptId) {
    // Under wrapper root 171479 ("Бүтээгдэхүүн"), level 1 nodes are the true top departments
    const deptId = n.id === 171479 ? null : topDeptId ?? n.id;
    map.set(n.id, { ...n, deptId });
    for (const c of n.children || []) walk(c, deptId);
  }
  for (const r of roots) walk(r, null);
  return map;
}

function classifyCollection(categoryIds, name, brandName) {
  const ids = new Set(categoryIds);
  const lower = `${name || ""} ${brandName || ""}`.toLowerCase();

  if (
    ids.has(171482) ||
    lower.includes("kersten") ||
    lower.includes("ваар") ||
    lower.includes("барим") ||
    lower.includes("чимэглэл") ||
    lower.includes("шүүгээ") ||
    lower.includes("сандал") ||
    lower.includes("номын тавиур")
  ) {
    return "majolica-decor";
  }
  if (
    ids.has(281628) ||
    ids.has(281627) ||
    ids.has(177387) ||
    ids.has(178638) ||
    lower.includes("таваг") ||
    lower.includes("аяга") ||
    lower.includes("кофе") ||
    lower.includes("цай") ||
    lower.includes("latina")
  ) {
    return "tableware";
  }
  if (
    ids.has(171488) ||
    ids.has(177388) ||
    ids.has(177386) ||
    ids.has(177385) ||
    ids.has(201030) ||
    lower.includes("lodge") ||
    lower.includes("ширэм") ||
    lower.includes("хайруулын") ||
    lower.includes("тогоо") ||
    lower.includes("гал тогоо")
  ) {
    return "kitchen-cookware";
  }
  if (
    ids.has(172238) ||
    ids.has(178068) ||
    lower.includes("orca") ||
    lower.includes("patio") ||
    lower.includes("хөргүүр") ||
    lower.includes("аялал") ||
    lower.includes("грилл") ||
    lower.includes("террас")
  ) {
    return "outdoor-living";
  }
  if (
    ids.has(171486) ||
    ids.has(177400) ||
    ids.has(177394) ||
    ids.has(177452) ||
    ids.has(177395) ||
    ids.has(177396) ||
    lower.includes("eko") ||
    lower.includes("хогийн сав") ||
    lower.includes("ариун цэв") ||
    lower.includes("цэвэрлэгээ")
  ) {
    return "bath-storage";
  }
  if (ids.has(171485) || ids.has(171481)) {
    return "bedding-kids";
  }
  return "smart-tools";
}

function inferDimensions(name, shortDesc) {
  const combined = `${name || ""} ${shortDesc || ""}`;
  const m = combined.match(/\b\d+(?:\.\d+)?\s*[x×*]\s*\d+(?:\.\d+)?(?:\s*[x×*]\s*\d+(?:\.\d+)?)?\s*(?:cm|см|mm|мм)?/i);
  if (m) return m[0].trim();
  const vol = combined.match(/\b\d+(?:\.\d+)?\s*(?:л|l|мл|ml|инч|inch)\b/i);
  return vol ? vol[0].trim() : null;
}

const BRAND_DESCRIPTIONS = {
  "Kersten B.V": {
    origin: "Нидерланд · 1969",
    taglineMn: "Майолика урлагийн ваар, баримал & Европ интерьер декор",
    accent: "#E86F2D",
  },
  Bloomingville: {
    origin: "Дани · Скандинав",
    taglineMn: "Гар аргаар пааландсан чулуун таваг, дулаан Скандинав тавилга",
    accent: "#4E7C6B",
  },
  "Lodge cast iron": {
    origin: "АНУ · 1896 оноос",
    taglineMn: "129 жилийн түүхтэй насан туршийн ширмэн сав, хайруулын таваг & грилл",
    accent: "#2B1C5A",
  },
  "EKO brand": {
    origin: "Ухаалаг гэр ахуй",
    taglineMn: "Мэдрэгчтэй ган хогийн сав & гал тогооны эмх цэгцийн шийдэл",
    accent: "#5D527A",
  },
  "Orca brand": {
    origin: "АНУ · Гадна амьдрал",
    taglineMn: "Олон хоног хүйтнээ хадгалах аяны хөргүүр & дулаан баригч сав",
    accent: "#2C7A7B",
  },
  "Barska brand": {
    origin: "АНУ · Оптик & Аюулгүй байдал",
    taglineMn: "Биометрик сэйф, галын хамгаалалттай хайрцаг & мэргэжлийн дуран",
    accent: "#B8892D",
  },
};

function mapVideoCollection(title) {
  const t = String(title || "").toLowerCase();
  if (t.includes("хоол") || t.includes("грилл") || t.includes("хаягла")) return "kitchen-cookware";
  if (t.includes("эмх цэгц") || t.includes("цэвэрл") || t.includes("плита") || t.includes("шинэ мэт")) return "bath-storage";
  if (t.includes("ухаалаг") || t.includes("эрүүл") || t.includes("хялбар")) return "majolica-decor";
  return "smart-tools";
}

async function fetchOfficialVideos() {
  try {
    const xml = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`,
      { signal: AbortSignal.timeout(15000) }
    ).then((r) => r.text());

    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => {
      const e = m[1];
      const id = e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1] || "";
      const rawTitle = decodeXmlEntities(e.match(/<title>([^<]+)<\/title>/)?.[1] || "");
      const publishedAt = e.match(/<published>([^<]+)<\/published>/)?.[1] || "";
      const thumbnail =
        e.match(/media:thumbnail url="([^"]+)"/)?.[1] ||
        `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
      const rawDesc = decodeXmlEntities(
        e.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] || ""
      );
      const cleanDesc = rawDesc
        .split("\n")
        .map((s) => s.trim())
        .filter((s) => s && !s.startsWith("http") && !s.toLowerCase().startsWith("for more"))
        .slice(0, 2)
        .join(" ")
        .slice(0, 220);

      return {
        id,
        title: rawTitle.replace(/\s*\|\s*Home&More/gi, "").trim(),
        fullTitle: rawTitle,
        description: cleanDesc || "Home&more — Амьдрал илүү хялбар боллоо.",
        thumbnail,
        publishedAt,
        youtubeUrl: `https://www.youtube.com/watch?v=${id}`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
        collectionKey: mapVideoCollection(rawTitle),
        isFlagship: id === "0YU7ZjuxWlk",
      };
    });

    // Prioritize flagship brand film & lifestyle/organization/culinary highlights first
    const priorityOrder = [
      "0YU7ZjuxWlk",
      "On1LzCqwS9E",
      "E59Hd6Wr3y8",
      "61Gy8wd6XsY",
      "NW6G3l73dbc",
      "fhXnyu029Iw",
      "EW6iuwSksqo",
      "X1PlcVaDPL0",
      "7ttBDeNxTps",
      "QHYwnmgVwUc",
      "cME9-OcaTs0",
      "AjpUsUrZMG0",
    ];
    return entries
      .filter((v) => v.id && v.id !== "vU0pTIXEff8" && v.id !== "Roc8Ec4EGhQ")
      .sort((a, b) => {
        const ia = priorityOrder.indexOf(a.id);
        const ib = priorityOrder.indexOf(b.id);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });
  } catch (err) {
    console.warn("[import] YouTube RSS fallback:", err.message);
    return [];
  }
}

async function run() {
  console.log(`[import] Fetching Home&more (${DOMAIN}, shop #${SHOP_ID})...`);
  const [shopRes, brandsRes, postRes, videos] = await Promise.all([
    fetch(`https://api.zochil.io/v3/storefront/shops/by-domain/${DOMAIN}`, {
      signal: AbortSignal.timeout(20000),
    }).then((r) => r.json()),
    fetch(`https://api.zochil.io/v3/storefront/brands/by-shop/${SHOP_ID}`, {
      signal: AbortSignal.timeout(20000),
    })
      .then((r) => r.json())
      .catch(() => ({ data: [] })),
    fetch(`https://api.zochil.io/v3/storefront/posts/${SHOP_ID}/40728`, {
      signal: AbortSignal.timeout(15000),
    })
      .then((r) => r.json())
      .catch(() => null),
    fetchOfficialVideos(),
  ]);

  const shop = shopRes?.data?.shop;
  if (!shop) throw new Error("Failed to load homemore.mn shop metadata");

  const rawCategories = flattenCategories(shopRes?.data?.categories || []);
  const catIndex = buildCategoryIndex(rawCategories);

  // Use the real department categories under "Бүтээгдэхүүн" (171479) as top-level categories
  const mainWrapper = rawCategories.find((c) => c.id === 171479);
  const categories = mainWrapper ? mainWrapper.children : rawCategories;

  const brandMap = new Map();
  const rawBrands = Array.isArray(brandsRes?.data) ? brandsRes.data : [];
  for (const b of rawBrands) {
    brandMap.set(Number(b.id), String(b.name || "").trim());
  }

  let page = 1;
  const rawProducts = [];
  while (page <= 40) {
    const r = await fetch(
      `https://api.zochil.io/v3/storefront/products/by-shop/${SHOP_ID}?page=${page}&limit=100`,
      { signal: AbortSignal.timeout(20000) }
    ).then((x) => x.json());
    const list = r?.data || [];
    if (!Array.isArray(list) || list.length === 0) break;
    rawProducts.push(...list);
    if (list.length < 20) break;
    page++;
  }

  console.log(`[import] Fetched ${rawProducts.length} live products across ${page} pages.`);

  const products = rawProducts.map((p) => {
    const price = Math.round(Number(p.price || 0));
    const rawSale = p.sale_price ?? p.sale_discount_price ?? p.sale_campaign_price ?? null;
    const salePrice =
      rawSale !== null && Number(rawSale) > 0 && Number(rawSale) < price
        ? Math.round(Number(rawSale))
        : null;
    const discountPercent =
      salePrice !== null ? Math.round(((price - salePrice) / price) * 100) : null;

    const images = parseImages(p.images);
    const description = cleanHtmlToText(p.description || "");
    const shortDescription =
      cleanHtmlToText(p.short_description || "") || description.split("\n")[0] || "";

    const allCatIds = Array.isArray(p.category_ids) && p.category_ids.length > 0
      ? p.category_ids.map(Number).filter((x) => x > 0)
      : p.category_id
        ? [Number(p.category_id)]
        : [];
    const specificCats = allCatIds.filter((id) => id !== 171479);
    const primaryCatId = specificCats[specificCats.length - 1] ?? specificCats[0] ?? 171482;
    const catInfo = catIndex.get(primaryCatId);
    const deptId = catInfo?.deptId ?? specificCats[0] ?? 171482;
    const deptInfo = catIndex.get(deptId);

    const brandId = p.brand_id ? Number(p.brand_id) : null;
    const brandName = brandId ? brandMap.get(brandId) || null : null;
    const collectionKey = classifyCollection(specificCats, p.name, brandName);
    const stock = typeof p.stock === "number" ? p.stock : Number(p.stock || 0);

    return {
      id: Number(p.id),
      slug: slugify(p.name, p.id),
      name: String(p.name || "").trim(),
      sku: String(p.sku || `HM-${p.id}`).trim(),
      categoryId: primaryCatId,
      categoryIds: specificCats.length > 0 ? specificCats : [primaryCatId],
      departmentId: deptId,
      departmentName: deptInfo?.name || catInfo?.name || "Гэрийн чимэглэл & тавилга",
      categoryName: catInfo?.name || "Гэрийн чимэглэл & тавилга",
      brandId,
      brandName,
      collectionKey,
      dimensions: inferDimensions(p.name, shortDescription),
      price,
      salePrice,
      discountPercent,
      stock: Number.isFinite(stock) ? stock : 0,
      currency: "MNT",
      images,
      shortDescription,
      description,
      options: parseOptions(p.options),
      isFeatured: Boolean(p.featured),
      isOnSale: salePrice !== null,
      createdAt: p.created_at || new Date().toISOString(),
      updatedAt: p.updated_at || new Date().toISOString(),
    };
  });

  // Build brands array with live product counts & cover images
  const brands = rawBrands.map((b) => {
    const id = Number(b.id);
    const name = String(b.name || "").trim();
    const matched = products.filter((p) => p.brandId === id && p.images.length > 0);
    const meta = BRAND_DESCRIPTIONS[name] || {
      origin: "Олон улсын брэнд",
      taglineMn: "Home&more албан ёсны коллекц",
      accent: "#2B1C5A",
    };
    return {
      id,
      slug: slugify(name, id),
      name,
      logo: b.image || null,
      origin: meta.origin,
      taglineMn: meta.taglineMn,
      accent: meta.accent,
      productCount: products.filter((p) => p.brandId === id).length,
      previewImages: matched.slice(0, 4).map((p) => p.images[0]),
    };
  });

  // Curate standout art-gallery bestsellers (Kersten sculptural vases + Bloomingville + Lodge + ORCA + EKO)
  const featuredIds = products.filter((p) => p.isFeatured && p.images.length > 0).map((p) => p.id);
  const bloomingvillePicks = products
    .filter((p) => p.brandName === "Bloomingville" && p.images.length > 0)
    .slice(0, 4)
    .map((p) => p.id);
  const lodgePicks = products
    .filter((p) => p.brandName === "Lodge cast iron" && p.images.length > 0)
    .slice(0, 2)
    .map((p) => p.id);
  const ekoPicks = products
    .filter((p) => p.brandName === "EKO brand" && p.images.length > 0)
    .slice(0, 2)
    .map((p) => p.id);
  const bestsellerIds = [
    ...new Set([...featuredIds.slice(0, 8), ...bloomingvillePicks, ...lodgePicks, ...ekoPicks]),
  ];

  const deliveryOpt = shop.delivery_options?.[0];
  const deliveryFeeMnt = Math.round(Number(deliveryOpt?.delivery_price || 11000));
  const bankInfo = Array.isArray(shop.qpay2_bank) && shop.qpay2_bank[0] ? shop.qpay2_bank[0] : null;

  const stories = [];
  if (postRes?.data?.title) {
    stories.push({
      id: Number(postRes.data.id),
      title: String(postRes.data.title).trim(),
      body: cleanHtmlToText(postRes.data.body || ""),
      image: postRes.data.image || null,
      createdAt: postRes.data.created_at || new Date().toISOString(),
    });
  }

  const catalog = {
    importedAt: new Date().toISOString(),
    sourceDomain: DOMAIN,
    sourceShopId: SHOP_ID,
    shop: {
      name: String(shop.name || "Home&more").trim(),
      taglineEn: "LIFE MADE EASY",
      taglineMn: "Амьдрал илүү хялбар боллоо · Европ декор, Скандинав сав суулга & Гэр ахуйн галерей",
      description: String(shop.description || "Амьдрал илүү хялбар боллоо.").trim(),
      logo: "/images/homemore-logo.png",
      remoteLogo: shop.logo || null,
      phone: String(shop.phone || "77772121").trim(),
      email: String(shop.email || "hm.operations@hunnumall.mn").trim(),
      address: String(
        shop.address || "ХУД-24 хороо, Яармаг наадамчдын гудамж, Хүннү Шоппинг Молл, F1-давхар"
      ).trim(),
      showrooms: [
        {
          id: "hunnu-mall",
          name: "Хүннү Шоппинг Молл · F1 давхар",
          address: "ХУД, 24-р хороо, Яармаг, Наадамчдын гудамж, Хүннү Шоппинг Молл, F1 давхар",
          hours: "Өдөр бүр 10:00 – 21:00",
          phone: "77772121",
        },
      ],
      facebookUrl: shop.facebook_url || "https://www.facebook.com/homemoremongolia",
      instagramUrl: shop.instagram_url || "https://www.instagram.com/homemoremongolia/",
      youtubeChannelUrl: `https://www.youtube.com/channel/${YOUTUBE_CHANNEL_ID}`,
      paymentPolicy: String(
        shop.payment_rule ||
          "Таны сонгосон бараа бүтээгдэхүүн дээр хүргэлтийн мөнгө автоматаар нэмэгдэж бодогдоно. Захиалсан бараа хүргэгдэх үед НӨАТ-ийн баримт хамт хүргэгдэнэ."
      ).trim(),
      deliveryPolicy: String(
        shop.delivery_rule || "Хүргэлтийн үнэ — 11,000₮. Таны захиалгыг ажлын 1–3 өдөрт хүргэнэ."
      ).trim(),
      termsOfService: String(shop.terms_of_service || "").trim(),
      deliveryFeeMnt,
      hasQpayReference: Boolean(shop.has_qpay),
      bankTransfer: bankInfo
        ? {
            bankName: "Хаан Банк",
            bankCode: String(bankInfo.account_bank_code || "050000"),
            accountNumber: String(bankInfo.account_number || "5003915179"),
            accountName: String(bankInfo.account_name || "ХҮННҮ МОЛЛ ХХК"),
          }
        : {
            bankName: "Хаан Банк",
            bankCode: "050000",
            accountNumber: "5003915179",
            accountName: "ХҮННҮ МОЛЛ ХХК",
          },
    },
    categories,
    brands,
    videos,
    stories,
    bestsellerIds,
    products,
  };

  const outPath = path.join(process.cwd(), "src", "data", "catalog.json");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(catalog, null, 2), "utf8");

  const missingImages = products.filter((p) => p.images.length === 0).length;
  console.log(
    `[import] Saved ${products.length} products, ${categories.length} departments, ${brands.length} brands, ${videos.length} official videos (missingImages=${missingImages}) -> ${outPath}`
  );
}

run().catch((err) => {
  console.error("[import] FAILED:", err);
  process.exit(1);
});
