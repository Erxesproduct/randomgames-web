import fs from "node:fs";
import path from "node:path";
import sanitizeHtml from "sanitize-html";

const SHOP_ID = 12167;
const DOMAIN = "randomgames.zochil.shop";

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
  return `${base || "game"}-${id}`;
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

// Curated game-night specs matching Random Games' real products
const GAME_SPECS = {
  588497: {
    playersLabel: "2 тоглогч",
    durationLabel: "5–10 мин",
    difficultyLabel: "Хурд & Рефлекс",
    vibeKey: "couples",
    taglineMn: "Модон хөлөг дээрх аянга шиг хурдан шайбны тулаан — хосууд ба найзуудын хамгийн эрэлттэй дуэль.",
    rulesHighlights: [
      "Тоглогч бүр 5 шайбтай эхэлж, уян утсаар харваж голын нүхээр эсрэг тал руу оруулна.",
      "Өөрийн талд нэг ч шайбгүй үлдээсэн эхний тоглогч ялагч болно.",
      "Натурал модон хийцтэй, ширээн дээр шууд дэлгээд 30 секундэд тоглож эхэлнэ.",
    ],
  },
  569416: {
    playersLabel: "2–4 тоглогч",
    durationLabel: "10–15 мин",
    difficultyLabel: "Оюун ухаан & Стратеги",
    vibeKey: "board",
    taglineMn: "Соронзон бөмбөлөгтэй хурцадмал стратеги тоглоом — нэг л буруу нүүдэл хийвэл бүх соронз татагдана.",
    rulesHighlights: [
      "Соронзон бөмбөлөгүүдээ ээлжлэн талбай дээр байрлуулна.",
      "Хэрэв таны тавьсан соронз бусадтай наалдвал наалдсан бүгдийг гар дээрээ буцаан авна.",
      "Гар дахь бүх соронзоо хамгийн түрүүнд дуусгасан нь хожно.",
    ],
  },
  569314: {
    playersLabel: "2–6 тоглогч",
    durationLabel: "15–30 мин",
    difficultyLabel: "Идэвхтэй & Party",
    vibeKey: "couples",
    taglineMn: "Тэнцвэр, уян хатан чанар, тасралтгүй инээдийг авчрах сонгодог party хөлөгт тоглоом.",
    rulesHighlights: [
      "Хүрд эргүүлж заасан өнгийн дугуй дээр гар эсвэл хөлөө тавина.",
      "Тохой болон өвдгөөрөө шаланд хүрсэн тоглогч хасагдана.",
      "Хамгийн сүүлд тэнцвэрээ хадгалж үлдсэн тоглогч ялна.",
    ],
  },
  587098: {
    playersLabel: "2 тоглогч",
    durationLabel: "10–15 мин",
    difficultyLabel: "Дуэль & Спорт",
    vibeKey: "friends",
    taglineMn: "Ширээний мини хөлбөмбөгийн тулаан — найзууд болон хосуудын онооны өрсөлдөөнд төгс.",
    rulesHighlights: [
      "Хоёр талын удирдлагын хөшүүргээр бөмбөгөө эсрэг хаалга руу цохино.",
      "Оноо тоологчтой тул богино тэмцээн зохиоход хамгийн тохиромжтой.",
      "Зөөвөрлөхөд авсаархан, гэрийн үдэшлэг болон амралтын өдрүүдэд шууд бэлэн.",
    ],
  },
  569422: {
    playersLabel: "2–4 тоглогч",
    durationLabel: "20–40 мин",
    difficultyLabel: "Хөлөгт сонгодог",
    vibeKey: "board",
    taglineMn: "Аз, тактик хосолсон «Нисдэг шатар» — хаалга дамжиж, өрсөлдөгчөө буулган ялалтад хүрнэ.",
    rulesHighlights: [
      "Шоо хаяж өөрийн өнгийн онгоцуудаа замаар урагшлуулна.",
      "Ижил өнгийн нүдэн дээр буувал дараагийн өнгө рүү шууд үсэрч ниснэ.",
      "Бүх 4 онгоцоо барианд хамгийн түрүүнд оруулсан тоглогч ялна.",
    ],
  },
  569407: {
    playersLabel: "4–10+ тоглогч",
    durationLabel: "15–30 мин",
    difficultyLabel: "Том үдэшлэг & TikTok Hit",
    vibeKey: "party",
    taglineMn: "Нүдээ боогоод дуугардаг тахиа хайж тулалдах 8ш чикен, шүгэл, нүдний хаалт, алхтай иж бүрдэл.",
    rulesHighlights: [
      "8 ширхэг шар дуугардаг тахиа, шүгэл, нүдний хаалт, зөөлөн алх бүгд багтсан.",
      "Төрсөн өдөр, оффисын үдэшлэг, шинэ жил, найзуудын цугларалтад гал асаана.",
      "TikTok болон сошиал дээр хамгийн их хандалт авсан багийн тоглоом.",
    ],
  },
  569403: {
    playersLabel: "2–10 тоглогч",
    durationLabel: "15–25 мин",
    difficultyLabel: "Карт & Стратеги",
    vibeKey: "friends",
    taglineMn: "Хэзээ ч уйддаггүй дэлхийн №1 картын тоглоом — +4 картаар найзуудынхаа төлөвлөгөөг нураа!",
    rulesHighlights: [
      "Ижил өнгө эсвэл ижил тоотой картаа гаргаж гар дахь картаа дуусгана.",
      "Skip, Reverse, +2, Wild +4 картуудаар эргэлтийг гэнэт өөрчилнө.",
      "Сүүлийн 1 карт үлдэхэд «UNO!» гэж хэлэхээ мартвал 2 карт нэмж авна.",
    ],
  },
  569307: {
    playersLabel: "2–4 тоглогч",
    durationLabel: "10–20 мин",
    difficultyLabel: "Насанд хүрэгчид & Lounge",
    vibeKey: "adults",
    taglineMn: "Ширээний модон бөгж өлгөгч тулаан — лоунж, бар болон хосуудын оройн хамгийн донтуулдаг тоглоом.",
    rulesHighlights: [
      "Тоглогч бүр өөрийн талын дэгээнд бөгжөө савлуулж өлгөнө.",
      "Бөгж өлгөх бүрт модон тэмдэглэгээг эсрэг тоглогч руу 1 алхам шилжүүлнэ.",
      "Эсрэг талын төгсгөлд тэмдэглэгээг гаргасан тоглогч ялагч болно.",
    ],
  },
  569235: {
    playersLabel: "2–8 тоглогч",
    durationLabel: "15–30 мин",
    difficultyLabel: "Төвлөрөл & Тэнцвэр",
    vibeKey: "friends",
    taglineMn: "Тоотой модон блок ба хос шоотой Jenga — гар чичрүүлэм хурцадмал мөч бүрийг найзуудтайгаа хуваалц.",
    rulesHighlights: [
      "Шоо хаяж гарсан тоотой модон блокийг нэг гараараа болгоомжтой сугалж дээр нь давхарлана.",
      "Цамхаг нурах тусам амьсгаа дарам сонирхолтой болдог сонгодог тоглоом.",
      "Тоотой 54ш модон блок болон хос шоо дагалдана.",
    ],
  },
};

