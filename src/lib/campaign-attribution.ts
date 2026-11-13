// Campaign identifiers only: never collect form answers in analytics/storage.
const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id', 'adset_id', 'ad_id', 'placement'] as const;
export type CampaignAttribution = Record<typeof KEYS[number] | 'referrer' | 'landing_page', string>;
const STORAGE_KEY = 'shurdens_campaign_attribution_v1';
type Stored = { first: CampaignAttribution; latest: CampaignAttribution; expires: number };
const clean = (value: unknown) => typeof value === 'string' && /^[a-zA-Z0-9_. -]{1,150}$/.test(value) ? value : '';

export function captureCampaignAttribution(): { first: CampaignAttribution; latest: CampaignAttribution } {
  const params = new URLSearchParams(window.location.search);
  const values = Object.fromEntries(KEYS.map(key => [key, clean(params.get(key))])) as CampaignAttribution;
  let referrer = '';
  try {
    const url = new URL(document.referrer);
    if (url.hostname !== window.location.hostname) referrer = url.origin;
  } catch { /* No external referrer. */ }
  const safeParams = new URLSearchParams();
  KEYS.forEach(key => { if (values[key]) safeParams.set(key, values[key]); });
  const current: CampaignAttribution = { ...values, referrer, landing_page: window.location.pathname + (safeParams.size ? `?${safeParams}` : '') };
  let saved: Stored | undefined;
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (raw?.expires > Date.now() && raw.first && raw.latest && [raw.first, raw.latest].every(item =>
      KEYS.every(key => typeof item[key] === 'string' && (!item[key] || clean(item[key]))) &&
      typeof item.landing_page === 'string' && typeof item.referrer === 'string')) saved = raw;
  } catch { /* Storage may be blocked or corrupt. */ }
  // Keep the original acquisition touch. A subsequent tagged campaign can
  // update the latest touch; direct/internal navigation must not erase it.
  const result = { first: saved?.first || current, latest: values.utm_source || values.utm_campaign ? current : saved?.latest || current };
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...result, expires: saved?.expires || Date.now() + 30 * 86400000 })); } catch { /* Best effort. */ }
  return result;
}
