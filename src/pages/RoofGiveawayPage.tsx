import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ClipboardCheck,
  Search,
  BadgeCheck,
  Vote,
  Home,
  Users,
  CheckCircle2,
  XCircle,
  Facebook,
  Instagram,
  QrCode,
  Download,
  Copy,
  Check,
  Phone,
  CalendarClock,
} from "lucide-react";
import SEO from "@/components/SEO";
import Navigation from "@/components/site/Navigation";
import Footer from "@/components/site/Footer";
import MobileCallBar from "@/components/site/MobileCallBar";
import PageHero from "@/components/site/PageHero";
import { toast } from "@/hooks/use-toast";
import heroImg from "@/assets/storm-damage.jpg";

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

const PAGE_PATH = "/roof-giveaway";
const PAGE_URL = `https://shurdensroofing.com${PAGE_PATH}`;
const FACEBOOK_URL = "https://www.facebook.com/shurdensroofing";
const INSTAGRAM_URL = "https://www.instagram.com/shurdensroofing";

// Campaign timeline (2026). Entries run through the day before Thanksgiving,
// finalists go up the Friday after, and the winner is announced the Monday
// after that. Every date shown on the page reads from these values.
const ENTRIES_CLOSE = "Wednesday, November 25";
const ENTRIES_CLOSE_TIME = "11:59 PM Central";
const FINALISTS_POSTED = "Friday, November 27";
const WINNER_ANNOUNCED = "Monday, November 30";

// Official-rules values the owner still has to confirm. Each one renders
// nothing (or a general fallback) until it is filled in, so the page never
// shows a placeholder.
// Approximate retail value of the prize in US dollars, e.g. 14500.
const PRIZE_ARV = null as number | null;
// Counties where a home must be located to enter, e.g. ["Oktibbeha", "Webster"].
const ELIGIBLE_COUNTIES: string[] = [];

const serviceAreaRule =
  ELIGIBLE_COUNTIES.length > 0
    ? `The home must be in one of these Mississippi counties: ${ELIGIBLE_COUNTIES.join(", ")}.`
    : "The home must be in the Shurden's Roofing service area in North Mississippi.";
const prizeValueSentence =
  PRIZE_ARV !== null ? ` Approximate retail value: $${PRIZE_ARV.toLocaleString("en-US")}.` : "";

const keyDates = [
  { label: "Entries Close", date: "Wed, Nov 25", detail: `${ENTRIES_CLOSE_TIME}, the day before Thanksgiving` },
  { label: "Finalists Posted", date: "Fri, Nov 27", detail: "Three roofs go up on our Facebook page" },
  { label: "Winner Announced", date: "Mon, Nov 30", detail: "The roof with the most votes wins" },
];

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------

const steps = [
  {
    icon: ClipboardCheck,
    title: "Sign Up Online",
    body: `Enter your own home below, or nominate a friend, family member, or neighbor whose roof needs help. It takes about a minute. Entries close ${ENTRIES_CLOSE}.`,
  },
  {
    icon: Search,
    title: "Get a Free Roof Inspection",
    body: "We come out, get on the roof, and document everything with drone photos. No cost, no obligation, no pressure.",
  },
  {
    icon: BadgeCheck,
    title: "Qualify",
    body: "If the inspection shows the roof needs to be replaced and the home meets the rules below, the entry is officially in the running.",
  },
  {
    icon: Vote,
    title: "Vote and Win",
    body: `On ${FINALISTS_POSTED}, we post the three roughest roofs to a public vote on our Facebook page. The roof with the most votes gets replaced for free, and we announce the winner ${WINNER_ANNOUNCED}.`,
  },
];

const qualifies = [
  "You own the home (or the person you nominate does)",
  "It is your primary residence, the place you actually live",
  "It is a single-family house",
  "The roof is up to 30 squares (about 3,000 sq ft of roof area)",
  "A free Shurden's inspection confirms the roof needs to be replaced",
];

