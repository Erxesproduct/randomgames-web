import rawCatalog from "@/data/catalog.json";
import type {
  CatalogData,
  CategoryItem,
  JournalArticle,
  Product,
  ShopMeta,
  VibeKey,
} from "@/lib/types";

export const catalog = rawCatalog as unknown as CatalogData;

export function getShopMeta(): ShopMeta {
  return catalog.shop;
}

export function getCategories(): CategoryItem[] {
  return catalog.categories;
}

export function getArticles(): JournalArticle[] {
  return catalog.articles;
}

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return catalog.articles.find((a) => a.slug === slug);
}

export function getAllProducts(): Product[] {
  return catalog.products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return catalog.products.find((p) => p.slug === slug);
}

export function getProductById(id: number): Product | undefined {
  return catalog.products.find((p) => p.id === id);
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice !== null && product.salePrice < product.price
    ? product.salePrice
    : product.price;
}

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return catalog.products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aMatch = a.categoryIds.some((cid) => product.categoryIds.includes(cid)) ? 1 : 0;
      const bMatch = b.categoryIds.some((cid) => product.categoryIds.includes(cid)) ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, limit);
}

export interface VibeMeta {
  key: VibeKey;
  titleMn: string;
  subtitleMn: string;
  playersMn: string;
  accentHex: string;
  categoryId?: number;
}

export const VIBE_META: VibeMeta[] = [
  {
    key: "couples",
    titleMn: "Хосуудын Болзоо",
    subtitleMn: "Sling Puck, Ring Toss, Twister — 2 хүний хөгжилтэй сорилт",
    playersMn: "2 тоглогч",
    accentHex: "#FF8800",
    categoryId: 79868,
  },
  {
    key: "friends",
    titleMn: "Найзуудын Орой",
    subtitleMn: "Uno, Jenga, Hand Football — утсаа хойш тавьж инээлдэх цуглуулга",
    playersMn: "2–10 тоглогч",
    accentHex: "#9F6BFF",
    categoryId: 79870,
  },
  {
    key: "adults",
    titleMn: "Томчуудын Lounge",
    subtitleMn: "Ring Toss, Sling Puck — үдэшлэг, лоунж ба амралтын оройн өрсөлдөөн",
    playersMn: "2–6 тоглогч",
    accentHex: "#F45D48",
    categoryId: 79872,
  },
  {
    key: "board",
    titleMn: "Хөлөгт & Стратеги",
    subtitleMn: "Magnetic Chess, Flying Chess — оюун ухаан, тактик шалгасан хөлөгтүүд",
    playersMn: "2–4 тоглогч",
    accentHex: "#28A76B",
    categoryId: 79874,
  },
];

export interface GameNightBundle {
  id: string;
  titleMn: string;
  badgeMn: string;
  moodColor: string;
  backdropImage: string;
  descriptionMn: string;
  productIds: number[];
}

export const GAME_NIGHT_BUNDLES: GameNightBundle[] = [
  {
    id: "date-night",
    titleMn: "Хосуудын Болзоо Night",
    badgeMn: "2 Хүний Дуэль",
    moodColor: "#FF8800",
    backdropImage: "/images/tabletop-duel.jpg",
    descriptionMn:
      "Кино үзээд өнгөрдөг энгийн болзоог өөрчил. Sling Puck-ийн хурдан тулаан, Ring Toss-ийн оноо, Magnetic Chess-ийн оюуны сорилт.",
    productIds: [588497, 569307, 569416],
  },
  {
    id: "friday-squad",
    titleMn: "Найзуудын Баасан Гараг",
    badgeMn: "4–10 Хүн · Party",
    moodColor: "#9F6BFF",
    backdropImage: "/images/hero-lounge.jpg",
    descriptionMn:
      "Утас ширээн дээр доошоо харж хэвтэнэ — Uno-гийн +4, Jenga-гийн амьсгаа дарам мөч, Hand Football-ийн гоолын баяр.",
    productIds: [569403, 569235, 587098],
  },
  {
    id: "office-party",
    titleMn: "Төрсөн Өдөр & Оффис Үдэшлэг",
    badgeMn: "Хамгийн их инээд",
    moodColor: "#F45D48",
    backdropImage: "/images/hero-lounge.jpg",
    descriptionMn:
      "Шинэ жил, төрсөн өдөр, багийн цугларалтад гал асаах Screaming Chicken иж бүрдэл, Twister болон Jenga-гийн багц.",
    productIds: [569407, 569314, 569235],
  },
  {
    id: "winter-unplugged",
    titleMn: "Дэлгэцгүй Өвлийн Орой",
    badgeMn: "Хөлөгт & Гэр Бүл",
    moodColor: "#28A76B",
    backdropImage: "/images/tabletop-duel.jpg",
    descriptionMn:
      "Гадаа -30°C хүйтэн үдэш дэлгэцээс хөндийрч, Magnetic Chess, Flying Chess, Jenga-гаар бүгдээрээ хамтдаа тоглоорой.",
    productIds: [569416, 569422, 569235],
  },
];
