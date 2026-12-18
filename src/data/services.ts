// services.ts
import { Code, Briefcase, Settings, Star, Grid2x2, Image as ImageIcon, Calendar, Heart, BarChart2, Search } from "lucide-react";

export interface Service {
   id: string;
   icon: React.ComponentType<any>;
   title: string;
   /** Photo shown in the header box on the service detail page */
   image?: string;
   /** Photo shown in the "What Makes HIST the Right Team" box */
   teamImage?: string;
   shortDescription: string;
   longDescription: string;
   features: string[];
   detailedFeatures: {
      title: string;
      description: string;
   }[];
   benefits: string[];
   strengths: {
      title: string;
      description: string;
   }[];
   partnerDescription: string;
   /** Optional pricing plans, shown above "What Makes HIST the Right Team" on the detail page */
   pricing?: PricingPlan[];
}

export interface PricingPlan {
   name: string;
   description: string;
   /** Shown exactly as written, e.g. "NPR 25,000" */
   price: string;
   /** e.g. "/month" */
   period: string;
   features: string[];
   /** Highlighted card with the "Most Popular" badge */
   popular?: boolean;
}


export const services: Service[] = [
   {
      id: "seo",
      // Real photos from Unsplash (free licence): Justin Morgan — Google Search Console on a monitor;
      // ThisisEngineering — engineer at his desk. Replace with your own, e.g. "/images/services/seo.jpg".
      image: "https://images.unsplash.com/photo-1625296276703-3fbc924f07b5?auto=format&fit=crop&w=1200&q=80",
      teamImage: "https://images.unsplash.com/photo-1705579610009-bce60790838c?auto=format&fit=crop&w=1200&q=80",
      icon: Search,
      title: "SEO",
      shortDescription: "Improve your online visibility and organic search rankings.",
      longDescription:
         "Search Engine Optimization (SEO) enhances your website's visibility in organic search results, driving targeted traffic and increasing conversions.",
      features: ["Keyword Research", "On-Page SEO", "Technical SEO"],
      detailedFeatures: [
         {
            title: "Keyword Research",
            description: "Identify high-value keywords that your target audience is searching for.",
         },
         {
            title: "On-Page Optimization",
            description: "Optimize content, meta tags, and structure for both users and search engines.",
         },
         {
            title: "Technical SEO",
            description: "Improve site speed, mobile-friendliness, and indexability for better crawling.",
         },
      ],
      benefits: [
         "Increase organic traffic",
         "Build brand credibility",
         "Achieve higher ROI compared to paid ads",
         "Long-term sustainable results",
         "Target users at the moment of intent",
      ],
      strengths: [
         {
            title: "Comprehensive Audits",
            description: "We conduct in-depth technical and content audits to identify opportunities.",
         },
         {
            title: "White-Hat Techniques",
            description: "Ethical, sustainable strategies that comply with search engine guidelines.",
         },
         {
            title: "Performance Tracking",
            description: "Transparent reporting with actionable insights and clear KPIs.",
         },
         { title: "Holistic Approach", description: "Integration of SEO with content strategy and user experience." },
         {
            title: "Customized Strategies",
            description: "Tailored plans based on your industry, competition, and goals.",
         },
      ],
      partnerDescription:
         "Partner with us for SEO that drives real business growth. Our data-driven approach combines technical expertise with creative content strategy to position your brand at the top of search results.",
      // Prices and features: edit freely — they are shown exactly as written here.
      pricing: [
         {
            name: "Essential SEO",
            description: "Perfect for startups and small businesses looking to establish their online presence.",
            price: "NPR 25,000",
            period: "/month",
            features: [
               "Website SEO Audit",
               "Keyword Research",
               "Technical SEO",
               "Meta Title & Description Optimization",
               "On-page SEO",
               "XML Sitemap Setup",
               "Robots.txt Optimization",
               "Google Search Console Setup",
               "Google Analytics Setup",
            ],
         },
         {
            name: "Business SEO",
            description: "Our most popular package for businesses looking to grow their organic traffic.",
            price: "NPR 55,000",
            period: "/month",
            popular: true,
            features: [
               "Everything in Essential SEO, plus",
               "Advanced Technical SEO",
               "Internal Linking Optimization",
               "Keyword Mapping",
               "Content Optimization",
               "Competitor Analysis",
               "Core Web Vitals Optimization",
               "Local SEO",
               "Monthly SEO Strategy Review",
            ],
         },
         {
            name: "Enterprise SEO",
            description: "Complete SEO solution for businesses targeting competitive markets and long-term growth.",
            price: "NPR 75,000",
            period: "/month",
            features: [
               "Everything in Business SEO, plus",
               "Entity SEO",
               "AI Content Strategy",
               "Topic Cluster Planning",
               "Pillar Page Strategy",
               "SEO Blog Writing",
               "AI Image Creation",
               "Advanced Schema Markup",
               "Hreflang Implementation",
            ],
         },
      ],
   },
   {
      id: "digital-marketing",
      // Real photos from Unsplash (free licence): SumUp — phone and laptop; Ben Spray — digital marketing team at work.
      image: "https://images.unsplash.com/photo-1726066012749-f81bf4422d4e?auto=format&fit=crop&w=1200&q=80",
      teamImage: "https://images.unsplash.com/photo-1636647677481-f134fda3f408?auto=format&fit=crop&w=1200&q=80",
      icon: BarChart2,
      title: "Digital Marketing",
      shortDescription: "Reach your audience across digital channels with targeted campaigns.",
      longDescription:
         "Digital marketing encompasses strategies to connect with your audience through online channels, driving brand awareness, engagement, and conversions.",
      features: ["PPC Advertising", "Social Media Marketing", "Content Marketing"],
      detailedFeatures: [
         {
            title: "Paid Advertising",
            description: "Precise targeting across Google, social media, and programmatic platforms.",
         },
         {
            title: "Social Media Strategy",
            description: "Engage audiences and build communities on relevant platforms.",
         },
         {
            title: "Content Strategy",
            description: "Create valuable content that attracts and converts your target audience.",
         },
      ],
      benefits: [
         "Targeted reach to specific audiences",
         "Measurable campaign performance",
         "Flexible budget allocation",
         "Real-time optimization",
         "Integrated multi-channel approach",
      ],
      strengths: [
         {
            title: "Data-Driven Campaigns",
            description: "Leverage analytics to optimize every aspect of your marketing.",
         },
         {
            title: "Creative Excellence",
            description: "Compelling ad creatives and content that resonates with your audience.",
         },
         { title: "Conversion Optimization", description: "Focus on turning traffic into leads and customers." },
         {
            title: "Omnichannel Integration",
            description: "Seamless experience across email, social, search, and display.",
         },
         {
            title: "ROI Focused",
            description: "Maximize return on ad spend through continuous testing and refinement.",
         },
      ],
      partnerDescription:
         "We become your strategic marketing partner, combining creative storytelling with analytical rigor to deliver campaigns that generate leads and revenue. We manage the complexity so you can focus on growth.",
      pricing: [
         {
            name: "Starter Marketing",
            description: "A practical monthly plan for small businesses building their digital presence.",
            price: "NPR 20,000",
            period: "/month",
            features: [
               "Digital marketing strategy",
               "Social media management for 1 platform",
               "8 branded posts per month",
               "Paid campaign setup for 1 channel",
               "Monthly performance report",
               "Advertising spend billed separately",
            ],
         },
         {
            name: "Growth Marketing",
            description: "A multi-channel plan for businesses ready to reach and convert more customers.",
            price: "NPR 45,000",
            period: "/month",
            popular: true,
            features: [
               "Everything in Starter Marketing, plus",
               "Social media management for up to 2 platforms",
               "12 branded posts per month",
               "Paid campaign management on up to 2 channels",
               "Audience and competitor research",
               "Conversion tracking and monthly report",
               "Advertising spend billed separately",
            ],
         },
         {
            name: "Scale Marketing",
            description: "A comprehensive campaign and content plan for ambitious, growing businesses.",
            price: "NPR 85,000",
            period: "/month",
            features: [
               "Everything in Growth Marketing, plus",
               "Social media management for up to 3 platforms",
               "20 branded posts per month",
               "Campaign testing and ongoing optimization",
               "Email marketing campaign support",
               "Detailed monthly strategy review",
               "Advertising spend billed separately",
            ],
         },
      ],
   },

   {
      id: "saas-product-development",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      teamImage: "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=1200&q=80",
      icon: Code,
      title: "SaaS Product Development",
      shortDescription: "End-to-end SaaS solutions with scalable architecture and modern UI/UX design.",
      longDescription:
         "Software as a Service (SaaS) is a smarter way to use software — fast, flexible, and cloud-based. It removes the need for installations, updates, and storage worries. SaaS empowers startups and growing businesses to work efficiently from anywhere. At HIST – House of Information Science and Technology, we craft complete SaaS solutions that scale with your growth, safeguard data, and deliver a seamless user experience — helping you move forward in today’s digital world.",
      features: ["Multi-tenant Architecture", "API Development", "Cloud Integration"],
      detailedFeatures: [
         {
            title: "Scalable Infrastructure",
            description: "Cloud-native architecture built for high availability and elastic scaling to handle growth",
         },
         {
            title: "Subscription Management",
            description: "Flexible billing systems supporting multiple pricing models and payment gateways",
         },
         {
            title: "API Ecosystem",
            description: "Comprehensive API development with documentation and developer portals",
         },
      ],
      benefits: [
         "Work from anywhere – All you need is an internet connection",
         "No big setup costs – You don't have to buy expensive hardware or servers",
         "Always updated – Your software stays current with the latest features",
         "Grows with you – Add more users or features as your business expands",
         "Easy to use – Simple designs and user-friendly systems for everyone",
      ],
      strengths: [
         {
            title: "Scalable Architecture",
            description:
               "We build SaaS products with robust, scalable multi-tenant architecture. This means a single software instance efficiently serves multiple customers, ensuring data isolation, security, and cost efficiency while allowing seamless growth.",
         },
         {
            title: "User Management",
            description:
               "Advanced user management features, including authentication and role-based access control (RBAC), ensure that only authorized users can access specific resources.",
         },
         {
            title: "Modern UI/UX Design",
            description:
               "We prioritize user experience, implementing the latest trends in UI/UX such as AI-powered personalization that tailors the interface to each user's needs.",
         },
         {
            title: "API Development",
            description:
               "Our SaaS products are built with robust APIs at their core, enabling seamless integration with other applications and cloud services.",
         },
         {
            title: "Cloud Integration",
            description:
               "We leverage leading cloud platforms, ensuring your SaaS product benefits from real-time data processing, workflow automation, and unified functionality.",
         },
      ],
      partnerDescription:
         "When you work with HIST, you're not just getting a development team — you're getting a full tech partner. We help you every step of the way, including planning your idea, designing the software, developing and testing the product, launching it to the public, and providing ongoing support and updates. We make sure your SaaS product works perfectly for your business today — and can grow with you tomorrow.",
   },
   {
      id: "website-app-development",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
      teamImage: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1200&q=80",
      icon: Grid2x2,
      title: "Website & App Development",
      shortDescription: "Responsive websites and mobile applications built with cutting-edge technologies.",
      longDescription:
         "Nowadays, the digital environment demands that businesses possess responsive, quick, and device-friendly web sites and apps. At HIST – House of Information Science and Technology, we create advanced web and mobile apps that save you time and money by doing all the technical work behind the scenes. Whether launching or expanding, our solutions allow you to engage customers anytime and anywhere. We don't just create websites or apps — we offer secure, reliable digital solutions that grow with you and ensure a seamless user experience.",
      features: ["React/Next.js", "Flutter Apps", "PWA Development"],
      detailedFeatures: [
         {
            title: "Progressive Web Apps",
            description: "Offline-capable web applications with native-like experience and push notifications",
         },
         {
            title: "Cross-Platform Mobile",
            description: "Single codebase solutions for iOS and Android with Flutter for cost efficiency",
         },
         {
            title: "Performance Optimization",
            description: "Lighthouse scores of 90+ for all core web vitals and fast loading times",
         },
      ],
      benefits: [
         "Reach more customers – Your site and app look great on phones, tablets, and computers.",
         "No big setup costs – No need to buy expensive hardware or worry about technical details.",
         "Always current – Your site and app stay updated with the latest features.",
         "Grows with you – Easily add new features as your business gets bigger.",
         "Simple and friendly – Clean designs and easy navigation for everyone.",
      ],
      strengths: [
         {
            title: "Cutting-Edge Technologies",
            description:
               "We use the latest and best tools like React, Next.js, Flutter, and Progressive Web App (PWA) development. This means your website or app is fast, secure, and packed with modern features.",
         },
         {
            title: "Responsive Design",
            description:
               "We make sure your website and app look and work perfectly on any device, so your users always have a great experience.",
         },
         {
            title: "Easy to Update and Manage",
            description:
               "Our solutions are easy to manage, so you can make changes, add new features, or update information with little effort.",
         },
         {
            title: "Secure and Scalable",
            description:
               "We build your website and app to be safe and ready to grow as your business grows, so you don’t have to worry about security or slowdowns.",
         },
         {
            title: "User-focused",
            description: "We focus on simple, friendly designs that are easy for both you and your customers to use.",
         },
      ],
      partnerDescription:
         "When you choose HIST, you get more than a development team — you gain a full digital partner. We support your journey from concept to launch and beyond, from Planning your website or app idea. Designing intuitive and user-friendly interfaces, Building and testing with cutting-edge technologies like React/Next.js, Flutter, and PWAs, Launching your site or app to the public, to Providing ongoing support and updates . We ensure your digital solutions are future-ready, secure, and built to grow with your business.",
   },
   {
      id: "custom-software",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
      teamImage: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=1200&q=80",
      icon: Settings,
      title: "Custom Software Solutions",
      shortDescription: "Tailored software applications designed to solve specific business challenges.",
      longDescription:
         "Custom software provides organisations with the precise tools they require in the current fast-paced digital environment, suited to their own workflow rather than that of other companies.  We at HIST, the House of Information Science and Technology, develop unique software solutions that address pressing problems, optimise processes, and expand with the company.  We create intelligent, safe tools that align with your objectives, whether they are team or customer management or operational efficiency.  We create dependable digital products that support the success of your company, not just software.",
      features: ["Business Automation", "Custom CRM/ERP", "Integration Solutions"],
      detailedFeatures: [
         {
            title: "Process Automation",
            description: "Streamline operations by automating repetitive tasks and workflows",
         },
         {
            title: "Custom Business Logic",
            description: "Tailored solutions that match your exact operational requirements",
         },
         {
            title: "Legacy System Integration",
            description: "Seamless connection between new and existing systems",
         },
      ],
      benefits: [
         "Solves your real problems – Get software that matches your exact needs.",
         "Improves workflow – Automates manual tasks to save you time and money.",
         "Easy to use – Simple designs and tools built around how your business works.",
         "Grows with you – Easily add features or users as your business expands.",
         "Connects everything – Integrates with other systems you already use.",
      ],
      strengths: [
         {
            title: "Tailored Design",
            description:
               "We create software specifically for your processes, industry, and business challenges. Every feature is chosen and built for you.",
         },
         {
            title: "Business Automation",
            description:
               "We help you automate regular tasks so you can focus on what matters most. From sales to inventory, we streamline the way you work.",
         },
         {
            title: "Custom CRM/ERP",
            description:
               "If you need to handle customers, sales, inventory, or accounting, we build custom CRM and ERP systems that are simple, powerful, and do exactly what you want.",
         },
         {
            title: "Integration Solutions",
            description:
               "Our software connects smoothly with your other tools and platforms. This means information moves easily between your systems, reducing errors and double work.",
         },
         {
            title: "Data Security & Scalability",
            description:
               "We use strong security practices to protect your information. Plus, your custom software can grow easily as your business gets bigger.",
         },
      ],
      partnerDescription:
         "With HIST, you get more than a software developer — you get a full partner in technology. We support you every step of the way, including; Planning your idea, Designing a user-friendly system, Building and testing your solution,Launching it for you and your team, Offering support and updates as you grow. We make sure your custom software fits perfectly for your business today and can easily adapt for tomorrow.",
   },
   {
      id: "it-consulting",
      image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
      teamImage: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80",
      icon: Briefcase,
      title: "IT Consulting",
      shortDescription: "Strategic technology consulting to optimize your IT infrastructure and processes.",
      longDescription:
         "In the rapidly evolving digital world of today, astute IT consulting enables companies to maximise technology.  At the House of Information Science and Technology (HIST), we offer professional advice on how to select the best technologies, resolve problems, and create scalable digital strategy.  We assist you in maintaining your competitiveness, reducing expenses, and creating a safe digital foundation, whether you're updating systems or tackling difficult problems.  We provide customised solutions to improve the speed, security, and future-readiness of your technology rather than only offering advice.",
      features: ["Digital Strategy", "System Architecture", "Technology Audit"],
      detailedFeatures: [
         {
            title: "Technology Roadmap",
            description: "3-5 year strategic planning for your digital transformation journey",
         },
         {
            title: "Cost Optimization",
            description: "Identify savings in your IT operations without compromising quality",
         },
         {
            title: "Security Assessment",
            description: "Comprehensive evaluation of your security posture and vulnerabilities",
         },
      ],
      benefits: [
         "Work smarter – Get expert help to choose the right technology.",
         "Save money – Avoid costly mistakes and only pay for what you really need.",
         "Stay secure – Make sure your systems are safe and protected.",
         "Plan for growth – Build a digital plan that can grow with your business.",
         "Easy to understand – Simple, clear advice with no confusing jargon.",
      ],
      strengths: [
         {
            title: "Digital Strategy",
            description:
               "We help you create a smart plan to use digital tools and technology that support your business goals and make work easier.",
         },
         {
            title: "System Architecture",
            description:
               "Our experts design the best structure for your systems, helping everything run smoothly and work together with no trouble.",
         },
         {
            title: "Technology Audit",
            description:
               "We review your current technology—looking for risks, weak spots, and areas for improvement—so you know exactly where to focus your efforts.",
         },
         {
            title: "Custom Solutions",
            description:
               "Every business is different. That’s why our advice and plans are made just for you, based on your needs and size.",
         },
         {
            title: "Security and Efficency",
            description: "We always keep your data safe and help you get more done with less time and effort.",
         },
      ],
      partnerDescription:
         "With HIST, you’re getting more than just recommendations — you get a partner who supports you at every step, including; Understanding your business and goals, Planning the right digital strategy, Designing and improving IT systems, Reviewing and upgrading your technology. Giving ongoing guidance and updates. We make sure your IT setup works perfectly today and is ready for tomorrow’s challenges.",
   },
   {
      id: "ai-ml-development",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      teamImage: "https://images.unsplash.com/photo-1542744173-05336fcc7ad4?auto=format&fit=crop&w=1200&q=80",
      icon: Star,
      title: "AI/ML Development",
      shortDescription: "Intelligent solutions powered by artificial intelligence and machine learning.",
      longDescription:
         "At HIST – House of Information Science and Technology, we create end-to-end AI and ML solutions to help companies grow, save time, and get intelligent at work. Artificial Intelligence and Machine Learning turn your data into smart insights, simplify processes, and enhance customer service with easy-to-use solutions. You don't need to be an IT specialist — our smart systems keep you ahead in today's world of competition. With HIST, you get successful digital tactics for attaining effectiveness and wiser decision-making.",
      features: ["Predictive Analytics", "Chatbots", "Data Processing"],
      detailedFeatures: [
         {
            title: "Predictive Modeling",
            description: "Forecast trends and behaviors using historical data patterns",
         },
         {
            title: "Natural Language Processing",
            description: "Implement chatbots and text analysis for customer interactions",
         },
         {
            title: "Computer Vision",
            description: "Image and video analysis for quality control and automation",
         },
      ],
      benefits: [
         "Make better decisions – Use predictive analytics to see trends before they happen.",
         "Save time with automation – Chatbots and smart systems handle routine tasks for you.",
         "Work faster – Process a lot of data in seconds, not hours.",
         "Stay ahead of the curve – Use advanced technology that grows with your business.",
         "Easy to use – Our AI tools are made for everyone, not just engineers.",
      ],
      strengths: [
         {
            title: "Powerful Analytics",
            description:
               "Our AI solutions can look at past data, spot patterns, and help you predict what’s next for your business. That means you can plan better and make smarter choices.",
         },
         {
            title: "Smart Chatbots",
            description:
               "We build chatbots that can answer customer questions, process requests, and work 24/7. Your customers get quick help — and your team saves time for important work.",
         },
         {
            title: "Fast Data Processing",
            description:
               "Our systems sort and analyze large sets of data in real time, giving you clear insights when you need them most.",
         },
         {
            title: "flexible and Secure",
            description:
               "We use secure, scalable technology so your solution works for any size business and keeps your data safe as you grow.",
         },
         {
            title: "User-friendly Experience",
            description:
               "We make sure all our AI/ML solutions are easy to use, no matter your background or company size.",
         },
      ],
      partnerDescription:
         "When you choose HIST, you're not only investing in intelligent technology — you're aligning with a dedicated team dedicated to your success. We're there for you every step of the way such as Planning your objectives with care and clarity, Designing and constructing solutions particularly to your requirements, Testing to ensure flawless performance, Launching your product and offering ongoing support. We make certain your smart solution is built to tackle today's challenges — and ready to scale with you tomorrow.",
   },
   {
      id: "ui-ux-design",
      image: "https://images.unsplash.com/photo-1587440871875-191322ee64b0?auto=format&fit=crop&w=1200&q=80",
      teamImage: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
      icon: ImageIcon,
      title: "UI/UX Design",
      shortDescription: "User-centered design creating intuitive and engaging digital experiences.",
      longDescription:
         "With today's fast-paced digital era, businesses need to deliver sites and apps that are not only visually appealing but also intuitive and easy to use. That is where UI (User Interface) and UX (User Experience) Design enters the picture. They simplify your digital products to be delightful to engage with and built with the end purpose of the user in mind. With intelligent design and seamless usability, UI/UX lets users accomplish their tasks efficiently—boosting satisfaction, engagement, and long-term success for your brand.",
      features: ["User Research", "Prototyping", "Design Systems"],
      detailedFeatures: [
         {
            title: "User Research",
            description: "In-depth analysis of user needs, behaviors, and pain points",
         },
         {
            title: "Interactive Prototypes",
            description: "High-fidelity prototypes for testing and stakeholder approval",
         },
         {
            title: "Design Systems",
            description: "Consistent component libraries for unified brand experiences",
         },
      ],
      benefits: [
         "Easy for everyone – Simple designs help users find what they need, fast.",
         "Keeps users happy – A smooth, friendly experience means customers come back.",
         "Builds trust – Good design makes your business look professional and reliable.",
         "Quick to use – Users can complete tasks easily, with less training or support.",
         "Grows with you – Design systems make it easy to add new features as your business expands.",
      ],
      strengths: [
         {
            title: "User-Centered Design",
            description:
               "We start by understanding your users’ needs and goals. Our design puts users first, making sure every part of your product is clear and easy to use.",
         },
         {
            title: "User Research",
            description:
               "We talk to real users and study how they work. This helps us find out what they like, what problems they have, and what will make their experience better.",
         },
         {
            title: "Prototyping",
            description:
               "Before we build, we show you simple models (prototypes) of your product. You can see, click, and test it early to make sure it’s just right — saving time and avoiding costly changes.",
         },
         {
            title: "Design Systems",
            description:
               "We create a set of design rules and elements (like colors, buttons, and fonts) to keep your brand and product consistent everywhere, now and as you grow.",
         },
         {
            title: "Modern Engaging Experience",
            description:
               "We use the latest trends and technology to make beautiful, interactive designs that work on any device.",
         },
      ],
      partnerDescription:
         "With HIST, you don’t just get a design team — you get a full tech partner who helps you at every steps like; Learning about your users, Planning and sketching ideas, Designing and testing your product, Making your design real, Offering ongoing support and updates, We make sure your UI/UX keeps your business strong today — and ready for tomorrow’s success.",
   },
   {
      id: "maintenance-support",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
      teamImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
      icon: Heart,
      title: "Maintenance & Support",
      shortDescription: "24/7 technical support and maintenance services for your digital assets.",
      longDescription:
         "Maintaining the functionality of software and systems is crucial for corporate success in the current digital era.  Professional maintenance and support is crucial because it guarantees that your digital tools remain safe, current, and error-free at all times.  We at HIST, the House of Information Science and Technology, offer professional care so you may concentrate on your development while we take care of the technology.  Our staff maintains the dependability of your systems, from resolving problems to adding new features, so your company can run smoothly.",
      features: ["Bug Fixes", "Performance Optimization", "Security Updates"],
      detailedFeatures: [
         {
            title: "Proactive Monitoring",
            description: "24/7 system monitoring with immediate alerting for issues",
         },
         {
            title: "Scheduled Maintenance",
            description: "Regular updates and optimizations to prevent problems",
         },
         {
            title: "Emergency Support",
            description: "Rapid response team for critical system issues",
         },
      ],
      benefits: [
         "24/7 help – Get support any time you need it, day or night.",
         "Fixes right away – We handle bugs and errors fast so your business never stops.",
         "Better performance – We optimize your systems so they run quicker and smoother.",
         "Stronger security – Regular updates protect your software from new threats.",
         "Peace of mind – Focus on your business, while we take care of the technical side.",
      ],
      strengths: [
         {
            title: "bug Fixes",
            description:
               "We quickly find and fix any bugs or errors in your software, making sure your business runs without problems.",
         },
         {
            title: "Performance Optimization",
            description:
               "We tune and upgrade your digital tools so they work faster and use less resources, giving you the best possible speed and efficiency.",
         },
         {
            title: "Security Updates",
            description:
               "We keep your software safe by installing the latest security patches, stopping hackers and protecting your data.",
         },
         {
            title: "Ongoing Maintenance",
            description:
               "We regularly check and update your systems to keep them up-to-date and reliable, preventing issues before they happen.",
         },
         {
            title: "Personalized Support",
            description:
               "Our team is always available to answer questions, offer advice, and help with anything you need.",
         },
      ],
      partnerDescription:
         "When you team up with HIST, you get more than just support — you get a tech partner for the long run. We help with; Setting up your maintenance plan, Regular check-ups and updates, Fast response when something goes wrong, Constant improvements and advice, Support whenever you need it. With HIST by your side, your digital systems will always be safe, strong, and ready for success.",
   },
   {
      id: "cloud-services",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
      teamImage: "https://images.unsplash.com/photo-1584169417032-d34e8d805e8b?auto=format&fit=crop&w=1200&q=80",
      icon: Calendar,
      title: "Cloud Services",
      shortDescription: "Cloud migration, deployment, and management services for modern infrastructure.",
      longDescription:
         "In today’s fast-evolving digital landscape, businesses need reliable, scalable technology that grows with them. Cloud Services make this possible by shifting systems to the internet, eliminating the need for physical servers and complex infrastructure. This modern approach boosts flexibility, reduces upfront costs, and enhances security and performance. With expert cloud migration, deployment, and management, your systems stay resilient and up-to-date. No matter where you or your customers are, cloud-powered solutions ensure smooth operations and continuous access, helping you stay competitive and ready for tomorrow.",
      features: ["AWS/Azure Setup", "DevOps", "Cloud Security"],
      detailedFeatures: [
         {
            title: "Cloud Migration",
            description: "Seamless transition of applications and data to the cloud",
         },
         {
            title: "Infrastructure as Code",
            description: "Automated, reproducible cloud environments using Terraform",
         },
         {
            title: "Cost Management",
            description: "Monitoring and optimization of cloud spending",
         },
      ],
      benefits: [
         "Move to the cloud easily – We help you move your data and apps safely.",
         "Set up and run smoothly – We handle cloud setup and daily management.",
         "Work faster and smarter – Use tools that improve speed and efficiency.",
         "Keep data safe – Strong cloud security protects your important information.",
         "Scale with your business – Add resources as your business grows without hassle.",
      ],
      strengths: [
         {
            title: "AWS/Asure Setup",
            description:
               "We set up your cloud infrastructure on leading platforms like Amazon Web Services (AWS) and Microsoft Azure, giving you powerful and reliable cloud solutions.",
         },
         {
            title: "DevOps",
            description:
               "Our DevOps experts automate deployment and management so your apps update quickly, work well, and stay available 24/7.",
         },
         {
            title: "Cloud Security",
            description:
               "We use the latest security methods to protect your cloud systems from threats, keeping your data safe and your business secure.",
         },
         {
            title: "Migration and Management",
            description:
               "We help you move your existing systems to the cloud smoothly and manage them efficiently so you can focus on your work.",
         },
         {
            title: "Reliable and Scalable",
            description:
               "Our cloud solutions grow with you, so you only pay for what you need and can easily expand when ready.",
         },
      ],
      partnerDescription:
         "When you work with HIST, you get more than technical service — you get a full cloud partner who supports you through; Planning your cloud move, Setting up your cloud platform, Managing and securing your cloud systems, Maintaining and updating services as needed, We make sure your cloud solution fits your business today and supports your goals for tomorrow.",
   },
];
