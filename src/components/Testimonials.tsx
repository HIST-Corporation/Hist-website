// components/Testimonials.tsx
// "What Our Clients Say" — pinned, scroll-driven review deck in HIST colours.
//
//  • The heading always stays visible at the top.
//  • The review card sits in the middle of the screen; the next cards peek out behind it.
//  • Scrolling throws the top card sideways (alternating left / right, with a tilt) and brings the next one forward.
//    Each card rests in the centre for a moment before the next change.
//  • Below the card: a counter, client photos (click to jump) and a progress bar.
//
// CLIENT PHOTOS: put each photo in  public/testimonials/  using the file name in `image`
// below (e.g. public/testimonials/bibek-regmi.jpg). Until a photo exists the card shows
// the client's initials instead.
import React, { useRef, useState } from "react";
import {
   motion,
   MotionValue,
   useMotionValueEvent,
   useReducedMotion,
   useScroll,
   useTransform,
} from "framer-motion";

type Testimonial = {
   name: string;
   role: string;
   rating: number;
   image: string;
   content: string;
};

const testimonials: Testimonial[] = [
   {
      name: "Bibek Regmi",
      role: "Managing Director, NLPRC",
      rating: 5,
      image: "/testimonials/bibek-regmi.jpg",
      content:
         "House of Information Science and Technology is the best website design and development company in Nepal with highly qualified IT staff. The company offers follow-up services even after project completion.",
   },
   {
      name: "Shreeram Dhakal",
      role: "Chairman, NIMS Group Clinic",
      rating: 5,
      image: "/testimonials/shreeram-dhakal.jpg",
      content:
         "House of Information Science and Technology has been a game-changer for us. Their Social Media Marketing and Website Development services have transformed our online presence. We're incredibly grateful for their expertise.",
   },
   {
      name: "Sulav Prasad Pudasaini",
      role: "Founder/CEO, Eduzeit Network",
      rating: 5,
      image: "/testimonials/sulav-prasad-pudasaini.jpg",
      content:
         "House of Information Science and Technology has a very unique team that works professionally and understands customer needs. It's very worthy to be their customer due to timely relevant services. Very thankful for their reliable support.",
   },
   {
      name: "Ram Prasad K.C.",
      role: "Director, Himalayan Tech",
      rating: 5,
      image: "/testimonials/ram-prasad-kc.jpg",
      content:
         "Working with House of Information Science and Technology was a transformative experience. Their technical expertise and commitment to quality exceeded our expectations. The team delivered our project on time.",
   },
   {
      name: "Sunita Sharma",
      role: "CEO, Digital Nepal Pvt. Ltd.",
      rating: 5,
      image: "/testimonials/sunita-sharma.jpg",
      content:
         "The team at House of Information Science and Technology demonstrated exceptional professionalism and technical knowledge. They understood our requirements perfectly and delivered a solution that improved our efficiency.",
   },
   {
      name: "Krishna Bahadur Thapa",
      role: "CTO, CloudTech Innovations",
      rating: 5,
      image: "/testimonials/krishna-bahadur-thapa.jpg",
      content:
         "We've partnered with House of Information Science and Technology for multiple projects, and they consistently deliver outstanding results. Their innovative approach and attention to detail make them a trusted technology partner.",
   },
];

const N = testimonials.length;

// ---- Scroll timeline (0 → 1 = progress through the pinned section) ----
const START = 0.06; // first card change begins
const END = 0.94; // last card is on top
const SCROLL_PER_CARD_VH = 75; // how much scrolling moves one card
const SECTION_HEIGHT_VH = 100 + (N - 1) * SCROLL_PER_CARD_VH + 40;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (v: number) => (v < 0.5 ? 2 * v * v : 1 - Math.pow(-2 * v + 2, 2) / 2);

// Scroll progress → "which card is on top" as a float (0 … N-1).
// Each step holds still at its start and end, so cards rest in the centre.
const progressToIndex = (p: number) => {
   const t = clamp01((p - START) / (END - START)) * (N - 1);
   const k = Math.min(Math.floor(t), N - 2);
   const frac = t - k;
   return k + easeInOut(clamp01((frac - 0.2) / 0.6));
};
// Inverse used by the photo buttons: the scroll progress where card i rests on top
const indexToProgress = (i: number) => START + (i / (N - 1)) * (END - START);

const pad = (n: number) => String(n).padStart(2, "0");
const initials = (name: string) =>
   name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0])
      .join("")
      .toUpperCase();