const doesNotQualify = [
  "Rental or investment properties",
  "Commercial buildings, churches, or businesses",
  "Apartments, duplexes, or other multi-family buildings",
  "Roofs larger than 30 squares",
];

const finePrint = [
  "No purchase is necessary to enter or win. Buying anything from Shurden's Roofing does not improve your chances.",
  "Sponsored by Shurden's Roofing, LLC, Maben, MS 39750. Questions about the giveaway: call 662-498-6629.",
  `Entries are accepted through this website from November 5, 2026 until ${ENTRIES_CLOSE_TIME} on ${ENTRIES_CLOSE}, 2026. Entries submitted after that time are not eligible.`,
  "Open to owner-occupied, single-family homes only. The entrant (or the nominated homeowner) must own the home and live in it as their primary residence.",
  serviceAreaRule,
  "Rental properties, investment properties, and commercial buildings of any kind are not eligible.",
  "Roof size is limited to 30 squares (3,000 square feet of roof area). Larger roofs are not eligible for the giveaway but still qualify for a free inspection and estimate.",
  "To qualify, an entry must be submitted through this website and the home must receive a free roofing inspection from Shurden's Roofing. The inspection must show the roof needs a full replacement.",
  "Entries received by Sunday, November 22, 2026 are guaranteed a free inspection. Entries received November 23–25 are inspected as the schedule allows. A home must be inspected by noon Central on Friday, November 27, 2026 to be chosen as a finalist.",
  `On ${FINALISTS_POSTED}, 2026, Shurden's Roofing posts the three finalists' roofs in one post on its Facebook page, labeled A, B and C. Each reaction on a finalist's photo is one vote for that finalist. Voting closes Sunday, November 29, 2026 at 11:59 PM Central. Comments, shares and tags don't count as votes, and reactions after the close don't count. Votes from fake or duplicate accounts are removed. The most votes wins, and a tie goes to the roof in worse condition at inspection. The winner is announced ${WINNER_ANNOUNCED}, 2026.`,
  `The prize is a standard GAF shingle roof replacement, up to 30 squares, including tear-off, materials, labor and cleanup.${prizeValueSentence} It has no cash value and can't be transferred. Structural or decking repairs beyond normal replacement scope will be discussed with the homeowner before any work begins.`,
  "The winner is responsible for any taxes on the prize. Before installation, the winner gives Shurden's Roofing a completed IRS Form W-9, and Shurden's Roofing issues a Form 1099 for the prize value.",
  "Finalists sign a short photo release before the vote is posted and agree to have photos of their roof shared on Shurden's Roofing social media for the vote. If the winner can't be verified or declines the prize, the finalist with the next-most votes wins.",
  "Shurden's Roofing reserves the right to verify eligibility, ownership, and residency before awarding the roof.",
  "This giveaway is not sponsored, endorsed or run by, or connected to, Facebook or Meta. Everyone who enters or votes releases Meta from any claim related to the giveaway. Sharing the post is never required.",
];

