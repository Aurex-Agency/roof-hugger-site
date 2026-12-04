import { trackAcceptedRequest, trackPhoneIntent, trackGiveawayEntry } from '@/lib/analytics';
afterEach(()=>vi.unstubAllGlobals());
it('sends the accepted giveaway event to Meta with a matching deduplication ID and no personal data',()=>{
 const fbq=vi.fn();vi.stubGlobal('window',{location:{hostname:'shurdensroofing.com'},fbq});
 trackGiveawayEntry('nomination','test-entry-id');
 expect(fbq).toHaveBeenCalledExactlyOnceWith('trackCustom','GiveawayEntry',{
  entry_type:'nomination',campaign_key:'roof_giveaway_2026',delivery_status:'webhook_accepted',
 },{eventID:'test-entry-id'});
 vi.stubGlobal('window',{location:{hostname:'preview.example'},fbq});
 trackGiveawayEntry('self','preview-id');expect(fbq).toHaveBeenCalledTimes(1);
});
it('sends only fixed lead fields after acceptance and never includes submitted text',()=>{
 const gtag=vi.fn();vi.stubGlobal('window',{location:{hostname:'shurdensroofing.com'},gtag});
 trackAcceptedRequest('contact','Private message must not be transmitted');
 expect(gtag).toHaveBeenCalledExactlyOnceWith('event','generate_lead',{form_id:'contact',lead_type:'roofing_inquiry',delivery_status:'webhook_accepted',page_location:'https://shurdensroofing.com/contact'});
});
it('keeps phone intent separate from accepted leads and disables preview analytics',()=>{
 const gtag=vi.fn();vi.stubGlobal('window',{location:{hostname:'preview.example'},gtag});
 trackPhoneIntent();trackAcceptedRequest('home','Inspection');expect(gtag).not.toHaveBeenCalled();
 vi.stubGlobal('window',{location:{hostname:'shurdensroofing.com'},gtag});trackPhoneIntent();expect(gtag).toHaveBeenCalledWith('event','click_to_call',{interaction_type:'phone_intent'});
});
it('tracks giveaway entries as their own event with only the entry type, and never on previews',()=>{
 const gtag=vi.fn();vi.stubGlobal('window',{location:{hostname:'preview.example'},gtag});
 trackGiveawayEntry('self');expect(gtag).not.toHaveBeenCalled();
 vi.stubGlobal('window',{location:{hostname:'shurdensroofing.com'},gtag});trackGiveawayEntry('nomination');
 expect(gtag).toHaveBeenCalledExactlyOnceWith('event','giveaway_entry',{entry_type:'nomination',delivery_status:'webhook_accepted'});
});
it('sends name-only events to Fathom on production and nothing on previews',()=>{
 const trackEvent=vi.fn();vi.stubGlobal('window',{location:{hostname:'preview.example'},fathom:{trackEvent}});
 trackPhoneIntent();trackAcceptedRequest('home','Inspection');trackGiveawayEntry('self');expect(trackEvent).not.toHaveBeenCalled();
 vi.stubGlobal('window',{location:{hostname:'shurdensroofing.com'},fathom:{trackEvent}});
 trackAcceptedRequest('home','Inspection');trackAcceptedRequest('contact','Private message must not be transmitted');
 trackGiveawayEntry('nomination');trackPhoneIntent();
 expect(trackEvent.mock.calls).toEqual([['inspection_request'],['roofing_inquiry'],['giveaway_entry'],['click_to_call']]);
});
