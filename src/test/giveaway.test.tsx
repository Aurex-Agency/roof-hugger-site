import { render, screen, cleanup, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import RoofGiveawayPage from '@/pages/RoofGiveawayPage';
vi.mock('@/components/site/Navigation',()=>({default:()=>null}));
vi.mock('@/components/site/Footer',()=>({default:()=>null}));
vi.mock('@/components/site/MobileCallBar',()=>({default:()=>null}));

const mount=()=>render(<HelmetProvider><MemoryRouter><RoofGiveawayPage/></MemoryRouter></HelmetProvider>);

beforeEach(()=>{vi.stubGlobal('fetch',vi.fn());});
afterEach(()=>{cleanup();vi.unstubAllGlobals();});

it('shows the giveaway as over, with no entry form and nothing sent',()=>{
 const { container }=mount();
 expect(screen.getByText('The Giveaway Is Over')).toBeInTheDocument();
 expect(container.querySelector('form')).toBeNull();
 expect(container.querySelector('input, textarea')).toBeNull();
 expect(screen.queryByRole('button',{name:/Enter the Giveaway|Submit Nomination/})).not.toBeInTheDocument();
 expect(screen.queryByRole('link',{name:/Enter My Roof|Nominate Someone/})).not.toBeInTheDocument();
 expect(container.innerHTML).not.toContain('leadconnectorhq.com');
 expect(fetch).not.toHaveBeenCalled();
});

it('points visitors to the winner on Facebook and a free inspection instead',()=>{
 mount();
 expect(screen.getByRole('link',{name:/See the Winner on Facebook/})).toHaveAttribute('href','https://www.facebook.com/shurdensroofing');
 for (const link of screen.getAllByRole('link',{name:/Free Inspection/})) expect(link).toHaveAttribute('href','/contact');
});

it('keeps the official rules on the page',()=>{
 mount();
 const rules=document.getElementById('rules')!;
 expect(within(rules).getByText(/No purchase is necessary to enter or win/)).toBeInTheDocument();
 expect(within(rules).getByText(/Sponsored by Shurden's Roofing, LLC, Maben, MS 39750/)).toBeInTheDocument();
 expect(within(rules).getByText(/not sponsored, endorsed or run by, or connected to, Facebook or Meta/)).toBeInTheDocument();
 expect(within(rules).getByText(/must be in the Shurden's Roofing service area/)).toBeInTheDocument();
 expect(within(rules).getByText(/Voting closes Sunday, November 29, 2026 at 11:59 PM Central/)).toBeInTheDocument();
 expect(within(rules).getByText(/guaranteed a free inspection/)).toBeInTheDocument();
 expect(within(rules).queryByText(/approximate retail value/i)).not.toBeInTheDocument();
});
