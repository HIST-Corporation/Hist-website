// Services section — "Comprehensive IT Solutions"
// Desktop (≥1280px): the section is pinned while you scroll; each scroll step slides the
// next service open, one by one. Clicking a closed pill jumps to that service.
// Phones / tablets: tabs above the open service (auto-advances, tap a tab to choose).
import {
   Code,
   Briefcase,
   Settings,
   Star,
   Grid2x2,
   Image as ImageIcon,
   Calendar,
   Heart,
   ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services as serviceData } from "@/data/services";

// Photo, long description and benefits come from the same data file the detail pages use
const detailFor = (id: string) => serviceData.find((s) => s.id === id);

const services = [
   {
      id: "saas-product-development",
      icon: Code,
      title: "SaaS Product Development",
      shortDescription:
         "End-to-end SaaS solutions with scalable architecture, user management, and modern UI/UX design.",
      features: ["Multi-tenant Architecture", "API Development", "Cloud Integration"],
   },
   {
      id: "website-app-development",
      icon: Grid2x2,
      title: "Website & App Development",
      shortDescription: "Responsive websites and mobile applications built with cutting-edge technologies.",
      features: ["React/Next.js", "Flutter Apps", "PWA Development"],
   },
   {
      id: "custom-software",
      icon: Settings,
      title: "Custom Software Solutions",
      shortDescription: "Tailored software applications designed to solve specific business challenges.",
      features: ["Business Automation", "Custom CRM/ERP", "Integration Solutions"],
   },
   {
      id: "it-consulting",
      icon: Briefcase,
      title: "IT Consulting",
      shortDescription: "Strategic technology consulting to optimize your IT infrastructure and processes.",
      features: ["Digital Strategy", "System Architecture", "Technology Audit"],
   },
   {
      id: "ai-ml-development",
      icon: Star,
      title: "AI/ML Development",
      shortDescription: "Intelligent solutions powered by artificial intelligence and machine learning.",
      features: ["Predictive Analytics", "Chatbots", "Data Processing"],
   },
   {
      id: "ui-ux-design",
      icon: ImageIcon,
      title: "UI/UX Design",
      shortDescription: "User-centered design creating intuitive and engaging digital experiences.",
      features: ["User Research", "Prototyping", "Design Systems"],
   },
   {
      id: "maintenance-support",
      icon: Heart,
      title: "Maintenance & Support",
      shortDescription: "24/7 technical support and maintenance services for your digital assets.",
      features: ["Bug Fixes", "Performance Optimization", "Security Updates"],
   },
   {
      id: "cloud-services",
      icon: Calendar,
      title: "Cloud Services",
      shortDescription: "Cloud migration, deployment, and management services for modern infrastructure.",
      features: ["AWS/Azure Setup", "DevOps", "Cloud Security"],
   },
];

// Colours for the closed pills, light → dark (HIST blue family)
const pillColors = ["#5069B1", "#4559A0", "#3A4A8F", "#2F3A7E", "#242B6D", "#1B2158", "#131740", "#0C0F2B"];

const AUTOPLAY_MS = 8000; // phones / tablets only
const pad = (n: number) => String(n).padStart(2, "0");
const N = services.length;

// Smooth "settle" easing for the panel animations, and a slow in-out for the pills
const EASE = [0.22, 1, 0.36, 1] as const;
const PILL_EASE = [0.65, 0, 0.35, 1] as const;
const PILL_DURATION = 1;

// ---- Scroll timeline for the pinned desktop version (0 → 1 through the section) ----
const START = 0.03;
const END = 0.97;
const SCROLL_PER_SERVICE_VH = 120; // how much scrolling opens the next service (bigger = slower)
const SECTION_HEIGHT_VH = 100 + (N - 1) * SCROLL_PER_SERVICE_VH;
const progressToIndex = (p: number) =>
   Math.min(N - 1, Math.max(0, Math.floor(((p - START) / (END - START)) * N)));
// middle of service i's scroll slot (used when a pill is clicked)
const indexToProgress = (i: number) => START + ((i + 0.5) / N) * (END - START);

// true on screens ≥ 1280px wide (where the accordion row is shown)
const useIsDesktop = () => {
   const query = "(min-width: 1280px)";
   const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
   useEffect(() => {
      const mq = window.matchMedia(query);
      const onChange = () => setMatch(mq.matches);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
   }, []);
   return match;
};

