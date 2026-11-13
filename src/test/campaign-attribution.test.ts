import { captureCampaignAttribution } from '@/lib/campaign-attribution';
beforeEach(() => localStorage.clear());
it('preserves paid attribution across internal navigation and direct returns', () => {
  window.history.replaceState({}, '', '/roof-giveaway?utm_source=fb_ad&utm_medium=paid_social&utm_campaign=roof_giveaway_2026&utm_id=123&adset_id=456&ad_id=789&utm_content=creative_a&email=private@example.com');
  const first = captureCampaignAttribution();
  expect(first.latest).toMatchObject({utm_source:'fb_ad',utm_id:'123',adset_id:'456',ad_id:'789'});
  expect(JSON.stringify(first)).not.toContain('private@example.com');
  window.history.replaceState({}, '', '/contact');
  expect(captureCampaignAttribution()).toEqual(first);
});
it('retains original touch while updating a new tagged campaign', () => {
  window.history.replaceState({}, '', '/?utm_source=facebook&utm_campaign=organic');
  captureCampaignAttribution();
  window.history.replaceState({}, '', '/roof-giveaway?utm_source=fb_ad&utm_campaign=roof_giveaway_2026');
  const result = captureCampaignAttribution();
  expect(result.first.utm_source).toBe('facebook');
  expect(result.latest.utm_source).toBe('fb_ad');
});
it('recovers from malformed storage and rejects unresolved template parameters', () => {
  localStorage.setItem('shurdens_campaign_attribution_v1','{"bad":true}');
  window.history.replaceState({}, '', '/roof-giveaway?utm_content={{ad.id}}');
  expect(captureCampaignAttribution().latest.ad_id).toBe('');
});
