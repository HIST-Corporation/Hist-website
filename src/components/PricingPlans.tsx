// components/PricingPlans.tsx
// Pricing cards for a service detail page (used on /services/seo).
// The plans come from `pricing` in src/data/services.ts, so prices and features are edited there.
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Zap, ArrowRight } from "lucide-react";
import type { PricingPlan } from "@/data/services";

const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
   plans: PricingPlan[];
   /** Small label above the heading, e.g. "SEO Pricing" */
   kicker?: string;
   title?: string;
   subtitle?: string;
};

const PricingPlans = ({
   plans,
   kicker = "Pricing",
   title = "Our Pricing",
   subtitle = "Simple monthly plans. Pick the one that fits your goals — we'll tailor it to your business.",
}: Props) => (
   <section className="relative mb-20 overflow-hidden rounded-[32px] px-4 py-16 sm:px-8">
      {/* soft HIST background */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-hist-blue-50 via-white to-hist-blue-50" />
      <div aria-hidden className="absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-hist-blue/15 blur-3xl" />
      <div aria-hidden className="absolute -right-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-hist-yellow/20 blur-3xl" />

      {/* Heading */}
      <motion.div
         initial={{ opacity: 0, y: 24 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true, amount: 0.4 }}
         transition={{ duration: 0.8, ease: EASE }}
         className="mb-14 text-center"
      >
         <div className="mb-4 inline-flex items-center rounded-full bg-hist-yellow px-4 py-1.5 text-sm font-semibold text-hist-blue">
            {kicker}
         </div>
         <h2 className="font-allstar text-4xl font-bold tracking-tight text-hist-blue-800 md:text-5xl">{title}</h2>
         <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">{subtitle}</p>
      </motion.div>

      {/* Cards */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
         {plans.map((plan, i) => {
            const hot = !!plan.popular;
            return (
               <motion.article
                  key={plan.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}
                  className={`group relative flex flex-col rounded-[28px] p-8 transition-all duration-300 hover:-translate-y-2 sm:p-10 ${
                     hot
                        ? "bg-gradient-to-br from-hist-blue via-hist-blue-600 to-hist-blue-800 text-white shadow-[0_30px_70px_-20px_rgba(61,79,138,0.65)] lg:-my-3 lg:py-12"
                        : "border border-hist-blue-100 bg-white text-gray-900 shadow-[0_20px_50px_-25px_rgba(61,79,138,0.35)] hover:shadow-[0_30px_60px_-25px_rgba(61,79,138,0.45)]"
                  }`}
               >
                  {hot && (
                     <div className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border-4 border-white bg-hist-yellow px-4 py-1.5 text-sm font-bold text-hist-blue-800 shadow-md">
                        <Zap className="h-4 w-4" fill="currentColor" />
                        Most Popular
                     </div>
                  )}

                  <h3 className={`text-2xl font-bold sm:text-3xl ${hot ? "text-white" : "text-hist-blue-800"}`}>{plan.name}</h3>
                  <p className={`mt-3 leading-relaxed ${hot ? "text-white/80" : "text-gray-600"}`}>{plan.description}</p>

                  <div className="mt-7 flex items-baseline gap-2">
                     <span className={`text-4xl font-bold tracking-tight sm:text-[2.6rem] ${hot ? "text-white" : "text-gray-900"}`}>
                        {plan.price}
                     </span>
                     <span className={hot ? "text-white/70" : "text-gray-500"}>{plan.period}</span>
                  </div>

                  <div className={`my-7 h-px ${hot ? "bg-white/20" : "bg-hist-blue-100"}`} />

                  <ul className="flex-1 space-y-3.5">
                     {plan.features.map((f, k) => {
                        const isIntro = k === 0 && /^everything in/i.test(f);
                        return (
                           <li key={f} className="flex items-start gap-3">
                              <span
                                 className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                    hot ? "bg-hist-yellow text-hist-blue-800" : "bg-hist-blue-100 text-hist-blue"
                                 }`}
                              >
                                 <Check className="h-3.5 w-3.5" strokeWidth={3} />
                              </span>
                              <span
                                 className={`${isIntro ? "font-semibold" : ""} ${hot ? "text-white/95" : "text-gray-700"}`}
                              >
                                 {f}
                              </span>
                           </li>
                        );
                     })}
                  </ul>

                  <Link
                     to="/contact"
                     className={`mt-9 flex items-center justify-center gap-2 rounded-full py-4 text-base font-semibold transition-all duration-300 ${
                        hot
                           ? "bg-white text-hist-blue-800 hover:bg-hist-yellow"
                           : "bg-hist-blue-800 text-white hover:bg-hist-blue"
                     }`}
                  >
                     Contact Sales
                     <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
               </motion.article>
            );
         })}
      </div>
   </section>
);

export default PricingPlans;