// ---------------------------------------------------------------------------------
// Small pieces
// ---------------------------------------------------------------------------------
const Avatar = ({ t, size }: { t: Testimonial; size: number }) => {
   const [failed, setFailed] = useState(false);
   return (
      <span
         className="relative block shrink-0 overflow-hidden rounded-full bg-hist-gradient"
         style={{ width: size, height: size }}
      >
         {!failed ? (
            <img
               src={t.image}
               alt=""
               loading="lazy"
               className="h-full w-full object-cover"
               onError={() => setFailed(true)}
            />
         ) : (
            <span
               className="flex h-full w-full items-center justify-center font-bold text-white"
               style={{ fontSize: size * 0.34 }}
            >
               {initials(t.name)}
            </span>
         )}
      </span>
   );
};

const Stars = ({ count }: { count: number }) => (
   <div className="absolute bottom-6 right-8 flex gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
         <svg key={i} viewBox="0 0 24 24" width={20} height={20} aria-hidden>
            <path
               fill={i < count ? "#FBD506" : "#E5E7EB"}
               d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.787 1.402 8.168L12 18.896 4.664 23.166l1.402-8.168L.132 9.211l8.2-1.193z"
            />
         </svg>
      ))}
   </div>
);

// The review card — everything centred. A review too long for the card scrolls inside it;
// the styled scrollbar stays visible so it is clear there is more to read.
const ReviewCard = ({ t, focusable = true }: { t: Testimonial; focusable?: boolean }) => (
   <article className="relative flex h-full flex-col items-center justify-center rounded-[32px] border border-hist-blue-100 bg-white px-6 pb-8 pt-12 text-center shadow-[0_30px_70px_-25px_rgba(61,79,138,0.45)] sm:px-12">
      <div className="absolute inset-x-10 top-0 h-1 rounded-b-full bg-gradient-to-r from-hist-blue via-hist-blue-light to-hist-yellow" />

      <blockquote
         tabIndex={focusable ? 0 : -1}
         className="mt-5 min-h-0 max-w-[580px] overflow-y-auto pr-3 text-[15px] font-medium leading-relaxed text-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hist-blue-200 sm:text-xl sm:leading-relaxed [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-hist-blue-200 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:w-1.5"
      >
         {t.content}
      </blockquote>

      <div className="mt-7 flex w-full shrink-0 items-center gap-4 self-start pl-2 text-left sm:pl-4">
         <span className="rounded-full p-[3px] ring-2 ring-hist-yellow">
            <Avatar t={t} size={52} />
         </span>
         <div className="text-left">
            <div className="text-lg font-bold leading-tight text-gray-900">{t.name}</div>
            <div className="text-sm font-medium text-hist-blue">{t.role}</div>
         </div>
      </div>
      <Stars count={t.rating} />
   </article>
);

// One card in the deck. d = distance from the top of the deck (0 = on top).
const DeckCard = ({ t, i, index, active }: { t: Testimonial; i: number; index: MotionValue<number>; active: boolean }) => {
   const d = useTransform(index, (v) => i - v);
   const tilt = i % 2 === 0 ? -1 : 1;

   // Waiting in the deck (v ≥ 0): stacked a little lower and smaller, slightly tilted.
   // Leaving (v < 0): thrown sideways — alternating left / right — so it never covers the heading.
   const y = useTransform(d, (v) => (v >= 0 ? `${Math.min(v, 2) * 14}px` : `${-v * 40}px`));
   const x = useTransform(d, (v) => (v >= 0 ? "0vw" : `${v * 110 * -tilt}vw`));
   const scale = useTransform(d, (v) => (v >= 0 ? 1 - Math.min(v, 2) * 0.05 : 1 + v * 0.08));
   const rotate = useTransform(d, (v) => (v >= 0 ? tilt * Math.min(v, 1) * 2.5 : v * 16 * -tilt));
   const opacity = useTransform(d, (v) => (v >= 0 ? clamp01(3 - v) : clamp01(1 + v * 2.8)));
   // cards behind the top one are slightly washed out so the top card stands out
   const veil = useTransform(d, (v) => (v > 0 ? Math.min(v * 1.5, 1) * 0.9 : 0));

   return (
      <motion.div
         className="absolute inset-0"
         style={{ y, x, scale, rotate, opacity, zIndex: N - i, transformOrigin: "50% 100%" }}
      >
         <ReviewCard t={t} focusable={active} />
         <motion.div
            className="pointer-events-none absolute inset-0 rounded-[32px] bg-hist-blue-50"
            style={{ opacity: veil }}
         />
      </motion.div>
   );
};

