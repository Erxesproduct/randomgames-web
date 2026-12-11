export type VibeKey = "couples" | "friends" | "adults" | "board" | "party";

export interface CategoryItem {
  id: number;
  name: string;
  image: string | null;
  isFeatured: boolean;
}

export interface ProductOption {
  name: string;
  values: string[];
}

export interface JournalArticle {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  image: string | null;
  author: string;
  createdAt: string;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  sku: string;
  categoryId: number;
  categoryIds: number[];
  categoryName: string;
  categoryNames: string[];
  vibeKey: VibeKey;
  playersLabel: string;
  durationLabel: string;
  difficultyLabel: string;
  rulesHighlights: string[];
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

export interface ShopMeta {
  name: string;
  fullName: string;
  taglineMn: string;
  logo: string;
  remoteLogo: string | null;
  phone: string;
  email: string;
  address: string;
  facebookUrl: string;
  instagramUrl: string;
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
  categories: CategoryItem[];
  articles: JournalArticle[];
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
}

export type DeliveryZoneCode = "ub_standard" | "countryside_dragon" | "pickup_khan_uul";
export type PaymentMethodCode = "qpay" | "bank_transfer";
export type EbarimtType = "individual" | "organization";
export type OrderStatusCode =
  | "pending_payment"
  | "payment_verified"
  | "packing"
  | "dispatched"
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
