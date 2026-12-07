import { SHOP } from "./shop";

/** WhatsApp chat with the shop, optionally with a pre-filled message. Orders are agreed there. */
export const waLink = (text?: string) => `https://wa.me/${SHOP.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
