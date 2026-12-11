import type { DeliveryZoneCode, OrderStatusCode } from "@/lib/types";

export const FREE_DELIVERY_THRESHOLD_MNT = 500000;

export interface DeliveryZoneConfig {
  code: DeliveryZoneCode;
  nameMn: string;
  baseFeeMnt: number;
  estimatedTimeMn: string;
  coverageMn: string;
  districts: string[];
}

/**
 * Based on homemore.mn (Zochil shop #22240):
 * - UB standard delivery option: 11,000 MNT (1–3 business days)
 * - Free UB standard delivery for orders >= 500,000 MNT
 * - Express same-day UB delivery option: 18,000 MNT
 * - Countryside cargo drop-off: 11,000 MNT
 * - Flagship Showroom Pickup (Hunnu Shopping Mall, F1): 0 MNT
 */
export const DELIVERY_ZONES: DeliveryZoneConfig[] = [
  {
    code: "ub_standard",
    nameMn: "Улаанбаатар хот (Үндсэн хүргэлт)",
    baseFeeMnt: 11000,
    estimatedTimeMn: "Ажлын 1–3 өдөрт хаягаар хүргэнэ",
    coverageMn:
      "Улаанбаатар хотын бүх дүүрэгт хүргэнэ. 500,000₮-с дээш захиалгад ҮНЭГҮЙ.",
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
    code: "ub_express",
    nameMn: "Улаанбаатар хот (Шуурхай хүргэлт)",
    baseFeeMnt: 18000,
    estimatedTimeMn: "Өдөрт нь 4–8 цагийн дотор хүргэнэ",
    coverageMn:
      "Төлбөр баталгаажсан өдөртөө Улаанбаатар хотын төвийн бүсэд шуурхай хүргэнэ.",
    districts: [
      "Хан-Уул дүүрэг",
      "Сүхбаатар дүүрэг",
      "Чингэлтэй дүүрэг",
      "Баянзүрх дүүрэг",
      "Баянгол дүүрэг",
    ],
  },
  {
    code: "countryside_cargo",
    nameMn: "Орон нутаг руу унаанд дайж өгөх",
    baseFeeMnt: 11000,
    estimatedTimeMn: "Төлбөр баталгаажсанаас хойш 24–48 цагт унаанд хүлээлгэн өгнө",
    coverageMn:
      "Орон нутгийн унаа, шуудангийн цэгт найдвартай баглаа боодолтой хүлээлгэн өгнө.",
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
    code: "pickup_hunnu_mall",
    nameMn: "Хүннү Шоппинг Молл · F1 давхар (Өөрөө авах)",
    baseFeeMnt: 0,
    estimatedTimeMn: "Өдөр бүр 10:00 – 21:00 цагийн хооронд бэлэн",
    coverageMn:
      "ХУД-24 хороо, Яармаг Наадамчдын гудамж, Хүннү Шоппинг Молл F1 давхраас үнэгүй авах.",
    districts: ["Хүннү Шоппинг Молл · F1 давхар (Home&more)"],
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
    descriptionMn: "QPay эсвэл дансны шилжүүлэг баталгаажихыг хүлээж байна.",
  },
  {
    code: "payment_verified",
    stepIndex: 2,
    labelMn: "Төлбөр баталгаажсан",
    descriptionMn: "Төлбөр амжилттай баталгаажлаа. НӨАТ-ийн баримт бэлтгэгдэж байна.",
  },
  {
    code: "preparing",
    stepIndex: 3,
    labelMn: "Шалгаж бэлтгэж буй",
    descriptionMn: "Ваар, шаазан, гэр ахуйн бүтээгдэхүүнийг нямбай шалгаж байна.",
  },
  {
    code: "packed_at_hunnu",
    stepIndex: 4,
    labelMn: "Хүннү Молл-д савлагдсан",
    descriptionMn: "Хамгаалалтын баглаа боодолтойгоор хүргэлтэд шилжүүлэхэд бэлэн боллоо.",
  },
  {
    code: "out_for_delivery",
    stepIndex: 5,
    labelMn: "Хүргэлт замдаа яваа",
    descriptionMn: "Хүргэлтийн ажилтан таны хаяг руу гарлаа (утас: 7777-2121).",
  },
  {
    code: "delivered",
    stepIndex: 6,
    labelMn: "Хүргэгдсэн",
    descriptionMn: "Захиалга болон НӨАТ-ийн баримт амжилттай хүрлээ. Баярлалаа!",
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
  return `HM-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
}
