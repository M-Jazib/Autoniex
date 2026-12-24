export const CONTACT_EMAIL = 'info@autoniex.com';
export const PHONE_DISPLAY = '+1 (415) 890-5214';
export const PHONE_HREF = 'tel:+14158905214';
export const WHATSAPP_HREF = 'https://wa.me/14158905214';
export const LOCATIONS_TEXT = 'San Francisco, CA · London, UK — Remote-first team';

/**
 * Returns true only when a real booking link (Calendly / Cal.com / etc.)
 * has been configured — ignores empty strings, placeholder text, or bare roots.
 */
export function hasValidBookingUrl(url?: string): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.includes('[') || trimmed.includes('PASTE')) return false;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    const path = parsed.pathname.replace(/\/+$/, '');
    // Ignore bare placeholder roots like "https://calendly.com" or "https://cal.com"
    if ((host === 'calendly.com' || host === 'www.calendly.com' || host === 'cal.com' || host === 'www.cal.com') && path === '') {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}
