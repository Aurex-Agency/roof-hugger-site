// Fixed values only. Never send a name, phone, message, referral or query string.
type AnalyticsWindow = Window & { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void;
  fathom?: { trackEvent: (name: string, payload?: Record<string, unknown>) => void };
};
// Fathom events carry a name only: no payload, so nothing submitted can leak.
function trackFathomEvent(name: string) {
  try { (window as AnalyticsWindow).fathom?.trackEvent(name); } catch { /* Tracking must never break the page. */ }
}
export function trackAcceptedRequest(form: 'home' | 'contact', service: string) {
  if (typeof window === 'undefined' || window.location.hostname !== 'shurdensroofing.com') return;
  const type = service === 'Inspection' ? 'inspection_request' : 'roofing_inquiry';
  try {
    (window as AnalyticsWindow).gtag?.('event', 'generate_lead', {
      form_id: form, lead_type: type, delivery_status: 'webhook_accepted',
      page_location: `https://shurdensroofing.com${form === 'home' ? '/' : '/contact'}`,
    });
  } catch { /* Analytics must never turn a delivered request into a form error. */ }
  trackFathomEvent(type);
}

// Giveaway entries are tracked apart from generate_lead: an entry is not a sales
// request. Fixed values only, never a name, phone or address.
export function trackGiveawayEntry(entryType: 'self' | 'nomination', eventId?: string) {
  if (typeof window === 'undefined' || window.location.hostname !== 'shurdensroofing.com') return;
  try {
    (window as AnalyticsWindow).gtag?.('event', 'giveaway_entry', { entry_type: entryType, delivery_status: 'webhook_accepted' });
  } catch { /* Analytics must never turn a delivered entry into a form error. */ }
  trackFathomEvent('giveaway_entry');
  try {
    (window as AnalyticsWindow).fbq?.('trackCustom', 'GiveawayEntry', {
      entry_type: entryType, campaign_key: 'roof_giveaway_2026', delivery_status: 'webhook_accepted',
    }, eventId ? { eventID: eventId } : undefined);
  } catch { /* Keep delivered entries successful when tracking is blocked. */ }
}

// A phone click is intent, never a completed call or a confirmed lead.
export function trackPhoneIntent() {
  if (typeof window === 'undefined' || window.location.hostname !== 'shurdensroofing.com') return;
  try { (window as AnalyticsWindow).gtag?.('event', 'click_to_call', { interaction_type: 'phone_intent' }); } catch { /* Keep the link working. */ }
  trackFathomEvent('click_to_call');
}
