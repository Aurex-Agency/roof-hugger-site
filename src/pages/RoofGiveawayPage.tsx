import { Link } from "react-router-dom";
import {
  ClipboardCheck,
  Search,
  BadgeCheck,
  Vote,
  CheckCircle2,
  XCircle,
  Facebook,
  Instagram,
  PartyPopper,
  Phone,
} from "lucide-react";
import SEO from "@/components/SEO";
import Navigation from "@/components/site/Navigation";
import Footer from "@/components/site/Footer";
import MobileCallBar from "@/components/site/MobileCallBar";
import PageHero from "@/components/site/PageHero";
import heroImg from "@/assets/storm-damage.jpg";

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

// The 2026 giveaway is over. The entry form and the code that posted entries
// to the GHL "Giveaway 2026 – Intake" webhook were removed, so this page can't
// send anything. To run a giveaway again, start from the form in commit
// 8d7d21c ("Preserve giveaway ad attribution and prepare campaign reporting").

const PAGE_PATH = "/roof-giveaway";
const FACEBOOK_URL = "https://www.facebook.com/shurdensroofing";
const INSTAGRAM_URL = "https://www.instagram.com/shurdensroofing";

// Campaign timeline (2026). Every date shown on the page reads from these values.
const ENTRIES_CLOSE = "Wednesday, November 25";
const ENTRIES_CLOSE_TIME = "11:59 PM Central";
const FINALISTS_POSTED = "Friday, November 27";
const WINNER_ANNOUNCED = "Monday, November 30";

// Official-rules values. Each one renders nothing (or a general fallback)
// until it is filled in, so the page never shows a placeholder.
// Approximate retail value of the prize in US dollars, e.g. 14500.
const PRIZE_ARV = null as number | null;
// Counties where a home had to be located to enter, e.g. ["Oktibbeha", "Webster"].
const ELIGIBLE_COUNTIES: string[] = [];

const serviceAreaRule =
  ELIGIBLE_COUNTIES.length > 0
    ? `The home must be in one of these Mississippi counties: ${ELIGIBLE_COUNTIES.join(", ")}.`
    : "The home must be in the Shurden's Roofing service area in North Mississippi.";
const prizeValueSentence =
  PRIZE_ARV !== null ? ` Approximate retail value: $${PRIZE_ARV.toLocaleString("en-US")}.` : "";

const keyDates = [
  { label: "Entries Closed", date: "Wed, Nov 25", detail: `${ENTRIES_CLOSE_TIME}, the day before Thanksgiving` },
  { label: "Finalists Posted", date: "Fri, Nov 27", detail: "Three roofs went up on our Facebook page" },
  { label: "Winner Announced", date: "Mon, Nov 30", detail: "The roof with the most votes won" },
];

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------

