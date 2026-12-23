import { toIndianMobile } from './phone';

/** Opens a WhatsApp chat with the text filled in. Null when the number is not an Indian mobile. */
export function toWhatsAppLink(phone: string, text: string): string | null {
  const mobile = toIndianMobile(phone);
  return mobile && `https://wa.me/${mobile.slice(1)}?text=${encodeURIComponent(text)}`;
}
