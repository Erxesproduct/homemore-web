import rawCatalog from "@/data/catalog.json";
import type {
  BrandItem,
  CatalogData,
  CategoryNode,
  CollectionKey,
  EditorialStory,
  OfficialVideo,
  Product,
  ShopMeta,
} from "@/lib/types";

export const catalog = rawCatalog as unknown as CatalogData;

export function getShopMeta(): ShopMeta {
  return catalog.shop;
}

export function getCategories(): CategoryNode[] {
  return catalog.categories;
}

export function getBrands(): BrandItem[] {
  return catalog.brands;
}

export function getOfficialVideos(): OfficialVideo[] {
  return catalog.videos;
}

export function getStories(): EditorialStory[] {
  return catalog.stories;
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

export function getFeaturedProducts(): Product[] {
  const featured = catalog.products.filter((p) => p.isFeatured && p.images.length > 0);
  return featured.length > 0 ? featured : catalog.products.slice(0, 12);
}

export function getBestsellers(): Product[] {
  const map = new Map(catalog.products.map((p) => [p.id, p]));
  const picked = catalog.bestsellerIds
    .map((id) => map.get(id))
    .filter((p): p is Product => Boolean(p));
  return picked.length >= 8 ? picked : catalog.products.slice(0, 12);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return catalog.products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.brandId === product.brandId || p.collectionKey === product.collectionKey) &&
        p.images.length > 0
    )
    .slice(0, limit);
}

export interface CollectionMeta {
  key: CollectionKey;
  titleMn: string;
  subtitleMn: string;
  eyebrowEn: string;
  accentHex: string;
  surfaceHex: string;
}

export const COLLECTION_META: CollectionMeta[] = [
  {
    key: "majolica-decor",
    titleMn: "Майолика Ваар & Гэрийн Декор",
    subtitleMn: "Kersten B.V. чулуун урлагийн ваар, баримал & Bloomingville тавилга",
    eyebrowEn: "SCULPTURAL OBJECTS",
    accentHex: "#E86F2D",
    surfaceHex: "#FBF1E8",
  },
  {
    key: "tableware",
    titleMn: "Хоол Ширээ & Скандинав Шаазан",
    subtitleMn: "Bloomingville Latina, Bea пааландсан таваг, цай кофены хэрэгсэл",
    eyebrowEn: "TABLEWARE GALLERY",
    accentHex: "#4E7C6B",
    surfaceHex: "#EDF4F1",
  },
  {
    key: "kitchen-cookware",
    titleMn: "Гал Тогоо & Ширмэн Урлал",
    subtitleMn: "129 жилийн түүхт Lodge Cast Iron сав суулга, хоол бэлтгэх хэрэгсэл",
    eyebrowEn: "CULINARY CRAFT",
    accentHex: "#D94F3D",
    surfaceHex: "#FBECE9",
  },
  {
    key: "outdoor-living",
    titleMn: "Гадна Тохижилт & Аялал",
    subtitleMn: "ORCA аяны хөргүүр, Patio Master террасын ширээ сандал & саравч",
    eyebrowEn: "OUTDOOR LIVING",
    accentHex: "#2C7A7B",
    surfaceHex: "#EBF5F5",
  },
  {
    key: "bath-storage",
    titleMn: "Ухаалаг Эмх Цэгц & Ариун Цэвэр",
    subtitleMn: "EKO мэдрэгчтэй хогийн сав, Suncast хадгалах хайрцаг & цэвэрлэгээ",
    eyebrowEn: "SMART ORGANIZATION",
    accentHex: "#2B1C5A",
    surfaceHex: "#F1EEF8",
  },
  {
    key: "smart-tools",
    titleMn: "Сэйф, Дуран & Ухаалаг Багаж",
    subtitleMn: "Barska биометрик сэйф, дуран, мэдрэгчтэй гэрэл & гэрийн багаж",
    eyebrowEn: "PRECISION & SECURITY",
    accentHex: "#B8892D",
    surfaceHex: "#F9F4E6",
  },
];

export function getCollectionMeta(key: CollectionKey): CollectionMeta {
  return COLLECTION_META.find((c) => c.key === key) ?? COLLECTION_META[0];
}

export function getCollectionCount(key: CollectionKey): number {
  return catalog.products.filter((p) => p.collectionKey === key).length;
}

export interface RoomLook {
  id: string;
  titleMn: string;
  subtitleMn: string;
  moodColor: string;
  backdropImage: string;
  descriptionMn: string;
  productIds: number[];
}

export const CURATED_ROOM_LOOKS: RoomLook[] = [
  {
    id: "salon-majolica",
    titleMn: "Зочны Өрөө · Майолика Галерей",
    subtitleMn: "Kersten B.V. & Bloomingville",
    moodColor: "#E86F2D",
    backdropImage: "/images/hero-gallery.jpg",
    descriptionMn:
      "Нарны гэрэл тусах зочны өрөөнд 3D жүрж, хавч, яст мэлхийтэй Нидерланд чулуун ваар болон Скандинав сандлыг хослуулан урлагийн галерей мэт өвөрмөц орчин бүрдүүлээрэй.",
    productIds: [777861, 777856, 777831, 783519],
  },
  {
    id: "nordic-dining",
    titleMn: "Хоолны Ширээ · Скандинав Паалан",
    subtitleMn: "Bloomingville Latina & Bea",
    moodColor: "#4E7C6B",
    backdropImage: "/images/showroom-hunnu.jpg",
    descriptionMn:
      "Гар аргаар пааландсан ногоон-саарал долгионт чулуун таваг, керамик аяга болон өнгөлөг ширээний урлалаар гэр бүлийн оройн зоогийг онцгой болгоно.",
    productIds: [783456, 783506, 783505, 777853],
  },
  {
    id: "culinary-terrace",
    titleMn: "Гал Тогоо & Террас · Амт ба Галын Урлал",
    subtitleMn: "Lodge Cast Iron & ORCA",
    moodColor: "#D94F3D",
    backdropImage: "/images/outdoor-craft.jpg",
    descriptionMn:
      "1896 оноос хойш бүтээгдэж буй АНУ-ын Lodge ширмэн грилл, улаан пааландсан тогоо, ORCA хөргүүрээр амралтын өдрийн хоол бэлтгэлээ дээд түвшинд хүргэнэ.",
    productIds: [573151, 572440, 453660, 896753],
  },
  {
    id: "orderly-sanctuary",
    titleMn: "Эмх Цэгцтэй Гэр · Ухаалаг Шийдэл",
    subtitleMn: "EKO Smart Bins & Suncast",
    moodColor: "#2B1C5A",
    backdropImage: "/images/showroom-hunnu.jpg",
    descriptionMn:
      "Хүрэлцэхгүй мэдрэгчтэй EKO зэвэрдэггүй ган хогийн сав, гал тогооны эмх цэгцийн ангилагч болон бат бөх хадгалах шийдлүүдээр өдөр бүрийг хөнгөвчилнө.",
    productIds: [453597, 879557, 453598, 453593],
  },
];