// Light HIST background: soft blue → white, blurred blue & yellow glows, dot grid
const Backdrop = () => (
   <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-hist-blue-50 via-white to-hist-blue-50" />
      <div className="absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-hist-blue/20 blur-3xl" />
      <div className="absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-hist-yellow/25 blur-3xl" />
      <div className="absolute bottom-0 left-1/2 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-hist-blue-200/40 blur-3xl" />
      <div
         className="absolute inset-0 opacity-60"
         style={{
            backgroundImage: "radial-gradient(rgba(80,105,177,0.18) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, black, transparent 85%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, black, transparent 85%)",
         }}
      />
   </div>
);

const Heading = () => (
   <div className="relative z-20 text-center">
      <div className="mb-3 inline-flex items-center rounded-full bg-hist-yellow px-4 py-1.5 text-sm font-semibold text-hist-blue sm:mb-4">
         Testimonials
      </div>
      <h2 className="font-allstar text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
         What Our <span className="text-gradient">Clients Say</span>
      </h2>
      <p className="mx-auto mt-3 hidden max-w-2xl text-base text-gray-600 sm:block md:text-lg">
         Real feedback from businesses across Nepal that trust HIST with their technology.
      </p>
   </div>
);

// ---------------------------------------------------------------------------------
// Section
// ---------------------------------------------------------------------------------
const Testimonials = () => {
   const reduceMotion = useReducedMotion();
   const sectionRef = useRef<HTMLElement>(null);
   const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
   const index = useTransform(scrollYProgress, progressToIndex);
   const barWidth = useTransform(index, (v) => `${((v + 1) / N) * 100}%`);

   const [active, setActive] = useState(0);
   useMotionValueEvent(index, "change", (v) => setActive(Math.round(v)));

   // Clicking a client photo scrolls to the spot where their card rests on top
   const goTo = (i: number) => {
      const el = sectionRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const run = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + indexToProgress(i) * run, behavior: "smooth" });
   };

   // Users who ask their device for less motion get a plain list
   if (reduceMotion) {
      return (
         <section className="relative py-24">
            <Backdrop />
            <div className="container relative mx-auto px-4">
               <Heading />
               <div className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
                  {testimonials.map((t) => (
                     <ReviewCard key={t.name} t={t} />
                  ))}
               </div>
            </div>
         </section>
      );
   }

   return (
      <section ref={sectionRef} className="relative" style={{ height: `${SECTION_HEIGHT_VH}vh` }}>
         <div className="sticky top-0 h-screen overflow-hidden">
            <Backdrop />

            {/* pt leaves room for the site's sticky header */}
            <div className="relative flex h-full flex-col items-center justify-center gap-12 px-4 pb-6 pt-20 sm:gap-14">
               <Heading />

               {/* Card deck — centred */}
               <div className="relative h-[clamp(350px,48vh,410px)] w-full max-w-[720px]">
                  {testimonials.map((t, i) => (
                     <DeckCard key={t.name} t={t} i={i} index={index} active={i === active} />
                  ))}
               </div>

               {/* Counter, client photos, progress */}
               <div className="relative z-20 flex w-full max-w-[720px] flex-col items-center gap-4">
                  <div className="flex items-center gap-4 sm:gap-6">
                     <span className="w-14 text-right font-allstar text-lg font-bold tabular-nums text-hist-blue">
                        {pad(active + 1)}
                     </span>
                     <div className="flex items-center gap-1.5 sm:gap-2.5">
                        {testimonials.map((t, i) => (
                           <button
                              key={t.name}
                              type="button"
                              onClick={() => goTo(i)}
                              aria-label={`Show review from ${t.name}`}
                              aria-current={i === active}
                              className={`rounded-full p-[2px] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hist-blue ${
                                 i === active
                                    ? "scale-110 ring-2 ring-hist-yellow"
                                    : "opacity-50 grayscale hover:opacity-90 hover:grayscale-0"
                              }`}
                           >
                              <Avatar t={t} size={36} />
                           </button>
                        ))}
                     </div>
                     <span className="w-14 font-allstar text-lg font-bold tabular-nums text-gray-400">{pad(N)}</span>
                  </div>
                  <div className="h-1 w-48 overflow-hidden rounded-full bg-hist-blue-100 sm:w-64">
                     <motion.div className="h-full rounded-full bg-hist-gradient" style={{ width: barWidth }} />
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

export default Testimonials;
