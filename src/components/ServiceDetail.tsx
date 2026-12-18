// ServiceDetail.tsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
   ChevronLeft,
   ArrowRight,
   ArrowLeft,
   Check,
   Search,
   BarChart2,
   Target,
   Layers,
   TrendingUp,
   Shield,
   Award,
   Sprout,
   Megaphone,
   Wallet,
   Timer,
   Users,
   PieChart,
   Globe,
   Mail,
   Smartphone,
} from "lucide-react";
import { services } from "@/data/services";
import PricingPlans from "@/components/PricingPlans";

const ServiceDetail = () => {
   const { serviceId } = useParams();
   const service = services.find((s) => s.id === serviceId);

   // If a photo link fails to load, fall back to the icon box instead of showing a broken image
   const [headerImgFailed, setHeaderImgFailed] = useState(false);
   const [teamImgFailed, setTeamImgFailed] = useState(false);

   useEffect(() => {
      window.scrollTo(0, 0);
      setHeaderImgFailed(false);
      setTeamImgFailed(false);
   }, [serviceId]);

   if (!service) {
      return (
         <div className="text-center py-20">
            <h2 className="text-2xl font-bold mb-4">Service not found</h2>
            <Button asChild>
               <Link to="/">Back to Home</Link>
            </Button>
         </div>
      );
   }

   const currentIndex = services.findIndex((s) => s.id === serviceId);
   const nextService = services[(currentIndex + 1) % services.length];
   const prevService = services[(currentIndex - 1 + services.length) % services.length];

   // Special UI for SEO and Digital Marketing
   const isMarketingService = serviceId === "seo" || serviceId === "digital-marketing";

   return (
      <div
         className={`min-h-screen py-16 ${
            isMarketingService
               ? "bg-gradient-to-b from-blue-50 to-white"
               : "bg-gradient-to-b from-hist-blue-50 to-white"
         }`}
      >
         <div className="container mx-auto px-4 max-w-8xl">
            <div className="mb-8">
               <Button
                  asChild
                  variant="link"
                  className={`px-0 ${isMarketingService ? "text-blue-600" : "text-hist-blue"} hover:no-underline`}
               >
                  <Link to="/services" className="flex items-center">
                     <ChevronLeft className="mr-2 h-4 w-4" />
                     All Services
                  </Link>
               </Button>
            </div>

            {/* Service Header with Image - Different for marketing */}
            {isMarketingService ? (
               <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                  <div>
                     <div
                        className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold mb-6 ${
                           serviceId === "seo" ? "bg-hist-blue-100 text-hist-blue-800" : "bg-hist-blue-100 text-hist-blue-800"
                        }`}
                     >
                        {serviceId === "seo" ? "SEO Service" : "Marketing Service"}
                     </div>
                     <h1
                        className={`text-4xl md:text-5xl font-bold mb-6 ${
                           serviceId === "seo" ? "text-hist-blue-800" : "text-hist-blue-800"
                        }`}
                     >
                        {service.title}
                     </h1>
                     <p className="text-lg text-gray-700 mb-8 leading-relaxed">{service.longDescription}</p>
                     <div className="flex flex-wrap gap-4 mb-8">
                        {service.features.map((feature, idx) => (
                           <div key={idx} className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm">
                              <Check className="h-5 w-5 text-hist-blue-500 mr-2" />
                              <span className="text-gray-700">{feature}</span>
                           </div>
                        ))}
                     </div>
                     <Button
                        asChild
                        className={`px-8 py-6 text-lg transition-all duration-300 transform hover:-translate-y-1 ${
                           serviceId === "seo" ? "bg-hist-blue-600 hover:bg-hist-blue-700" : "bg-hist-blue-600 hover:bg-hist-blue-700"
                        }`}
                     >
                        <Link to="/contact">Get Started</Link>
                     </Button>
                  </div>

                  <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                     {service.image && !headerImgFailed ? (
                        <>
                           {/* photo, darkened with HIST blue so the cards on top stay readable */}
                           <img
                              src={service.image}
                              alt={service.title}
                              className="absolute inset-0 w-full h-full object-cover"
                              onError={() => setHeaderImgFailed(true)}
                           />
                           {/* light tint only at the bottom, so the photo stays clear and the chips stay readable */}
                           <div className="absolute inset-0 bg-gradient-to-t from-hist-blue-900/75 via-hist-blue-900/10 to-transparent"></div>
                        </>
                     ) : (
                        <div className="absolute inset-0 bg-gradient-to-r from-hist-blue-500/20 to-hist-blue-300/20 rounded-2xl"></div>
                     )}
                     {(() => {
                        const items =
                           serviceId === "seo"
                              ? [
                                   { Icon: Search, label: "Keyword Research" },
                                   { Icon: Globe, label: "On-Page SEO" },
                                   { Icon: BarChart2, label: "Analytics" },
                                ]
                              : [
                                   { Icon: Smartphone, label: "Social Media" },
                                   { Icon: Mail, label: "Email Marketing" },
                                   { Icon: PieChart, label: "Analytics" },
                                   { Icon: Target, label: "PPC Ads" },
                                ];
                        const hasPhoto = !!service.image && !headerImgFailed;
                        return hasPhoto ? (
                           // With a photo: small chips in a row along the bottom
                           <div className="absolute inset-x-0 bottom-0 flex flex-wrap justify-center gap-2 p-4 sm:gap-3 sm:p-5">
                              {items.map(({ Icon, label }) => (
                                 <div
                                    key={label}
                                    className="flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-sm font-semibold text-hist-blue-800 shadow-lg backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 sm:px-4"
                                 >
                                    <Icon className="h-4 w-4 text-hist-blue-600 sm:h-5 sm:w-5" />
                                    {label}
                                 </div>
                              ))}
                           </div>
                        ) : (
                           // Without a photo: the original icon cards in the middle
                           <div className="absolute inset-0 flex items-center justify-center p-4">
                              <div className={`grid gap-4 ${items.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
                                 {items.map(({ Icon, label }) => (
                                    <div key={label} className="bg-white/90 p-4 rounded-xl shadow-lg">
                                       <Icon className="h-12 w-12 text-hist-blue-600 mx-auto mb-2" />
                                       <h3 className="font-bold text-center">{label}</h3>
                                    </div>
                                 ))}
                              </div>
                           </div>
                        );
                     })()}
                  </div>
               </div>
            ) : (
               // Standard header for other services
               <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                  <div>
                     <div className="inline-flex items-center px-4 py-2 bg-hist-yellow rounded-full text-hist-blue text-sm font-semibold mb-6">
                        Service Detail
                     </div>
                     <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{service.title}</h1>
                     <p className="text-lg text-gray-700 mb-8 leading-relaxed">{service.longDescription}</p>
                     <Button
                        asChild
                        className="bg-hist-gradient hover:shadow-lg px-8 py-6 text-lg transition-all duration-300 transform hover:-translate-y-1"
                     >
                        <Link to="/contact">Get Started</Link>
                     </Button>
                  </div>

                  <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                     {service.image ? (
                        <>
                           <img
                              src={service.image}
                              alt={service.title}
                              className="absolute inset-0 w-full h-full object-cover"
                              loading="lazy"
                           />
                           <div className="absolute inset-0 bg-gradient-to-t from-hist-blue-dark/30 to-transparent"></div>
                        </>
                     ) : (
                        <>
                           <div className="absolute inset-0 bg-gradient-to-r from-hist-blue/20 to-hist-blue-dark/20 rounded-2xl"></div>
                           <div className="absolute inset-0 flex items-center justify-center">
                              <service.icon className="h-24 w-24 text-hist-blue" />
                           </div>
                        </>
                     )}
                  </div>
               </div>
            )}

            {/* Key Features Section - Different for marketing */}
            <div className="mb-20">
               <h2
                  className={`text-3xl font-bold mb-12 text-center relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-24 after:h-1 ${
                     isMarketingService
                        ? serviceId === "seo"
                           ? "after:bg-hist-blue-500 text-hist-blue-800"
                           : "after:bg-hist-blue-500 text-hist-blue-800"
                        : "after:bg-hist-yellow text-gray-900"
                  }`}
               >
                  {isMarketingService ? "Our Approach" : "Key Features"}
               </h2>

               {isMarketingService ? (
                  <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-100">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                           <h3 className="text-xl font-bold mb-4">Our Process</h3>
                           <div className="space-y-6">
                              <div className="flex items-start">
                                 <div
                                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                                       serviceId === "seo"
                                          ? "bg-hist-blue-100 text-hist-blue-600"
                                          : "bg-hist-blue-100 text-hist-blue-600"
                                    }`}
                                 >
                                    1
                                 </div>
                                 <div>
                                    <h4 className="font-bold">Discovery & Analysis</h4>
                                    <p className="text-gray-600 mt-1">Comprehensive audit and competitor research</p>
                                 </div>
                              </div>
                              <div className="flex items-start">
                                 <div
                                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                                       serviceId === "seo"
                                          ? "bg-hist-blue-100 text-hist-blue-600"
                                          : "bg-hist-blue-100 text-hist-blue-600"
                                    }`}
                                 >
                                    2
                                 </div>
                                 <div>
                                    <h4 className="font-bold">Strategy Development</h4>
                                    <p className="text-gray-600 mt-1">
                                       Customized plan tailored to your business goals
                                    </p>
                                 </div>
                              </div>
                              <div className="flex items-start">
                                 <div
                                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                                       serviceId === "seo"
                                          ? "bg-hist-blue-100 text-hist-blue-600"
                                          : "bg-hist-blue-100 text-hist-blue-600"
                                    }`}
                                 >
                                    3
                                 </div>
                                 <div>
                                    <h4 className="font-bold">Implementation</h4>
                                    <p className="text-gray-600 mt-1">Technical execution and content optimization</p>
                                 </div>
                              </div>
                              <div className="flex items-start">
                                 <div
                                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                                       serviceId === "seo"
                                          ? "bg-hist-blue-100 text-hist-blue-600"
                                          : "bg-hist-blue-100 text-hist-blue-600"
                                    }`}
                                 >
                                    4
                                 </div>
                                 <div>
                                    <h4 className="font-bold">Monitoring & Optimization</h4>
                                    <p className="text-gray-600 mt-1">
                                       Continuous improvement based on performance data
                                    </p>
                                 </div>
                              </div>
                           </div>
                        </div>
                        <div>
                           <h3 className="text-xl font-bold mb-4">Key Focus Areas</h3>
                           <div className="space-y-4">
                              {service.detailedFeatures.map((feature, idx) => (
                                 <div
                                    key={idx}
                                    className="p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
                                 >
                                    <div className="flex items-start">
                                       <div
                                          className={`flex-shrink-0 mr-4 ${
                                             serviceId === "seo" ? "text-hist-blue-600" : "text-hist-blue-600"
                                          }`}
                                       >
                                          <Check className="h-6 w-6" />
                                       </div>
                                       <div>
                                          <h4 className="font-bold">{feature.title}</h4>
                                          <p className="text-gray-600 mt-1">{feature.description}</p>
                                       </div>
                                    </div>
                                 </div>
                              ))}
                           </div>
                        </div>
                     </div>
                  </div>
               ) : (
                  // Standard features for other services
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                     {service.detailedFeatures.map((feature, idx) => (
                        <div
                           key={idx}
                           className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group"
                        >
                           <div className="w-12 h-12 rounded-lg bg-hist-blue-100 flex items-center justify-center mb-6 group-hover:bg-hist-yellow transition-colors">
                              <service.icon className="h-6 w-6 text-hist-blue" />
                           </div>
                           <h3 className="text-xl font-semibold text-hist-blue mb-4">{feature.title}</h3>
                           <p className="text-gray-600">{feature.description}</p>
                        </div>
                     ))}
                  </div>
               )}
            </div>

            {/* SEO benefits dashboard */}
            {isMarketingService ? (
               <section className="mb-16 overflow-hidden rounded-[2rem] border border-hist-blue-100 bg-gradient-to-br from-[#f5f7ff] via-white to-[#eef2ff] p-6 shadow-xl shadow-hist-blue-900/10 sm:p-10 lg:p-12">
                  <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                     <div className="text-center lg:text-left">
                        <div className="mb-4 inline-flex items-center gap-3 text-sm font-semibold text-hist-blue-700">
                           <span className="h-px w-10 bg-hist-blue-300" />
                           <span className="rounded-full bg-hist-blue-100/80 px-4 py-2">Why Choose Us</span>
                           <span className="h-px w-10 bg-hist-blue-300" />
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                           Benefits of Our <span className="text-hist-blue-600">{serviceId === "seo" ? "SEO" : "Digital Marketing"}</span>
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
                           {serviceId === "seo"
                              ? "Get more visibility, attract the right audience, and grow your business with our proven SEO strategies."
                              : "Strategic digital marketing solutions to grow your brand, attract more customers, and achieve your business goals."}
                        </p>
                     </div>
                     <div className="relative mx-auto flex h-52 w-full max-w-md items-center justify-center rounded-[2rem] bg-gradient-to-br from-hist-blue-100 via-white to-indigo-100 p-6">
                        <div className="absolute right-8 top-5 h-24 w-24 rounded-full bg-hist-blue-200/40 blur-2xl" />
                        <div className="relative flex h-36 w-full max-w-xs items-end justify-center gap-3 rounded-2xl border border-white bg-white/90 px-8 pb-5 pt-7 shadow-xl shadow-hist-blue-900/10">
                           {["h-8", "h-12", "h-16", "h-20"].map((height, i) => (
                              <div key={i} className={`w-8 rounded-t-md bg-gradient-to-t from-hist-blue-700 to-hist-blue-400 ${height}`} />
                           ))}
                           <div className="absolute left-8 right-8 top-5 flex items-center justify-between text-hist-blue-600">
                              <TrendingUp className="h-7 w-7" />
                              <span className="rounded-full bg-hist-blue-50 px-3 py-1 text-xs font-bold">{serviceId === "seo" ? "SEO" : "GROWTH"}</span>
                           </div>
                        </div>
                        {serviceId === "seo" ? (
                           <Search className="absolute bottom-8 right-8 h-10 w-10 rotate-[-15deg] text-hist-blue-700" />
                        ) : (
                           <Megaphone className="absolute bottom-8 right-8 h-11 w-11 rotate-[-12deg] text-hist-blue-700" />
                        )}
                     </div>
                  </div>

                  <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                     {(serviceId === "seo" ? [
                        { title: "Increase organic traffic", description: "Bring more people to your website naturally.", icon: TrendingUp },
                        { title: "Build brand credibility", description: "Establish trust and authority in your industry.", icon: Award },
                        { title: "Achieve higher ROI", description: "Get better results with a cost-effective strategy.", icon: Shield },
                        { title: "Long-term sustainable results", description: "Enjoy lasting growth, not just short-term gains.", icon: Sprout },
                        { title: "Target users at the moment of intent", description: "Reach people actively searching for your services.", icon: Target },
                     ] : [
                        { title: "Targeted Reach", description: "Reach the right audience with precision.", icon: Target },
                        { title: "Measurable Performance", description: "Track real results and see your growth.", icon: Users },
                        { title: "Cost-Effective Growth", description: "Get maximum value for your marketing budget.", icon: Wallet },
                        { title: "Real-Time Optimization", description: "Improve performance with data-driven insights.", icon: Timer },
                        { title: "Multi-Channel Approach", description: "Grow your brand across multiple platforms.", icon: Smartphone },
                     ]).map(({ title, description, icon: BenefitIcon }) => (
                        <article key={title} className="group relative rounded-3xl border border-hist-blue-100 border-l-4 border-l-hist-blue-500 bg-white/90 p-5 shadow-md shadow-hist-blue-900/5 transition hover:-translate-y-1 hover:shadow-xl">
                           <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-hist-blue-100 text-hist-blue-700 transition group-hover:bg-hist-blue-600 group-hover:text-white">
                              <BenefitIcon className="h-7 w-7" />
                           </div>
                           <h3 className="pr-7 text-lg font-bold leading-snug text-slate-900">{title}</h3>
                           <p className="mt-2 pr-7 text-sm leading-relaxed text-slate-600">{description}</p>
                           <span className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-hist-blue-50 text-hist-blue-700 transition group-hover:bg-hist-blue-600 group-hover:text-white">
                              <ArrowRight className="h-5 w-5" />
                           </span>
                        </article>
                     ))}
                     <div className="flex flex-col justify-center gap-5 rounded-3xl bg-gradient-to-r from-hist-blue-100 to-indigo-100 p-6 sm:col-span-2 sm:flex-row sm:items-center xl:col-span-3">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-hist-blue-600 shadow-sm">
                           <TrendingUp className="h-9 w-9" />
                        </div>
                        <div className="flex-1">
                           <h3 className="text-2xl font-bold text-slate-900">
                              {serviceId === "seo" ? <>Grow Faster with <span className="text-hist-blue-600">SEO</span></> : <>Grow Your Business <span className="text-hist-blue-600">Faster</span></>}
                           </h3>
                           <p className="mt-1 text-slate-600">
                              {serviceId === "seo" ? "Let’s turn search into real business growth." : "Let’s create a winning digital strategy together."}
                           </p>
                        </div>
                        <Button asChild className="shrink-0 rounded-full bg-hist-blue-800 px-6 text-white hover:bg-hist-blue-700">
                           <Link to="/contact">Get Started <ArrowRight className="ml-2 h-4 w-4" /></Link>
                        </Button>
                     </div>
                  </div>
               </section>
            ) : (
            <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-lg mb-16">
               <h2 className="mb-8 text-center text-3xl font-bold text-hist-blue-800">
                  Benefits of Our {service.title}
               </h2>

               {isMarketingService ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                     {service.benefits.map((benefit, idx) => (
                        <div
                           key={idx}
                           className={`p-6 rounded-xl border ${
                              serviceId === "seo"
                                 ? "border-hist-blue-200 hover:bg-hist-blue-50 group"
                                 : "border-hist-blue-200 hover:bg-hist-blue-50 group"
                           } transition-colors`}
                        >
                           <div
                              className={`w-12 h-12 rounded-lg ${
                                 serviceId === "seo" 
                                    ? (benefit === "Increase organic traffic" || 
                                       benefit === "Build brand credibility" ||
                                       benefit === "Achieve higher ROI compared to paid ads" ||
                                       benefit === "Long-term sustainable results" ||
                                       benefit === "Target users at the moment of intent"
                                       ? "bg-hist-blue-100 text-hist-blue-600 group-hover:bg-hist-yellow-100 group-hover:text-hist-blue-600" 
                                       : "bg-hist-blue-100 text-hist-blue-600 group-hover:bg-hist-blue-200 group-hover:text-hist-blue-700")
                                    : (benefit === "Targeted reach to specific audiences" || 
                                       benefit === "Measurable campaign performance" ||
                                       benefit === "Flexible budget allocation" ||
                                       benefit === "Real-time optimization" ||
                                       benefit === "Integrated multi-channel approach"
                                       ? "bg-hist-blue-100 text-hist-blue-600 group-hover:bg-hist-yellow-100 group-hover:text-hist-blue-600" 
                                       : "bg-hist-blue-100 text-hist-blue-600 group-hover:bg-hist-blue-200 group-hover:text-hist-blue-700")
                              } flex items-center justify-center mb-4 transition-all duration-300 shadow-md group-hover:shadow-lg`}
                           >
                              {idx % 4 === 0 ? (
                                 <TrendingUp className="h-6 w-6" />
                              ) : idx % 4 === 1 ? (
                                 <Users className="h-6 w-6" />
                              ) : idx % 4 === 2 ? (
                                 <Shield className="h-6 w-6" />
                              ) : (
                                 <Layers className="h-6 w-6" />
                              )}
                           </div>
                           <p className={`${serviceId === "seo" ? "text-hist-blue-800" : "text-hist-blue-800"}`}>{benefit}</p>
                        </div>
                     ))}
                  </div>
               ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                     {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start">
                           <Check className="h-6 w-6 text-hist-blue-500 mt-1 mr-3 flex-shrink-0" />
                           <p className="text-gray-700">{benefit}</p>
                        </div>
                     ))}
                  </div>
               )}
            </div>
            )}

            {/* Pricing (only for services that have `pricing` in src/data/services.ts, e.g. SEO) */}
            {service.pricing && service.pricing.length > 0 && (
               <PricingPlans
                  plans={service.pricing}
                  kicker={`${service.title} Pricing`}
                  title="Our Pricing"
                  subtitle={`Simple monthly ${service.title} plans. Pick the one that fits your goals — we'll tailor it to your business.`}
               />
            )}

            {/* Why Choose HIST Section - Different for marketing */}
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
               {(!isMarketingService || (service.teamImage && !teamImgFailed)) && (
                  <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                     {service.teamImage && !teamImgFailed ? (
                        <img
                           src={service.teamImage}
                           alt={`HIST team working on ${service.title}`}
                           className="absolute inset-0 w-full h-full object-cover"
                           loading="lazy"
                           onError={() => setTeamImgFailed(true)}
                        />
                     ) : (
                        <>
                           <div className="absolute inset-0 bg-gradient-to-r from-hist-blue/20 to-hist-blue-dark/20 rounded-2xl"></div>
                           <div className="absolute inset-0 flex items-center justify-center">
                              <service.icon className="h-24 w-24 text-hist-blue" />
                           </div>
                        </>
                     )}
                  </div>
               )}

               <div className={isMarketingService ? "" : ""}>
                  <h2
                     className={`text-3xl font-bold mb-6 ${
                        isMarketingService
                           ? serviceId === "seo"
                              ? "text-hist-blue-800"
                              : "text-hist-blue-800"
                           : "text-gray-900"
                     }`}
                  >
                     What Makes HIST the Right Team for Your Needs?
                  </h2>
                  <div className="space-y-6">
                     {service.strengths.map((strength, idx) => (
                        <div key={idx} className={isMarketingService ? "border-l-4 pl-4 py-2 border-hist-blue-500" : ""}>
                           <h3
                              className={`text-xl font-bold mb-2 ${
                                 isMarketingService
                                    ? serviceId === "seo"
                                       ? "text-hist-blue-700"
                                       : "text-hist-blue-700"
                                    : "text-hist-blue"
                              }`}
                           >
                              {strength.title}
                           </h3>
                           <p className="text-gray-700">{strength.description}</p>
                        </div>
                     ))}
                  </div>
               </div>
            </div>

            {/* Trusted Partner Section */}
            <div className="rounded-3xl p-8 text-white mb-16 bg-gray-900">
               <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                     <h2 className="text-3xl font-bold mb-6">Your Trusted Partner from Start to Finish</h2>
                     <p className="text-lg mb-6 opacity-90">{service.partnerDescription}</p>
                  </div>
                  <div
                     className={`p-6 rounded-xl ${
                        isMarketingService ? "bg-white/20" : "bg-white/20"
                     }`}
                  >
                     <h3 className="text-xl font-bold mb-4">Ready to Transform Your Business?</h3>
                     <p className="mb-6">
                        No matter your industry or challenge, we're here to help turn your vision into reality. Whether
                        you're starting from scratch or improving existing systems, we'll guide you through the entire
                        journey.
                     </p>
                     <Button
                        asChild
                        className={`px-8 py-6 text-lg ${
                           isMarketingService
                              ? serviceId === "seo"
                                 ? "bg-white text-hist-blue hover:bg-hist-blue-50"
                                 : "bg-white text-hist-blue hover:bg-hist-blue-50"
                              : "bg-white text-hist-blue hover:bg-gray-100"
                        }`}
                     >
                        <Link to="/contact">Contact Us</Link>
                     </Button>
                  </div>
               </div>
            </div>

            {/* Service Navigation */}
            <div className="flex flex-col sm:flex-row justify-between gap-8 border-t border-gray-200 pt-16">
               {prevService && (
                  <div>
                     <span className="text-gray-500 text-sm mb-2 block">Previous Service</span>
                     <Link
                        to={`/services/${prevService.id}`}
                        className="group flex items-center text-lg font-semibold text-hist-blue hover:text-hist-blue-dark"
                     >
                        <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
                        {prevService.title}
                     </Link>
                  </div>
               )}

               {nextService && (
                  <div className="sm:text-right sm:ml-auto">
                     <span className="text-gray-500 text-sm mb-2 block">Next Service</span>
                     <Link
                        to={`/services/${nextService.id}`}
                        className="group flex items-center justify-end text-lg font-semibold text-hist-blue hover:text-hist-blue-dark"
                     >
                        {nextService.title}
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                     </Link>
                  </div>
               )}
            </div>
         </div>
      </div>
   );
};

export default ServiceDetail;