function mapVibeKey(product) {
  if (GAME_SPECS[product.id]) return GAME_SPECS[product.id].vibeKey;
  const ids = new Set(product.categoryIds);
  if (ids.has(79872)) return "adults";
  if (ids.has(79874)) return "board";
  if (ids.has(79868)) return "couples";
  return "friends";
}

async function run() {
  console.log(`[import] Fetching Random Games (${DOMAIN}, shop #${SHOP_ID})...`);
  const [shopRes, prodRes, postsListRes] = await Promise.all([
    fetch(`https://api.zochil.io/v3/storefront/shops/by-domain/${DOMAIN}`, {
      signal: AbortSignal.timeout(20000),
    }).then((r) => r.json()),
    fetch(`https://api.zochil.io/v3/storefront/products/by-shop/${SHOP_ID}?page=1&limit=100`, {
      signal: AbortSignal.timeout(20000),
    }).then((r) => r.json()),
    fetch(`https://api.zochil.io/v3/storefront/posts/${SHOP_ID}`, {
      signal: AbortSignal.timeout(15000),
    })
      .then((r) => r.json())
      .catch(() => ({ data: [] })),
  ]);

  const shop = shopRes?.data?.shop;
  if (!shop) throw new Error("Failed to load randomgames.zochil.shop metadata");

  const categories = (shopRes?.data?.categories || [])
    .filter((c) => !c.status || c.status === "enabled")
    .map((c) => ({
      id: Number(c.id),
      name: String(c.name || "").trim().replace(/^X/, "Х"),
      image: c.image || null,
      isFeatured: Boolean(c.is_featured),
    }));

  const catNameMap = new Map(categories.map((c) => [c.id, c.name]));
  const rawProducts = Array.isArray(prodRes?.data) ? prodRes.data : [];

  const products = rawProducts.map((p) => {
    const id = Number(p.id);
    const price = Math.round(Number(p.price || 0));
    const rawSale = p.sale_price ?? p.sale_discount_price ?? p.sale_campaign_price ?? null;
    const salePrice =
      rawSale !== null && Number(rawSale) > 0 && Number(rawSale) < price
        ? Math.round(Number(rawSale))
        : null;
    const discountPercent =
      salePrice !== null ? Math.round(((price - salePrice) / price) * 100) : null;

    const images = parseImages(p.images);
    const categoryIds =
      Array.isArray(p.category_ids) && p.category_ids.length > 0
        ? p.category_ids.map(Number).filter((x) => x > 0)
        : p.category_id
          ? [Number(p.category_id)]
          : [79870];

    const primaryCatId = categoryIds[0] ?? 79870;
    const specs = GAME_SPECS[id];
    const rawShort = cleanHtmlToText(p.short_description || "");
    const rawDesc = cleanHtmlToText(p.description || "");

    const prod = {
      id,
      slug: slugify(p.name, id),
      name: String(p.name || "").trim(),
      sku: String(p.sku || `RG-${id}`).trim(),
      categoryId: primaryCatId,
      categoryIds,
      categoryName: catNameMap.get(primaryCatId) || "Найзуудын тоглоом",
      categoryNames: categoryIds.map((cid) => catNameMap.get(cid)).filter(Boolean),
      vibeKey: specs?.vibeKey || "friends",
      playersLabel: specs?.playersLabel || "2–6 тоглогч",
      durationLabel: specs?.durationLabel || "15–25 мин",
      difficultyLabel: specs?.difficultyLabel || "Олуулаа & Зугаатай",
      rulesHighlights: specs?.rulesHighlights || [],
      price,
      salePrice,
      discountPercent,
      stock: typeof p.stock === "number" ? p.stock : Number(p.stock || 5),
      currency: "MNT",
      images,
      shortDescription: rawShort || specs?.taglineMn || "",
      description: rawDesc || rawShort || specs?.taglineMn || "",
      options: parseOptions(p.options),
      isFeatured: Boolean(p.featured) || [588497, 569416, 569307, 569407].includes(id),
      isOnSale: salePrice !== null,
      createdAt: p.created_at || new Date().toISOString(),
      updatedAt: p.updated_at || new Date().toISOString(),
    };
    prod.vibeKey = mapVibeKey(prod);
    return prod;
  });

  // Fetch full blog posts
  const rawPostList = Array.isArray(postsListRes?.data) ? postsListRes.data : [];
  const articles = [];
  for (const item of rawPostList) {
    try {
      const detail = await fetch(
        `https://api.zochil.io/v3/storefront/posts/${SHOP_ID}/${item.id}`,
        { signal: AbortSignal.timeout(15000) }
      ).then((r) => r.json());
      const d = detail?.data || item;
      const bodyText = cleanHtmlToText(d.body || "");
      articles.push({
        id: Number(d.id),
        slug: slugify(d.title, d.id),
        title: String(d.title || "").trim(),
        excerpt: bodyText.split("\n")[0]?.slice(0, 220) || "",
        body: bodyText,
        image: d.image || null,
        author: String(item.author || "Random Games").trim(),
        createdAt: d.created_at || new Date().toISOString(),
      });
    } catch {
      // ignore failed article fetch
    }
  }

  const bankInfo = Array.isArray(shop.qpay2_bank) && shop.qpay2_bank[0] ? shop.qpay2_bank[0] : null;
  const ubOpt = (shop.delivery_options || []).find((d) =>
    String(d.delivery_title || "").toLowerCase().includes("улаанбаатар")
  );
  const deliveryFeeMnt = Math.round(Number(ubOpt?.delivery_price || 7000));

  const catalog = {
    importedAt: new Date().toISOString(),
    sourceDomain: DOMAIN,
    sourceShopId: SHOP_ID,
    shop: {
      name: "Random Games",
      fullName: String(shop.name || "Random games тоглоомын дэлгүүр").trim(),
      taglineMn: String(
        shop.description || "Зугаатай сонирхолтой олуулаа тоглох боломжтой тоглоомуудыг борлуулна"
      ).trim(),
      logo: "/images/randomgames-logo.png",
      remoteLogo: shop.logo || null,
      phone: String(shop.phone || "89117595").trim(),
      email: String(shop.email || "tumennast1984@gmail.com").trim(),
      address: String(shop.address || "УБ хот, Хан-Уул дүүрэг").trim(),
      facebookUrl:
        shop.facebook_url || "https://www.facebook.com/profile.php?id=61567144302264",
      instagramUrl: shop.instagram_url || "https://www.instagram.com/randomgames.mn/",
      paymentPolicy: String(shop.payment_rule || "").trim(),
      deliveryPolicy: String(shop.delivery_rule || "").trim(),
      termsOfService: String(shop.terms_of_service || "").trim(),
      deliveryFeeMnt,
      hasQpayReference: Boolean(shop.has_qpay),
      bankTransfer: bankInfo
        ? {
            bankName: "Хаан Банк",
            bankCode: String(bankInfo.account_bank_code || "050000"),
            accountNumber: String(bankInfo.account_number || "5301758365"),
            accountName: String(bankInfo.account_name || "Норовсамбуу Түмэннаст"),
          }
        : {
            bankName: "Хаан Банк",
            bankCode: "050000",
            accountNumber: "5301758365",
            accountName: "Норовсамбуу Түмэннаст",
          },
    },
    categories,
    articles,
    products,
  };

  const outPath = path.join(process.cwd(), "src", "data", "catalog.json");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(catalog, null, 2), "utf8");

  const missingImages = products.filter((p) => p.images.length === 0).length;
  console.log(
    `[import] Saved ${products.length} games, ${categories.length} categories, ${articles.length} journal articles (missingImages=${missingImages}) -> ${outPath}`
  );
}

run().catch((err) => {
  console.error("[import] FAILED:", err);
  process.exit(1);
});
