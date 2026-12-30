import type { Settings } from "./types";

type Contact = Pick<Settings, "whatsapp" | "whatsapp_message">;

export function whatsappLink(contact: Contact, message?: string) {
  const digits = contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message ?? contact.whatsapp_message)}`;
}

export const projectMessage = (title: string) =>
  `Hello Anchored Walls Interiors, I came across "${title}" on your website and would like to discuss an interior design project.`;

/** +2348036116998 becomes 0803 611 6998, the way it is dialled in Nigeria. Other numbers are shown as typed. */
export function formatPhone(phone: string) {
  const match = phone.replace(/[^\d+]/g, "").match(/^\+234(\d{3})(\d{3})(\d{4})$/);
  return match ? `0${match[1]} ${match[2]} ${match[3]}` : phone;
}
