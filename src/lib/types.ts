export type CollectionKey =
  | "majolica-decor"
  | "tableware"
  | "kitchen-cookware"
  | "outdoor-living"
  | "bath-storage"
  | "smart-tools"
  | "bedding-kids";

export interface CategoryNode {
  id: number;
  name: string;
  parentId: number | null;
  level: number;
  image: string | null;
  isFeatured: boolean;
  children: CategoryNode[];
}

export interface ProductOption {
  name: string;
  values: string[];
}

export interface BrandItem {
  id: number;
  slug: string;
  name: string;
  logo: string | null;
  origin: string;
  taglineMn: string;
  accent: string;
  productCount: number;
  previewImages: string[];
}

export interface OfficialVideo {
  id: string;
  title: string;
  fullTitle: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  youtubeUrl: string;
  embedUrl: string;
  collectionKey: CollectionKey;
  isFlagship: boolean;
}

export interface EditorialStory {
  id: number;
  title: string;
  body: string;
  image: string | null;
  createdAt: string;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  sku: string;
  categoryId: number;
  categoryIds: number[];
  departmentId: number;
  departmentName: string;
  categoryName: string;
  brandId: number | null;
  brandName: string | null;
  collectionKey: CollectionKey;
  dimensions: string | null;
  price: number;
  salePrice: number | null;
  discountPercent: number | null;
  stock: number;
  currency: "MNT";
  images: string[];
  shortDescription: string;
  description: string;
  options: ProductOption[];
  isFeatured: boolean;
  isOnSale: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ShowroomInfo {
  id: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
}

export interface ShopMeta {
  name: string;
  taglineEn: string;
  taglineMn: string;
  description: string;
  logo: string;
  remoteLogo: string | null;
  phone: string;
  email: string;
  address: string;
  showrooms: ShowroomInfo[];
  facebookUrl: string;
  instagramUrl: string;
  youtubeChannelUrl: string;
  paymentPolicy: string;
  deliveryPolicy: string;
  termsOfService: string;
  deliveryFeeMnt: number;
  hasQpayReference: boolean;
  bankTransfer: {
    bankName: string;
    bankCode: string;
    accountNumber: string;
    accountName: string;
  };
}

export interface CatalogData {
  importedAt: string;
  sourceDomain: string;
  sourceShopId: number;
  shop: ShopMeta;
  categories: CategoryNode[];
  brands: BrandItem[];
  videos: OfficialVideo[];
  stories: EditorialStory[];
  bestsellerIds: number[];
  products: Product[];
}

export interface CartItem {
  productId: number;
  slug: string;
  name: string;
  sku: string;
  image: string;
  unitPrice: number;
  originalPrice: number;
  quantity: number;
  selectedOption?: string;
  categoryName: string;
  brandName?: string | null;
}

export type DeliveryZoneCode = "ub_standard" | "ub_express" | "countryside_cargo" | "pickup_hunnu_mall";
export type PaymentMethodCode = "qpay" | "bank_transfer";
export type EbarimtType = "individual" | "organization";
export type OrderStatusCode =
  | "pending_payment"
  | "payment_verified"
  | "preparing"
  | "packed_at_hunnu"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export interface QPayBankLink {
  name: string;
  description: string;
  link: string;
}

export interface QPayInvoicePreview {
  invoiceId: string;
  mode: "live" | "architecture_preview";
  merchantInvoiceCode: string;
  amountMnt: number;
  qrText: string;
  qrImageUrl: string | null;
  deepLinks: QPayBankLink[];
  status: "pending" | "paid" | "expired";
  createdAt: string;
}

export interface EbarimtReceiptPreview {
  receiptId: string;
  mode: "live" | "architecture_preview";
  type: EbarimtType;
  companyRegister?: string;
  companyName?: string;
  ddtd: string;
  lotteryNumber: string | null;
  qrData: string;
  totalAmountMnt: number;
  vatAmountMnt: number;
  issuedAt: string;
  status: "issued" | "pending_posapi_config";
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  status: OrderStatusCode;
  customer: {
    fullName: string;
    phone: string;
    email: string;
    city: string;
    district: string;
    addressLine: string;
    notes?: string;
  };
  items: CartItem[];
  subtotalMnt: number;
  deliveryZone: DeliveryZoneCode;
  deliveryZoneLabel: string;
  deliveryFeeMnt: number;
  freeDeliveryApplied: boolean;
  totalMnt: number;
  paymentMethod: PaymentMethodCode;
  qpayInvoice?: QPayInvoicePreview;
  ebarimt: EbarimtReceiptPreview;
}
