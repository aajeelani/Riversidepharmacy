/** Turn a display phone number into a tel: link (strips spaces and brackets). */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[\s()-]/g, '')}`;
}