const Services = () => {
   const isDesktop = useIsDesktop();
   const reduceMotion = useReducedMotion();
   const pinned = isDesktop && !reduceMotion; // scroll-driven version

   // which service is open, and which way we moved (1 = forward, -1 = back) for the animations
   const [{ active, dir }, setState] = useState({ active: 0, dir: 1 });
   const setActive = (next: number | ((a: number) => number)) =>
      setState((s) => {
         const i = typeof next === "function" ? next(s.active) : next;
         return i === s.active ? s : { active: i, dir: i > s.active ? 1 : -1 };
      });
   const [paused, setPaused] = useState(false);

   // --- scroll-driven (desktop) ---
   const sectionRef = useRef<HTMLDivElement>(null);
   const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
   const barWidth = useTransform(scrollYProgress, [START, END], ["0%", "100%"]);
   useMotionValueEvent(scrollYProgress, "change", (p) => {
      if (!pinned) return;
      const i = progressToIndex(p);
      setActive(i);
   });

   const open = (i: number) => {
      const el = sectionRef.current;
      if (!pinned || !el) {
         setActive(i);
         return;
      }
      const top = el.getBoundingClientRect().top + window.scrollY;
      const run = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + indexToProgress(i) * run, behavior: "smooth" });
   };

   // --- auto-advance (phones / tablets only); pauses while touched / hovered ---
   useEffect(() => {
      if (isDesktop || paused || reduceMotion) return;
      const t = setTimeout(() => setActive((a) => (a + 1) % N), AUTOPLAY_MS);
      return () => clearTimeout(t);
   }, [active, paused, isDesktop, reduceMotion]);

   const current = services[active];
   const detail = detailFor(current.id);
   const Icon = current.icon;

   // The open panel — same content on mobile and desktop.
   // `key={active}` restarts the entrance animation every time a new service opens.
   const fadeUp = (delay: number) => ({
      initial: { opacity: 0, y: 28 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.9, ease: EASE, delay },
   });
   const ExpandedContent = (
      <div key={active} className="relative grid h-full grid-cols-1 gap-10 md:grid-cols-[1fr_1.1fr] xl:gap-12">
         {/* big outlined number gliding in behind the panel */}
         <motion.span
            aria-hidden
            initial={{ opacity: 0, x: dir * 160 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.4, ease: EASE }}
            className="pointer-events-none absolute -bottom-8 right-0 hidden select-none font-allstar text-[12rem] font-bold leading-none text-transparent xl:block 2xl:text-[14rem]"
            style={{ WebkitTextStroke: "2px rgba(80,105,177,0.10)" }}
         >
            {pad(active + 1)}
         </motion.span>

         {/* Left column: number, title, subtitle, description, button */}
         <div className="relative flex flex-col justify-center">
            {/* number + title slide up from behind a mask */}
            <div className="overflow-hidden">
               <motion.div
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, ease: EASE }}
                  className="font-allstar text-7xl font-bold leading-none tracking-tight text-hist-blue md:text-8xl xl:text-7xl 2xl:text-8xl [@media(min-width:1280px)_and_(max-height:820px)]:text-6xl"
               >
                  {pad(active + 1)}
               </motion.div>
            </div>

            <div className="mt-4 overflow-hidden pb-1">
               <motion.div initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1, ease: EASE, delay: 0.1 }}>
                  <Link
                     to={`/services/${current.id}`}
                     className="group block text-3xl font-bold tracking-tight text-gray-900 hover:text-hist-blue md:text-4xl [@media(min-width:1280px)_and_(max-height:820px)]:text-3xl"
                  >
                     {current.title}
                     <ArrowUpRight
                        className="ml-2 inline-block h-8 w-8 align-[-0.1em] text-hist-blue transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                        strokeWidth={2.5}
                     />
                  </Link>
               </motion.div>
            </div>

            {/* growing accent line */}
            <motion.div
               initial={{ scaleX: 0 }}
               animate={{ scaleX: 1 }}
               transition={{ duration: 1.1, ease: EASE, delay: 0.25 }}
               className="mt-4 h-1 w-20 origin-left rounded-full bg-gradient-to-r from-hist-blue to-hist-yellow"
            />

            <motion.p {...fadeUp(0.3)} className="mt-4 text-lg font-semibold leading-snug text-gray-900">
               {current.shortDescription}
            </motion.p>

            <motion.p {...fadeUp(0.42)} className="mt-3 line-clamp-5 text-base leading-relaxed text-gray-600 xl:line-clamp-3 2xl:line-clamp-4 [@media(min-width:1280px)_and_(max-height:820px)]:hidden">
               {detail?.longDescription ?? current.shortDescription}
            </motion.p>

            <motion.div {...fadeUp(0.54)}>
               <Link to={`/services/${current.id}`} className="group mt-6 inline-flex w-fit items-center">
                  <span className="rounded-full border-2 border-hist-blue px-7 py-3 text-base font-semibold text-gray-900 transition-colors group-hover:bg-hist-blue group-hover:text-white">
                     View service
                  </span>
                  <span className="ml-2 flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 border-hist-blue/40 text-hist-blue transition-transform group-hover:translate-x-1">
                     <ArrowRight className="h-5 w-5" />
                  </span>
               </Link>
            </motion.div>
         </div>

         {/* Right column: photo in a browser-window frame + details table */}
         <div className="relative flex flex-col justify-center">
            <motion.div
               initial={{ opacity: 0, y: 40, rotate: dir * 2 }}
               animate={{ opacity: 1, y: 0, rotate: 0 }}
               transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
               className="overflow-hidden rounded-3xl bg-white p-3 shadow-[0_20px_50px_-15px_rgba(36,43,109,0.3)] ring-1 ring-gray-100"
            >
               <div className="flex items-center gap-1.5 px-2 pb-3 pt-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-hist-yellow" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                  <span className="ml-3 h-2 flex-1 rounded-full bg-gray-100" />
               </div>
               {/* curtain reveal + slow zoom-out of the photo */}
               <motion.div
                  initial={{ clipPath: dir > 0 ? "inset(0% 100% 0% 0% round 16px)" : "inset(0% 0% 0% 100% round 16px)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
                  transition={{ duration: 1.2, ease: EASE, delay: 0.25 }}
                  className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-hist-gradient [@media(min-width:1280px)_and_(max-height:820px)]:aspect-[16/8]"
               >
                  {/* icon shows if the photo is missing or still loading */}
                  <Icon className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-white/70" />
                  {detail?.image && (
                     <motion.img
                        src={detail.image}
                        alt={current.title}
                        initial={{ scale: 1.25 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.8, ease: EASE, delay: 0.25 }}
                        className="relative h-full w-full object-cover"
                        onError={(e) => (e.currentTarget.style.display = "none")}
                     />
                  )}
               </motion.div>
            </motion.div>

            <dl className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
               {[
                  ["Key features", current.features.join(", ")],
                  ["Benefits", (detail?.benefits ?? []).slice(0, 2).join(", ") || "—"],
               ].map(([label, value], k) => (
                  <motion.div
                     key={label}
                     initial={{ opacity: 0, x: dir * 40 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ duration: 0.9, ease: EASE, delay: 0.5 + k * 0.12 }}
                     className={`grid grid-cols-[130px_1fr] items-start gap-4 py-3.5 ${k === 1 ? "[@media(min-width:1280px)_and_(max-height:820px)]:hidden" : ""}`}
                  >
                     <dt className="pt-0.5 text-sm font-semibold uppercase tracking-widest text-gray-500">{label}</dt>
                     <dd className="line-clamp-3 text-base leading-snug text-gray-900">{value}</dd>
                  </motion.div>
               ))}
            </dl>
         </div>
      </div>
   );

   const Header = (
      <div className="text-center">
         <div className="mb-4 inline-flex items-center rounded-full bg-hist-yellow px-4 py-1.5 text-sm font-semibold text-hist-blue">
            Our Services
         </div>
         <h2 className="font-allstar text-3xl font-bold text-gray-900 md:text-5xl">
            Comprehensive
            <span className="text-gradient"> IT Solutions</span>
         </h2>
         <p className="mx-auto mt-4 max-w-3xl text-base text-gray-600 sm:text-xl xl:text-lg [@media(min-width:1280px)_and_(max-height:820px)]:hidden">
            From custom software development to AI-powered solutions, we offer a complete suite of IT services
            designed to accelerate your digital transformation journey.
         </p>
      </div>
   );

   // Desktop accordion row (open panel + vertical pills)
   const Accordion = (
      <div className={`flex gap-2.5 ${pinned ? "h-[clamp(450px,calc(100vh-310px),580px)]" : "h-[660px]"}`}>
         {services.map((s, i) => {
            if (i === active) {
               return (
                  <motion.div
                     layout
                     key={s.id}
                     transition={{ duration: PILL_DURATION, ease: PILL_EASE }}
                     className="min-w-0 flex-1 overflow-hidden px-4 py-2 2xl:px-8"
                  >
                     {ExpandedContent}
                  </motion.div>
               );
            }
            return (
               <motion.button
                  layout
                  key={s.id}
                  type="button"
                  onClick={() => open(i)}
                  transition={{ duration: PILL_DURATION, ease: PILL_EASE }}
                  style={{ backgroundColor: pillColors[i % pillColors.length] }}
                  className="flex w-[58px] shrink-0 items-end justify-center overflow-hidden rounded-[30px] pb-8 text-white transition-[filter] hover:brightness-125 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-hist-yellow 2xl:w-[68px] 2xl:rounded-[34px]"
                  aria-label={`Open ${s.title}`}
               >
                  <span className="whitespace-nowrap text-lg font-bold tracking-tight [writing-mode:vertical-rl] rotate-180 2xl:text-xl">
                     {pad(i + 1)} {s.title}
                  </span>
               </motion.button>
            );
         })}
      </div>
   );

   const Cta = (
      <div className="text-center">
         <Link to="/contact" className="group inline-flex items-center" aria-label="Get in touch">
            <span className="rounded-full bg-hist-gradient px-8 py-3.5 font-semibold text-white transition-shadow group-hover:shadow-lg">
               Get in Touch
            </span>
            <span className="-ml-1 flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 border-hist-blue/40 text-hist-blue transition-transform group-hover:translate-x-1">
               <ArrowRight className="h-5 w-5" />
            </span>
         </Link>
      </div>
   );

   // ---------- Desktop: pinned, scroll-driven ----------
   if (pinned) {
      return (
         <section id="services" className="bg-gray-50">
            <div ref={sectionRef} className="relative" style={{ height: `${SECTION_HEIGHT_VH}vh` }}>
               <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pb-6 pt-20">
                  <div className="mx-auto w-full max-w-[1440px] px-8">
                     {Header}

                     {/* progress: 01 ───── 08 */}
                     <div className="mx-auto mb-6 mt-5 flex max-w-md items-center gap-4">
                        <span className="font-allstar text-sm font-bold tabular-nums text-hist-blue">{pad(active + 1)}</span>
                        <div className="h-1 flex-1 overflow-hidden rounded-full bg-hist-blue-100">
                           <motion.div className="h-full rounded-full bg-hist-gradient" style={{ width: barWidth }} />
                        </div>
                        <span className="font-allstar text-sm font-bold tabular-nums text-gray-400">{pad(N)}</span>
                        <motion.span
                           aria-hidden
                           animate={{ opacity: active === 0 ? 1 : 0, y: [0, 4, 0] }}
                           transition={{ opacity: { duration: 0.4 }, y: { duration: 1.4, repeat: Infinity, ease: "easeInOut" } }}
                           className="flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-hist-blue"
                        >
                           Scroll
                           <ArrowRight className="h-3.5 w-3.5 rotate-90" />
                        </motion.span>
                     </div>

                     {Accordion}
                  </div>
               </div>
            </div>
            <div className="pb-20 pt-6">{Cta}</div>
         </section>
      );
   }

   // ---------- Phones / tablets (and reduced motion) ----------
   return (
      <section
         id="services"
         className="bg-gray-50 py-20"
         onMouseEnter={() => setPaused(true)}
         onMouseLeave={() => setPaused(false)}
         onTouchStart={() => setPaused(true)}
      >
         {/* ref here only so the scroll hook always has an element to watch */}
         <div ref={sectionRef} className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="mb-12">{Header}</div>

            {isDesktop ? (
               Accordion
            ) : (
               <>
                  <div className="hide-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4">
                     {services.map((s, i) => (
                        <button
                           key={s.id}
                           type="button"
                           onClick={() => open(i)}
                           className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                              i === active ? "bg-hist-blue text-white" : "bg-white text-gray-700 ring-1 ring-gray-200"
                           }`}
                        >
                           {pad(i + 1)} {s.title}
                        </button>
                     ))}
                  </div>
                  {ExpandedContent}
               </>
            )}

            <div className="mt-14">{Cta}</div>
         </div>
      </section>
   );
};

export default Services;
