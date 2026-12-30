import { site } from "./site";

/** Build a click-to-chat link with a prefilled message. */
export function whatsappLink(message = `Hi ${site.name}, I'd like to know more about your furniture.`) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Link to chat with a customer (used in the owner's notification email). */
export function whatsappToCustomer(phone: string, message: string) {
  let digits = phone.replace(/\D/g, "");
  if (digits.length === 10) digits = `91${digits}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