const steps = [
  {
    icon: ClipboardCheck,
    title: "Sign Up Online",
    body: `Homeowners entered their own homes, and neighbors nominated friends and family whose roofs needed help. Entries closed ${ENTRIES_CLOSE}.`,
  },
  {
    icon: Search,
    title: "Free Roof Inspection",
    body: "We got on the roof and documented everything with drone photos, at no cost and with no obligation.",
  },
  {
    icon: BadgeCheck,
    title: "Qualify",
    body: "If the inspection showed the roof needed to be replaced and the home met the rules below, the entry was in the running.",
  },
  {
    icon: Vote,
    title: "Vote and Win",
    body: `On ${FINALISTS_POSTED}, we posted the three roughest roofs for a public vote on our Facebook page. The roof with the most votes won a free replacement, and we announced the winner ${WINNER_ANNOUNCED}.`,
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
    q: "Is the giveaway still open?",
    a: `No. Entries closed ${ENTRIES_CLOSE} at ${ENTRIES_CLOSE_TIME}, the day before Thanksgiving. We posted the three finalists on our Facebook page on ${FINALISTS_POSTED} and announced the winner on ${WINNER_ANNOUNCED}.`,
  },
  {
    q: "How was the winner chosen?",
    a: "After inspections, we picked the three worst roofs among qualified entries and posted them on our Facebook page. The finalist with the most votes when voting closed won the free roof. The full voting rules are in the fine print below.",
  },
  {
    q: "I entered but didn't win. Can I still get help with my roof?",
    a: "Yes. If we inspected your roof, you already have a clear picture of what it needs, and we are glad to talk through repair or replacement options. If we didn't get out to your home, call 662-498-6629 or request a free inspection on our contact page.",
  },
  {
    q: "I have an active leak right now. What should I do?",
    a: "Call us at 662-498-6629 so we can stop the water.",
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

const RoofGiveawayPage = () => (
  <div className="min-h-screen bg-background pb-16 md:pb-0">
    <SEO
      title="Free Roof Giveaway (Closed) | Shurden's Roofing"
      description="Shurden's Roofing's 2026 free roof giveaway is closed. Thank you to everyone who entered and voted. Still need a roof? Request a free inspection in North Mississippi."
      path={PAGE_PATH}
      jsonLd={faqSchema}
    />
    <Navigation />
    <main>
      <PageHero
        eyebrow="Free Roof Giveaway"
        title={
          <>
            The 2026 Roof Giveaway Is Closed. <span className="text-primary">Thank You, North Mississippi.</span>
          </>
        }
        subtitle={`Entries closed ${ENTRIES_CLOSE}, and the community voted on three finalists on our Facebook page. Thank you to everyone who entered, nominated a neighbor, and voted.`}
        image={heroImg}
        imageAlt="Storm-damaged shingle roof on a North Mississippi home"
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-7 py-4 font-display text-sm uppercase tracking-wide text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-cta"
          >
            <Facebook className="h-4 w-4" /> See the Winner on Facebook
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-dark/60 px-7 py-4 font-display text-sm uppercase tracking-wide text-dark-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <ClipboardCheck className="h-4 w-4" /> Get a Free Inspection
          </Link>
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

      {/* How it worked */}
      <section className="bg-background py-20 md:py-28">
        <div className="container">
          <p className="mb-4 font-body text-xs font-bold uppercase tracking-[0.25em] text-primary">How It Worked</p>
          <h2 className="max-w-3xl font-display text-3xl leading-tight text-foreground md:text-5xl">
            Four Steps to a Free Roof.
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

      {/* Eligibility + closed notice (the entry form used to sit here) */}
      <section id="enter" className="scroll-mt-20 bg-secondary text-secondary-foreground">
        <div className="container grid gap-12 py-20 md:grid-cols-2 md:gap-16 md:py-28">
          <div>
            <p className="mb-4 font-body text-xs font-bold uppercase tracking-[0.25em] text-primary">Who Qualified</p>
            <h2 className="font-display text-3xl leading-tight md:text-5xl">Simple Rules. No Catch.</h2>
            <p className="mt-6 max-w-md font-body text-base text-secondary-foreground/75 md:text-lg">
              The giveaway was for real families in real homes who needed a roof and couldn't swing it. Here is what made an entry eligible.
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
                Roof leaking right now? Call{" "}
                <a href="tel:6624986629" className="font-bold text-primary hover:text-accent">
                  662-498-6629
                </a>{" "}
                and we will stop the water first.
              </p>
            </div>
          </div>

          <div className="self-start rounded-lg border border-white/5 bg-dark p-6 text-center shadow-[var(--shadow-card)] md:p-8">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary">
              <PartyPopper className="h-7 w-7" />
            </div>
            <p className="mb-2 font-body text-xs font-bold uppercase tracking-[0.25em] text-primary">Entries Closed</p>
            <h3 className="mb-3 font-display text-2xl text-dark-foreground md:text-3xl">The Giveaway Is Over</h3>
            <p className="font-body text-sm text-dark-foreground/90">
              Entries closed {ENTRIES_CLOSE} at {ENTRIES_CLOSE_TIME}, and we are no longer taking entries or nominations. Thank you to
              everyone who took part. See the winner on our{" "}
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-accent">
                Facebook page
              </a>
              .
            </p>
            <p className="mt-4 font-body text-sm text-dark-foreground/90">Still need a roof looked at? We will come out for free.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-display text-sm uppercase tracking-wide text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-cta"
              >
                <ClipboardCheck className="h-4 w-4" /> Request a Free Inspection
              </Link>
              <a
                href="tel:6624986629"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-white/15 px-5 py-3 font-display text-sm uppercase tracking-wide text-dark-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Phone className="h-4 w-4" /> 662-498-6629
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* The vote */}
      <section className="bg-dark py-20 text-dark-foreground md:py-28">
        <div className="container grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-4 font-body text-xs font-bold uppercase tracking-[0.25em] text-primary">The Vote</p>
            <h2 className="max-w-2xl font-display text-3xl leading-tight md:text-5xl">The Community Picked the Winner.</h2>
            <p className="mt-6 max-w-2xl font-body text-base text-dark-foreground/80 md:text-lg">
              On {FINALISTS_POSTED}, we posted the three roughest qualifying roofs on our Facebook page. Friends, family, and neighbors
              voted, the roof with the most votes won a free replacement, and we announced the winner on {WINNER_ANNOUNCED}.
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

      {/* FAQ */}
      <section className="bg-background py-20 md:py-28">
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

      {/* Fine print: the official rules the 2026 giveaway ran under */}
      <section id="rules" className="scroll-mt-20 border-t border-border bg-muted py-14 md:py-16">
        <div className="container max-w-4xl">
          <p className="mb-4 font-body text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">The Fine Print</p>
          <p className="mb-4 font-body text-sm text-muted-foreground">These are the official rules the 2026 giveaway ran under.</p>
          <ol className="list-decimal space-y-2 pl-5 font-body text-sm text-muted-foreground">
            {finePrint.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
          <p className="mt-6 font-body text-sm text-muted-foreground">
            Still need a roof? Request a{" "}
            <Link to="/contact" className="text-primary underline hover:text-primary-dark">
              free inspection and estimate
            </Link>{" "}
            and we will take care of you.
          </p>
        </div>
      </section>
    </main>
    <Footer />
    <MobileCallBar />
  </div>
);

export default RoofGiveawayPage;