const faqs = [
  {
    q: "When does the giveaway end?",
    a: `Entries are open now through ${ENTRIES_CLOSE} (the day before Thanksgiving) at ${ENTRIES_CLOSE_TIME}. We post the three finalists on our Facebook page on ${FINALISTS_POSTED}, and we announce the winner on ${WINNER_ANNOUNCED}.`,
  },
  {
    q: "Do I have to pay anything to enter?",
    a: "No. Entering is free, the roof inspection is free, and the winning roof is replaced at no cost to the homeowner.",
  },
  {
    q: "Can I nominate someone else?",
    a: "Yes. Choose \"I'm nominating someone\" on the form. We will reach out to that homeowner to schedule their free inspection. Please make sure they are okay with you sharing their information.",
  },
  {
    q: "What if my roof doesn't need to be fully replaced?",
    a: "Then you are not in the running for the giveaway, but you still walk away with a free inspection and a clear picture of what your roof needs. If a repair would take care of it, we will tell you that.",
  },
  {
    q: "What counts as 30 squares?",
    a: "Roofers measure in squares, and one square is 100 square feet of roof. Thirty squares is about 3,000 square feet of roof area, which covers most typical single-story and many two-story homes. If you are not sure, enter anyway. We will measure during the inspection.",
  },
  {
    q: "How is the winner chosen?",
    a: `After inspections, we pick the three worst roofs among qualified entries and post them on our Facebook page on ${FINALISTS_POSTED}. Whoever gets the most votes wins the free roof, and we announce the winner on ${WINNER_ANNOUNCED}.`,
  },
  {
    q: "I have an active leak right now. Should I wait for the giveaway?",
    a: "No. Call us at 662-498-6629 so we can stop the water. Emergency repairs will not hurt your giveaway entry.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

const RoofGiveawayPage = () => {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(PAGE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: "Copy failed", description: "Please select and copy the link manually.", variant: "destructive" });
    }
  };

  // The 2026 giveaway is over. The entry form, and the code that posted entries
  // to the GHL "Giveaway 2026 – Intake" webhook, were removed so this page can't
  // send anything. To run a giveaway again, start from the form in commit 8d7d21c.
  const closedBlock = (
    <div role="status" className="self-start rounded-lg border border-white/5 bg-dark p-6 text-center shadow-[var(--shadow-card)] md:p-8">
      <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary">
        <CalendarClock className="h-7 w-7" />
      </div>
      <p className="mb-2 font-body text-xs font-bold uppercase tracking-[0.25em] text-primary">Entries Closed</p>
      <h3 className="mb-3 font-display text-2xl text-dark-foreground md:text-3xl">The Giveaway Is Over</h3>
      <p className="font-body text-sm text-dark-foreground/90">
        Entries closed {ENTRIES_CLOSE} at {ENTRIES_CLOSE_TIME}, and we are no longer taking entries or nominations. We announced
        the winner on {WINNER_ANNOUNCED}. See it on our{" "}
        <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-accent">
          Facebook page
        </a>
        .
      </p>
      <p className="mt-4 font-body text-sm text-dark-foreground/90">
        Still need a roof looked at?{" "}
        <Link to="/contact" className="text-primary underline hover:text-accent">
          Request a free inspection
        </Link>{" "}
        or call{" "}
        <a href="tel:6624986629" className="text-primary underline hover:text-accent">
          662-498-6629
        </a>
        .
      </p>
    </div>
  );

  // -------------------------------------------------------------------------

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <SEO
        title="Free Roof Giveaway | Win a New Roof from Shurden's Roofing"
        description="Enter by November 25 for a chance to win a free roof replacement in North Mississippi. Sign up your home or nominate a neighbor, get a free inspection, and the community votes."
        path={PAGE_PATH}
        jsonLd={faqSchema}
      />
      <Navigation />
      <main>
        <PageHero
          eyebrow="Free Roof Giveaway"
          title={
            <>
              Got the Worst Roof in North Mississippi? <span className="text-primary">Let Us Replace It. Free.</span>
            </>
          }
          subtitle={`Enter by Sunday, November 22 to guarantee a free inspection. Entries close ${ENTRIES_CLOSE}; November 23–25 inspections are subject to availability. The three roughest qualifying roofs go to a public vote, and one winner gets a brand-new GAF roof on us.`}
          image={heroImg}
          imageAlt="Storm-damaged shingle roof on a North Mississippi home"
        >
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#enter"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-7 py-4 font-display text-sm uppercase tracking-wide text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-cta"
            >
              <Home className="h-4 w-4" /> Enter My Roof
            </a>
            <a
              href="#enter"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-dark/60 px-7 py-4 font-display text-sm uppercase tracking-wide text-dark-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Users className="h-4 w-4" /> Nominate Someone
            </a>
          </div>
          <dl className="mt-8 grid max-w-2xl gap-2 sm:grid-cols-3 sm:gap-3" aria-label="Giveaway key dates">
            {keyDates.map(({ label, date, detail }) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-3 rounded-md border border-white/15 bg-dark/70 px-4 py-3 sm:block"
              >
                <dt className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-primary">{label}</dt>
                <dd className="font-display text-lg text-dark-foreground sm:mt-1 sm:text-xl">{date}</dd>
                <dd className="sr-only sm:not-sr-only sm:mt-1 sm:block sm:font-body sm:text-xs sm:text-dark-foreground/75">
                  {detail}
                </dd>
              </div>
            ))}
          </dl>
        </PageHero>

        {/* How it works */}
        <section className="bg-background py-20 md:py-28">
          <div className="container">
            <p className="mb-4 font-body text-xs font-bold uppercase tracking-[0.25em] text-primary">How It Works</p>
            <h2 className="max-w-3xl font-display text-3xl leading-tight text-foreground md:text-5xl">
              Four Steps Between You and a Free Roof.
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {steps.map(({ icon: Icon, title, body }, i) => (
                <div key={title} className="relative rounded-lg border border-border bg-card p-6 shadow-[var(--shadow-card)]">
                  <span className="absolute right-5 top-4 font-display text-5xl font-extrabold text-primary/15">{i + 1}</span>
                  <span className="grid h-12 w-12 place-items-center rounded-md border border-primary/40 bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-foreground">{title}</h3>
                  <p className="mt-2 font-body text-sm text-muted-foreground md:text-base">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Eligibility + form */}
        <section id="enter" className="scroll-mt-20 bg-secondary text-secondary-foreground">
          <div className="container grid gap-12 py-20 md:grid-cols-2 md:gap-16 md:py-28">
            <div>
              <p className="mb-4 font-body text-xs font-bold uppercase tracking-[0.25em] text-primary">Who Qualifies</p>
              <h2 className="font-display text-3xl leading-tight md:text-5xl">Simple Rules. No Catch.</h2>
              <p className="mt-6 max-w-md font-body text-base text-secondary-foreground/75 md:text-lg">
                This is for real families in real homes who need a roof and can't swing it right now. Here is what makes an entry eligible.
              </p>

              <ul className="mt-8 space-y-3">
                {qualifies.map((item) => (
                  <li key={item} className="flex items-start gap-3 font-body text-base text-secondary-foreground/90">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 font-body text-xs font-bold uppercase tracking-wider text-secondary-foreground/70">Not eligible</p>
              <ul className="mt-3 space-y-2">
                {doesNotQualify.map((item) => (
                  <li key={item} className="flex items-start gap-3 font-body text-sm text-secondary-foreground/75">
                    <XCircle className="mt-0.5 h-4 w-4 flex-none text-secondary-foreground/50" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-start gap-3 rounded-md border border-primary/30 bg-primary/10 p-4">
                <Phone className="mt-0.5 h-5 w-5 flex-none text-primary" />
                <p className="font-body text-sm text-secondary-foreground/90">
                  Roof leaking right now? Don't wait on the giveaway. Call{" "}
                  <a href="tel:6624986629" className="font-bold text-primary hover:text-accent">
                    662-498-6629
                  </a>{" "}
                  and we will stop the water first.
                </p>
              </div>
            </div>

            {closedBlock}
          </div>
        </section>

        {/* The vote */}
        <section className="bg-dark py-20 text-dark-foreground md:py-28">
          <div className="container grid items-center gap-10 md:grid-cols-[1fr_auto]">
            <div>
              <p className="mb-4 font-body text-xs font-bold uppercase tracking-[0.25em] text-primary">The Vote</p>
              <h2 className="max-w-2xl font-display text-3xl leading-tight md:text-5xl">
                The Community Picks the Winner.
              </h2>
              <p className="mt-6 max-w-2xl font-body text-base text-dark-foreground/80 md:text-lg">
                On {FINALISTS_POSTED}, we will post the three roughest qualifying roofs on our Facebook page. Friends, family, and neighbors vote, and the roof with the most votes gets replaced for free. We announce the winner on {WINNER_ANNOUNCED}. Follow us so you don't miss it.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-7 py-4 font-display text-sm uppercase tracking-wide text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-cta"
              >
                <Facebook className="h-4 w-4" /> Follow on Facebook
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/15 px-7 py-4 font-display text-sm uppercase tracking-wide text-dark-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Instagram className="h-4 w-4" /> Follow on Instagram
              </a>
            </div>
          </div>
        </section>

        {/* Share / QR */}
        <section className="bg-background py-20 md:py-28">
          <div className="container grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
            <div className="mx-auto w-full max-w-[260px] rounded-lg border border-border bg-card p-4 shadow-[var(--shadow-card)]">
              <img
                src="/roof-giveaway-qr.svg"
                alt="QR code linking to shurdensroofing.com/roof-giveaway"
                width={512}
                height={512}
                loading="lazy"
                className="h-auto w-full"
              />
              <p className="mt-3 break-all text-center font-body text-xs font-bold text-muted-foreground">
                shurdensroofing.com/roof-giveaway
              </p>
            </div>
            <div>
              <p className="mb-4 font-body text-xs font-bold uppercase tracking-[0.25em] text-primary">Spread the Word</p>
              <h2 className="max-w-2xl font-display text-3xl leading-tight text-foreground md:text-5xl">
                Know Someone Who Needs This?
              </h2>
              <p className="mt-6 max-w-2xl font-body text-base text-muted-foreground md:text-lg">
                Scan the code or share the link. Enter by November 22 to guarantee a free inspection; inspections for November 23–25 entries depend on availability.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={copyLink}
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 font-display text-sm uppercase tracking-wide text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-cta"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Link Copied" : "Copy Link"}
                </button>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(PAGE_URL)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3.5 font-display text-sm uppercase tracking-wide text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Facebook className="h-4 w-4" /> Share
                </a>
                <a
                  href="/roof-giveaway-qr.png"
                  download="shurdens-roof-giveaway-qr.png"
                  className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3.5 font-display text-sm uppercase tracking-wide text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Download className="h-4 w-4" /> Download QR
                </a>
              </div>
              <p className="mt-4 flex items-center gap-2 font-body text-sm text-muted-foreground">
                <QrCode className="h-4 w-4" /> Print-ready QR for yard signs, flyers, and door hangers.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-background pb-20 md:pb-28">
          <div className="container max-w-4xl">
            <p className="mb-4 font-body text-xs font-bold uppercase tracking-[0.25em] text-primary">Quick Answers</p>
            <h2 className="font-display text-3xl leading-tight text-foreground md:text-5xl">Giveaway Questions.</h2>
            <div className="mt-10 divide-y divide-border border-y border-border">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base text-foreground md:text-lg">
                    {f.q}
                    <span className="grid h-8 w-8 flex-none place-items-center rounded-full border border-border text-primary transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-3xl font-body text-base text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Fine print */}
        <section id="rules" className="scroll-mt-20 border-t border-border bg-muted py-14 md:py-16">
          <div className="container max-w-4xl">
            <p className="mb-4 font-body text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">The Fine Print</p>
            <ol className="list-decimal space-y-2 pl-5 font-body text-sm text-muted-foreground">
              {finePrint.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
            <p className="mt-6 font-body text-sm text-muted-foreground">
              Not eligible but still need a roof? Request a{" "}
              <Link to="/contact" className="text-primary underline hover:text-primary-dark">
                free inspection and estimate
              </Link>{" "}
              and we will take care of you the same way.
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCallBar />
    </div>
  );
};

export default RoofGiveawayPage;
