export const WHATSAPP_NUMBER = "6281234567890";

/**
 * Generates a safely URL-encoded pre-filled WhatsApp order link.
 */
export function buildWhatsAppOrderUrl(itemName?: string, price?: string): string {
  const baseMessage = itemName
    ? `Hi Atelier Bun! I'd like to order *${itemName}*${price ? ` (${price})` : ""}. Please let me know availability and delivery details!`
    : "Hi Atelier Bun! I'd like to place an order. Could you help me?";

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(baseMessage)}`;
}
