import type { CSSProperties } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { winterFormal } from "@/content/winterFormal";
import { formalFont } from "@/lib/fonts/formal";
import { pageMetadata } from "@/lib/metadata";
import { WithPlaceholders } from "@/components/Placeholder";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { Container } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Winter Formal",
  description:
    "The UCL Volleyball Winter Formal, Friday 4 December at the Crypt on the Green: black tie, a two-course dinner and unlimited drinks. Tickets £75, plus ones welcome.",
  path: "/events/winter-formal",
});

const ticketHref = winterFormal.ticketUrl || site.whatsappUrl;
const roman = ["I", "II", "III", "IV", "V"];

// The Winter Formal. Its own look: midnight blue, ice and champagne gold, with snow
// falling through the header.
export default function WinterFormalPage() {
  return (
    <div className="bg-frost-night text-white">
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
        <Aurora />
        <Snow />
        <Container className="pt-28 pb-20 md:pt-36 md:pb-28">
          <TransitionLink
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Upcoming Events
          </TransitionLink>

          <div className="mt-10 text-center">
            <p className="text-xs font-semibold tracking-[0.35em] text-frost-ice/80 uppercase sm:text-sm">
              UCL Volleyball Society presents
            </p>
            <h1
              className={`${formalFont.className} mt-6 bg-gradient-to-b from-white via-frost-ice to-frost-ice/50 bg-clip-text text-[clamp(4.5rem,17vw,12rem)] leading-[0.82] font-medium text-transparent italic`}
            >
              <span className="block pr-[0.5em]">Winter</span>
              <span className="block pl-[0.5em]">Formal</span>
            </h1>
            <Ornament className="mt-8" />

            <dl className="mx-auto mt-8 grid max-w-3xl gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-frost-gold/30">
              {[
                ["Date", winterFormal.date],
                ["Time", winterFormal.time],
                ["Venue", winterFormal.venue],
              ].map(([label, value]) => (
                <div key={label} className="px-4">
                  <dt className="text-xs font-semibold tracking-[0.3em] text-frost-gold uppercase">{label}</dt>
                  <dd className={`${formalFont.className} mt-2 text-2xl md:text-3xl`}>
                    <WithPlaceholders text={value} tone="light" />
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-10 text-sm font-semibold tracking-[0.2em] text-frost-ice/80 uppercase">
              {winterFormal.dressCode}
              <span aria-hidden="true" className="mx-3 text-frost-gold">
                ◆
              </span>
              {winterFormal.plusOnes}
            </p>

            <p className="mt-8 inline-flex items-center gap-3 rounded-full border border-frost-gold/40 bg-white/5 px-5 py-2 text-sm font-semibold backdrop-blur-sm">
              <span className="relative flex size-2.5">
                <span className="absolute inset-0 rounded-full bg-frost-gold opacity-75 motion-safe:animate-ping" />
                <span className="relative size-2.5 rounded-full bg-frost-gold" />
              </span>
              {winterFormal.ticketStatus}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <GoldLink href={ticketHref}>
                {winterFormal.ticketUrl ? "Buy Tickets" : "Get Tickets in the Group Chat"}
              </GoldLink>
              <a
                href="#evening"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-7 py-3 font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                See What&apos;s Included
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section id="evening" className="relative isolate overflow-hidden bg-frost-deep py-20 md:py-28">
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -z-10 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-frost-ice/10 blur-3xl"
        />
        <Container>
          <p className="text-center text-xs font-semibold tracking-[0.35em] text-frost-gold uppercase">
            What&apos;s included
          </p>
          <h2 className={`${formalFont.className} mt-4 text-center text-5xl italic md:text-7xl`}>The Evening</h2>

          {/* A printed menu card, with a gold double frame. */}
          <div className="mx-auto mt-12 max-w-2xl bg-frost-cream p-3 text-frost-night shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] md:p-4">
            <div className="border border-frost-gold px-6 py-12 text-center outline outline-1 outline-offset-4 outline-frost-gold/60 md:px-14 md:py-16">
              <p className={`${formalFont.className} text-2xl italic md:text-3xl`}>Menu</p>
              <Ornament className="mt-4" />
              <ol className="mt-10 space-y-10">
                {winterFormal.evening.map((item, i) => (
                  <li key={item.title}>
                    <p className={`${formalFont.className} text-lg font-semibold text-frost-gold`}>{roman[i]}</p>
                    <h3 className={`${formalFont.className} mt-1 text-3xl font-semibold md:text-4xl`}>{item.title}</h3>
                    <p className="mt-2 text-frost-night/70">{item.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden py-20 md:py-28">
        <Aurora />
        <Container className="grid items-center gap-16 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-semibold tracking-[0.35em] text-frost-gold uppercase">Tickets</p>
            <h2 className={`${formalFont.className} mt-4 text-5xl italic md:text-7xl`}>How to Get One</h2>
            <ol className="mt-10 space-y-8">
              {winterFormal.steps.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-4">
                  <span
                    className={`${formalFont.className} flex size-12 items-center justify-center rounded-full border border-frost-gold/60 text-2xl text-frost-gold italic`}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="mt-1 text-white/70">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10">
              <GoldLink href={site.whatsappUrl}>Join our WhatsApp</GoldLink>
            </div>
            <p className="mt-8 text-sm text-white/60">
              {winterFormal.accessibility}{" "}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(winterFormal.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-frost-ice underline underline-offset-4 hover:text-white"
              >
                {winterFormal.address}
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            </p>
          </div>
          <Ticket />
        </Container>
      </section>
    </div>
  );
}

// A paper ticket with a tear-off stub. Tilts straight when hovered.
function Ticket() {
  return (
    <div className="mx-auto w-full max-w-md -rotate-3 transition-transform duration-500 ease-[var(--ease-snap)] hover:rotate-0">
      <div className="relative grid grid-cols-[1fr_auto] rounded-2xl bg-frost-cream text-frost-night shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
        <div className="p-6 sm:p-8">
          <p className="text-[0.65rem] font-semibold tracking-[0.35em] text-frost-gold uppercase">Admit one</p>
          <p className={`${formalFont.className} mt-3 text-4xl leading-none font-semibold italic sm:text-5xl`}>
            Winter Formal
          </p>
          <p className="mt-2 text-sm text-frost-night/60">UCL Volleyball Society · {winterFormal.year}</p>
          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            {[
              ["Date", winterFormal.date],
              ["Venue", winterFormal.venue],
              ["Price", winterFormal.price],
              ["Dress", "Black tie"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[0.65rem] font-semibold tracking-[0.25em] text-frost-night/50 uppercase">{label}</dt>
                <dd className="mt-0.5 font-semibold">
                  <WithPlaceholders text={value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
        {/* The stub, behind a perforated line with a notch cut out at each end. */}
        <div className="relative flex flex-col items-center justify-between border-l-2 border-dashed border-frost-night/20 px-4 py-6 sm:px-5">
          <span aria-hidden="true" className="absolute -top-3 -left-3 size-6 rounded-full bg-frost-night" />
          <span aria-hidden="true" className="absolute -bottom-3 -left-3 size-6 rounded-full bg-frost-night" />
          <p className={`${formalFont.className} text-xl font-semibold italic [writing-mode:vertical-rl]`}>No. 001</p>
          <span
            aria-hidden="true"
            className="h-24 w-8 bg-[repeating-linear-gradient(0deg,currentColor_0_2px,transparent_2px_4px,currentColor_4px_5px,transparent_5px_8px)]"
          />
        </div>
      </div>
    </div>
  );
}

function GoldLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#f1dca4] to-frost-gold px-7 py-3 font-semibold text-frost-night shadow-[0_10px_30px_-10px_rgba(217,184,108,0.7)] transition-[translate,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-12px_rgba(217,184,108,0.9)]"
    >
      {children}
      <ArrowUpRight className="size-4" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

// A thin gold rule with a diamond in the middle.
function Ornament({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-frost-gold" />
      <span className="size-2 rotate-45 bg-frost-gold" />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-frost-gold" />
    </div>
  );
}

// Soft icy glows behind the content. Purely decorative.
function Aurora() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
      <div className="absolute -top-1/4 -left-1/4 size-[42rem] rounded-full bg-[#2b3f8f]/40 blur-3xl" />
      <div className="absolute -right-1/4 bottom-[-20%] size-[36rem] rounded-full bg-[#5b4b9a]/30 blur-3xl" />
      <div className="absolute top-1/3 left-1/2 size-[24rem] -translate-x-1/2 rounded-full bg-frost-ice/10 blur-3xl" />
    </div>
  );
}

// Snowflakes drifting down. Positions come from a fixed formula (not random), so they're the
// same every time. With "reduce motion" on, they stay still, scattered across the header.
// Each flake sits at the bottom of an invisible column as tall as the header, and the column is
// what moves (by a percentage of its own height), so the graphics card can animate it alone.
function Snow() {
  const pick = (i: number, n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  const flakes = Array.from({ length: 70 }, (_, i) => {
    const size = 2 + pick(i, 1) * 4;
    return {
      size,
      opacity: 0.3 + pick(i, 4) * 0.6,
      blur: size > 4.5,
      column: {
        left: `${(pick(i, 2) * 100).toFixed(2)}%`,
        width: size,
        translate: `0 ${(-(1 - pick(i, 3)) * 100).toFixed(2)}%`,
        animationDelay: `${(-pick(i, 5) * 20).toFixed(2)}s`,
        "--dur": `${(10 + pick(i, 6) * 14).toFixed(2)}s`,
        "--drift": `${((pick(i, 7) - 0.5) * 120).toFixed(0)}px`,
      } as CSSProperties,
    };
  });
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {flakes.map((flake, i) => (
        <span
          key={i}
          className="absolute inset-y-0 flex items-end motion-safe:animate-[snow-fall_var(--dur)_linear_infinite]"
          style={flake.column}
        >
          <span
            className={`block rounded-full bg-white ${flake.blur ? "blur-[1px]" : ""}`}
            style={{ width: flake.size, height: flake.size, opacity: flake.opacity }}
          />
        </span>
      ))}
    </div>
  );
}
