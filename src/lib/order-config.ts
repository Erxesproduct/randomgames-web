import type { DeliveryZoneCode, OrderStatusCode } from "@/lib/types";

export const FREE_DELIVERY_THRESHOLD_MNT = 100000;

export interface DeliveryZoneConfig {
  code: DeliveryZoneCode;
  nameMn: string;
  baseFeeMnt: number;
  estimatedTimeMn: string;
  coverageMn: string;
  districts: string[];
}

/**
 * Verified from randomgames.zochil.shop (Zochil shop #12167):
 * - UB standard delivery: 7,000 MNT (24–48 hours; up to 3 days during heavy traffic)
 * - Free UB standard delivery >= 100,000 MNT
 * - Countryside delivery: 7,000 MNT (drop-off to regional bus at Dragon Center)
 * - Khan-Uul pickup: 0 MNT
 */
export const DELIVERY_ZONES: DeliveryZoneConfig[] = [
  {
    code: "ub_standard",
    nameMn: "Улаанбаатар хот (Хүргэлт)",
    baseFeeMnt: 7000,
    estimatedTimeMn: "Төлбөр баталгаажсанаас 24–48 цагт хүргэгдэнэ",
    coverageMn:
      "Улаанбаатар хот дотор бүх дүүрэгт хүргэнэ. 100,000₮-с дээш захиалгад ҮНЭГҮЙ.",
    districts: [
      "Хан-Уул дүүрэг",
      "Сүхбаатар дүүрэг",
      "Чингэлтэй дүүрэг",
      "Баянзүрх дүүрэг",
      "Баянгол дүүрэг",
      "Сонгинохайрхан дүүрэг",
    ],
  },
  {
    code: "countryside_dragon",
    nameMn: "Орон нутаг (Драгон төвөөс автобусанд ачуулах)",
    baseFeeMnt: 7000,
    estimatedTimeMn: "24–48 цагийн дотор Драгон төвөөс орон нутгийн автобусанд ачуулна",
    coverageMn:
      "Драгон төвөөс орон нутгийн автобусанд ачуулна. Автобусны төлбөрийг хүлээн авахдаа өөрөө төлнө.",
    districts: [
      "Дархан-Уул",
      "Орхон (Эрдэнэт)",
      "Өмнөговь",
      "Дорнод",
      "Хөвсгөл",
      "Бусад аймаг",
    ],
  },
  {
    code: "pickup_khan_uul",
    nameMn: "Хан-Уул дүүргээс өөрөө авах",
    baseFeeMnt: 0,
    estimatedTimeMn: "Утас 8911-7595-аар цаг тохирон авах боломжтой",
    coverageMn: "УБ хот, Хан-Уул дүүрэг — хүргэлтийн төлбөргүй (0₮) очиж авах.",
    districts: ["Хан-Уул дүүрэг (Random Games)"],
  },
];

export function getDeliveryZone(code: DeliveryZoneCode): DeliveryZoneConfig {
  return DELIVERY_ZONES.find((z) => z.code === code) ?? DELIVERY_ZONES[0];
}

export function calculateDeliveryFee(
  zoneCode: DeliveryZoneCode,
  subtotalMnt: number
): {
  feeMnt: number;
  freeDeliveryApplied: boolean;
} {
  const zone = getDeliveryZone(zoneCode);
  if (zone.baseFeeMnt === 0) {
    return { feeMnt: 0, freeDeliveryApplied: true };
  }
  if (zoneCode === "ub_standard" && subtotalMnt >= FREE_DELIVERY_THRESHOLD_MNT) {
    return { feeMnt: 0, freeDeliveryApplied: true };
  }
  return { feeMnt: zone.baseFeeMnt, freeDeliveryApplied: false };
}

export interface OrderStatusMeta {
  code: OrderStatusCode;
  stepIndex: number;
  labelMn: string;
  descriptionMn: string;
}

export const ORDER_STATUS_FLOW: OrderStatusMeta[] = [
  {
    code: "pending_payment",
    stepIndex: 1,
    labelMn: "Төлбөр хүлээгдэж буй",
    descriptionMn: "Бүтээгдэхүүн + хүргэлтийн төлбөр 100% төлөгдсөнөөр захиалга баталгаажна.",
  },
  {
    code: "payment_verified",
    stepIndex: 2,
    labelMn: "Төлбөр баталгаажсан",
    descriptionMn: "Төлбөр амжилттай баталгаажлаа.",
  },
  {
    code: "packing",
    stepIndex: 3,
    labelMn: "Тоглоом бэлтгэж савлаж буй",
    descriptionMn: "Таны сонгосон тоглоомуудын иж бүрдлийг шалган савлаж байна.",
  },
  {
    code: "dispatched",
    stepIndex: 4,
    labelMn: "Хүргэлтэд шилжүүлсэн",
    descriptionMn: "УБ хүргэлт эсвэл Драгон төвийн орон нутгийн унаанд шилжүүлсэн.",
  },
  {
    code: "out_for_delivery",
    stepIndex: 5,
    labelMn: "Хүргэлт замдаа яваа",
    descriptionMn: "Хүргэлт хийх үед утсаа нээлттэй байлгаж хаяг дээрээ байгаарай.",
  },
  {
    code: "delivered",
    stepIndex: 6,
    labelMn: "Хүргэгдсэн",
    descriptionMn: "Захиалга амжилттай хүрлээ. Хөгжилтэй тоглоорой!",
  },
  {
    code: "cancelled",
    stepIndex: 0,
    labelMn: "Цуцлагдсан",
    descriptionMn: "Захиалга цуцлагдсан.",
  },
];

export function getOrderStatusMeta(code: OrderStatusCode): OrderStatusMeta {
  return ORDER_STATUS_FLOW.find((s) => s.code === code) ?? ORDER_STATUS_FLOW[0];
}

export function generateOrderNumber(): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  return `RG-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
}
