import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Leaf,
  Phone,
  RefreshCcw,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  WhatsAppButton,
  WhatsAppIcon,
} from "../components/shared/WhatsAppButton";
import { useMetaTags } from "../hooks/useMetaTags";

const services = [
  {
    id: "end-of-lease",
    title: "End of Lease Cleaning",
    shortDesc:
      "The complete top-to-bottom clean for your rental. We follow the exact real estate inspection checklist — nothing gets missed.",
    image: "/assets/generated/service-end-of-lease-cleaning.dim_800x500.jpg",
    imageAlt:
      "End of lease cleaning service in Sydney by Tru Bond Cleaning - spotless apartment ready for inspection",
    path: "/services/end-of-lease-cleaning",
    badge: "Most Popular",
  },
  {
    id: "carpet",
    title: "Carpet Steam Cleaning",
    shortDesc:
      "Powerful hot water extraction removes stains, odours, and allergens. Most agents require professional carpet cleaning as part of your bond.",
    image: "/assets/generated/service-carpet-cleaning.dim_800x500.jpg",
    imageAlt: "Professional carpet steam cleaning Sydney by Tru Bond Cleaning",
    path: "/services/carpet-cleaning",
    badge: null,
  },
  {
    id: "window",
    title: "Window Cleaning",
    shortDesc:
      "Streak-free sparkling windows, inside and out. We clean tracks, frames, sills, and flyscreens too.",
    image: "/assets/generated/service-window-cleaning.dim_800x500.jpg",
    imageAlt:
      "Window cleaning service Sydney by Tru Bond Cleaning - sparkling clean windows",
    path: "/services/window-cleaning",
    badge: null,
  },
  {
    id: "oven",
    title: "Oven Cleaning",
    shortDesc:
      "Commercial-grade degreasers cut through years of baked-on grease. Your oven will look factory fresh for inspection.",
    image: "/assets/generated/service-oven-cleaning.dim_800x500.jpg",
    imageAlt: "Oven and kitchen deep cleaning Sydney by Tru Bond Cleaning",
    path: "/services/oven-cleaning",
    badge: null,
  },
  {
    id: "move-in",
    title: "Move-In Cleaning",
    shortDesc:
      "Start fresh in a genuinely clean home. Perfect for families with kids and pets — we use eco-friendly, non-toxic products.",
    image: "/assets/generated/service-move-in-cleaning.dim_800x500.jpg",
    imageAlt: "Move-in cleaning service Sydney by Tru Bond Cleaning",
    path: "/services/move-in-cleaning",
    badge: null,
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: "100% Bond Back Guarantee",
    desc: "If your agent isn't happy, we come back and re-clean for free. No arguments. No hassle.",
  },
  {
    icon: CheckCircle2,
    title: "Fully Insured & Police Checked",
    desc: "Every cleaner on our team holds a current police check and we carry full public liability insurance.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Products",
    desc: "We use professional-grade, biodegradable cleaning products that are safe for kids, pets, and the planet.",
  },
  {
    icon: RefreshCcw,
    title: "Free Re-Clean if Needed",
    desc: "Not happy with the result? We come straight back and fix it — completely free of charge.",
  },
];

const steps = [
  {
    num: "01",
    title: "Book Online or WhatsApp",
    desc: "Tell us your address, property size, and preferred date. We give you a fixed-price quote straight away — no hourly rates, no surprises.",
  },
  {
    num: "02",
    title: "We Clean Thoroughly",
    desc: "Our experienced team arrives on time and cleans every inch of your property using the exact checklist your real estate agent uses.",
  },
  {
    num: "03",
    title: "Get Your Bond Back",
    desc: "You pass the inspection with flying colours and collect every dollar of your bond. If anything's missed, we fix it for free!",
  },
];

const testimonials = [
  {
    name: "Jessica M.",
    suburb: "Parramatta",
    rating: 5,
    text: "Absolutely amazing service! I was so stressed about my bond inspection but the Tru Bond team made it so easy. They cleaned everything from top to bottom and I got my full bond back the same week. Highly recommend to anyone in Sydney!",
  },
  {
    name: "David K.",
    suburb: "Inner West",
    rating: 5,
    text: "Best bond cleaners in Sydney! They followed the exact real estate checklist and the property looked better than when I moved in. The oven clean was incredible — I didn't think it could get that clean. 10 out of 10!",
  },
  {
    name: "Sarah T.",
    suburb: "Eastern Suburbs",
    rating: 5,
    text: "I've used bond cleaners before but Tru Bond Cleaning Sydney is on a different level. They were on time, professional, and thorough. The carpets came up brand new after the steam clean. Got my $3,200 bond back in full. Worth every cent!",
  },
];

const faqs = [
  {
    q: "What is bond cleaning and why is it required?",
    a: `Bond cleaning (also called end of lease cleaning) is a thorough deep clean of your rental property when you move out. Your landlord or property manager requires it to make sure the property is spotless for the next tenant.

In NSW, most leases say you must return the property in the same condition as when you moved in. If you skip bond cleaning, your landlord can take money out of your rental bond to pay for professional cleaners — and that money comes straight out of your pocket!`,
  },
  {
    q: "Why is bond cleaning important?",
    a: `Bond cleaning is super important because your rental bond is usually 4 weeks' rent — that's a LOT of money. A proper bond clean means you get every dollar back. It also protects you from disputes with your landlord.

Real estate agents use detailed inspection checklists, and if anything is missed, they will charge you. At Tru Bond Cleaning Sydney, we follow the exact same checklists the agents use, so nothing gets missed.`,
  },
  {
    q: "How much does a bond clean cost in Sydney?",
    a: `Bond cleaning prices in Sydney depend on the size of your property. Here's a rough guide:

• Studio: $250–$350
• 1 Bedroom: $300–$420
• 2 Bedrooms: $380–$520
• 3 Bedrooms: $480–$650
• 4+ Bedrooms: $600–$900+

Prices can go up if you add carpet steam cleaning, window cleaning, or oven cleaning. At Tru Bond Cleaning Sydney, we give you a fixed upfront price — no hidden fees!`,
  },
  {
    q: "What is full bond cleaning?",
    a: `Full bond cleaning (or full end of lease cleaning) means we clean EVERYTHING in your rental property. We're talking every room, every surface, every corner.

This includes all bathrooms, toilets, kitchen (inside the oven, rangehood, and cupboards), living areas, bedrooms, laundry, walls (spot cleaning), skirting boards, light switches, window sills, and more. We even clean inside the wardrobes!

A full bond clean gives you the best chance of getting 100% of your bond money back.`,
  },
  {
    q: "Which are the top-rated bond cleaning companies near me?",
    a: `Here are the top 5 bond cleaning companies in Sydney in 2025:

1. Jim's Cleaning (jimscleaning.com.au) — One of Australia's most recognised cleaning brands. Large network of franchised cleaners across Sydney with a bond back guarantee. Trusted by thousands of renters for decades.

2. Simply Spotless Cleaning (simplyspotlesscleaning.com.au) — Popular Sydney-based company known for attention to detail, eco-friendly products, and satisfaction guarantee. Follows real estate inspection checklists to the letter.

3. Bond Cleaning in Sydney (bondcleaninginsydney.com.au) — Solid reputation for quality bond cleans at competitive prices. Transparent pricing, trained cleaners, and add-on services like carpet and oven cleaning.

4. Electrodry (electrodry.com.au) — Famous for carpet steam cleaning and also offers full bond cleaning. Trained technicians with branded products and equipment. Thousands of Sydney customers trust them yearly.

5. Tru Bond Cleaning Sydney (trubondcleaningbrisbane.com) — Your dedicated bond cleaning specialist serving all Sydney suburbs. 100% bond back guarantee, transparent pricing, no hidden costs, free re-cleans, and eco-friendly products safe for kids and pets. Book via WhatsApp on 0488 841 883 for a fast friendly quote.`,
  },
  {
    q: "Which cleaning products are best for bond cleaning?",
    a: `The best cleaning products for bond cleaning are:

• Sugar Soap — Great for cleaning walls and removing marks
• Spray Nine Multi-Purpose Cleaner — Works on kitchens, bathrooms, and surfaces
• Exit Mould or White King — For bathroom grout and tiles
• Easy-Off Oven Cleaner — The go-to for removing tough oven grease
• Domestos Bleach — For deep toilet cleaning
• White Vinegar & Bicarb Soda — Natural, eco-friendly option for most surfaces
• CLR (Calcium, Lime & Rust Remover) — For tough hard water stains on taps and shower screens

Professional cleaners like Tru Bond Cleaning Sydney use commercial-grade versions of these products for much better results than what you can buy in a supermarket.`,
  },
  {
    q: "How much does professional bond cleaning typically cost in Sydney?",
    a: `Professional bond cleaning in Sydney typically costs between $300 and $900 depending on the property size. Here is a detailed breakdown:

• Studio apartment: $250–$350
• 1-bedroom unit: $300–$420
• 2-bedroom unit: $380–$520
• 3-bedroom house: $480–$650
• 4-bedroom house: $600–$900

Extra services like carpet steam cleaning ($80–$200), oven cleaning ($60–$100), and window cleaning ($50–$150) add to the total. Always choose a company that gives you a fixed-price quote upfront — never pay by the hour for bond cleaning!`,
  },
  {
    q: "What products are best for bond cleaning carpets?",
    a: `The best products for cleaning carpets during a bond clean are:

• Bissell Professional Carpet Cleaning Formula (bissell.com) — Perfect for removing stains and odours from carpets
• Rug Doctor Carpet Cleaner (rugdoctor.com.au) — A powerful professional formula available online and in hardware stores
• Preen Carpet Shampoo (preen.com.au) — An Australian favourite for deep carpet cleaning
• Wool Wash (Gentle) — For delicate wool carpets, use a gentle formula
• Stanley Steemer Carpet Cleaning Concentrate (amazon.com.au) — A commercial-strength option used by professional cleaners

For the best results, use a hot water extraction (steam cleaning) machine combined with a quality pre-spray treatment. Most real estate agents require professional carpet steam cleaning as part of the bond clean.`,
  },
  {
    q: "How do I choose a reliable bond cleaner?",
    a: `Choosing a reliable bond cleaner in Sydney is easy if you follow these steps:

1. Check reviews — Look at Google Reviews and Trustpilot. Go for companies with 4.5 stars or more.
2. Ask about a guarantee — A trustworthy cleaner will offer a bond back guarantee and a free re-clean if the agent isn't happy.
3. Get a fixed price — Always get a written, fixed-price quote. Avoid companies that charge by the hour.
4. Check what's included — Make sure the quote covers ALL areas: kitchen, bathrooms, carpets, windows, and outside areas.
5. Check they're insured — A professional cleaning company should have public liability insurance.
6. Ask about experience — How long have they been doing bond cleaning? Do they know the local real estate inspection checklists?

Tru Bond Cleaning Sydney ticks all these boxes. We've helped hundreds of Sydney renters get their full bond back!`,
  },
  {
    q: "Can I book a bond cleaning company online with a satisfaction guarantee?",
    a: `Yes, absolutely! You can book Tru Bond Cleaning Sydney right now via WhatsApp on 0488 841 883 or fill in our online contact form.

We offer a 100% satisfaction guarantee — if your real estate agent finds anything that doesn't meet their standard, we come back and re-clean it for FREE. No arguments, no hassle. We want you to get your full bond back just as much as you do.

Booking is quick and easy — just tell us your address, property size, and preferred date, and we'll give you a fixed-price quote straight away.`,
  },
];

export function HomePage() {
  useMetaTags({
    title:
      "Bond Cleaning Sydney | #1 End of Lease Cleaners | 100% Bond Back Guarantee | Tru Bond Cleaning",
    description:
      "Looking for bond cleaning in Sydney? Tru Bond Cleaning Sydney guarantees your full bond back. Trusted by thousands of Sydney renters. End of lease cleaning, carpet steam cleaning, oven & window cleaning. Fixed price, fully insured. Book online today!",
    keywords:
      "bond cleaning Sydney, end of lease cleaning Sydney, bond back guarantee Sydney, vacate cleaning Sydney, bond clean Sydney, exit cleaning Sydney, move out cleaning Sydney, carpet steam cleaning Sydney, window cleaning Sydney, oven cleaning Sydney, professional bond cleaners Sydney, cheap bond cleaning Sydney, same day bond cleaning Sydney, bond cleaning near me, end of tenancy cleaning Sydney, real estate approved bond clean, lease cleaning Sydney, bond clean cost Sydney, best bond cleaners Sydney",
    canonicalPath: "/",
  });

  return (
    <div className="pt-16">
      {/* ============================
          HERO SECTION
          ============================ */}
      <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden">
        <img
          src="/assets/generated/hero-bond-cleaning-sydney.dim_1200x600.jpg"
          alt="Professional bond cleaners from Tru Bond Cleaning Sydney cleaning a sparkling apartment"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="hero-overlay" />
        <div className="relative container mx-auto px-4 py-20 lg:py-28">
          <div className="max-w-3xl">
            {/* Trust pill */}
            <div className="inline-flex items-center gap-2 bg-teal/20 border border-teal/30 rounded-full px-4 py-2 mb-6">
              <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
              <span className="text-white text-sm font-semibold">
                Sydney's #1 Rated Bond Cleaning Service
              </span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Sydney's Most Trusted
              <br />
              <span className="text-teal">Bond Cleaning Service</span>
            </h1>

            <p className="text-white/90 text-xl md:text-2xl font-medium mb-8 leading-relaxed">
              Get your full bond back —{" "}
              <span className="text-teal font-bold">guaranteed.</span>
              <br />
              We clean every inch of your property so your landlord is
              impressed.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="https://wa.me/61488841883"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-7 py-4 rounded-xl text-lg transition-colors shadow-lg"
                data-ocid="home.hero.primary_button"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Book Now on WhatsApp
              </a>
              <Button
                asChild
                size="lg"
                className="bg-white hover:bg-teal-light text-navy font-bold px-7 py-4 rounded-xl text-lg shadow-lg"
                data-ocid="home.hero.secondary_button"
              >
                <Link to="/contact">Get Free Quote</Link>
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: ShieldCheck, label: "100% Bond Back Guarantee" },
                { icon: Star, label: "5-Star Rated" },
                { icon: Clock, label: "Same Day Available" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2"
                >
                  <Icon className="h-4 w-4 text-teal" />
                  <span className="text-white text-sm font-semibold">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================
          WHY CHOOSE US
          ============================ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-teal font-semibold text-sm uppercase tracking-wider mb-3">
              Why Sydney Renters Choose Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy">
              The Bond Back Experts You Can Trust
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-teal-light rounded-2xl p-6 hover:shadow-card-hover transition-shadow group"
              >
                <div className="w-12 h-12 bg-teal rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-display font-bold text-navy text-lg mb-2">
                  {title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================
          SERVICES OVERVIEW
          ============================ */}
      <section className="py-16 section-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-teal font-semibold text-sm uppercase tracking-wider mb-3">
              Everything You Need
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mb-4">
              Our Bond Cleaning Services in Sydney
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From end of lease cleaning to carpet steam cleaning and window
              cleaning — we've got your entire bond clean covered.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 group"
                data-ocid={`home.services.item.${index + 1}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {service.badge && (
                    <span className="absolute top-3 left-3 bg-teal text-white text-xs font-bold px-3 py-1 rounded-full">
                      {service.badge}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-navy text-lg mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>
                  <Link
                    to={service.path}
                    className="inline-flex items-center gap-1 text-teal font-semibold text-sm hover:gap-2 transition-all"
                  >
                    Learn More <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================
          HOW IT WORKS
          ============================ */}
      <section className="py-16 bg-navy">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-teal font-semibold text-sm uppercase tracking-wider mb-3">
              Simple Process
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              How It Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line (desktop) */}
            <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-teal/30" />

            {steps.map((step, i) => (
              <div key={step.num} className="text-center relative">
                <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-teal/20 border-2 border-teal mb-6 mx-auto">
                  <span className="font-display text-2xl font-bold text-teal">
                    {step.num}
                  </span>
                  {i < steps.length - 1 && (
                    <ChevronDown className="md:hidden absolute -bottom-8 left-1/2 -translate-x-1/2 text-teal/50 h-5 w-5" />
                  )}
                </div>
                <h3 className="font-display font-bold text-white text-xl mb-3">
                  {step.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed max-w-xs mx-auto">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://wa.me/61488841883"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Start with Step 1 — Book Now
            </a>
          </div>
        </div>
      </section>

      {/* ============================
          TESTIMONIALS
          ============================ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-teal font-semibold text-sm uppercase tracking-wider mb-3">
              What Our Customers Say
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy">
              Real Reviews from Sydney Renters
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card
                key={t.name}
                className="border-border shadow-card hover:shadow-card-hover transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 text-yellow-400 fill-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-foreground text-sm leading-relaxed mb-4 italic">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-teal-light rounded-full flex items-center justify-center">
                      <span className="font-display font-bold text-navy text-sm">
                        {t.name[0]}
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-navy text-sm">{t.name}</p>
                      <p className="text-muted-foreground text-xs">
                        {t.suburb}, Sydney
                      </p>
                    </div>
                    <div className="ml-auto">
                      <WhatsAppIcon className="h-5 w-5 text-green-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ============================
          FAQ SECTION
          ============================ */}
      <section className="py-16 section-gradient" id="faq">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-teal font-semibold text-sm uppercase tracking-wider mb-3">
              Got Questions?
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mb-4">
              Frequently Asked Questions About Bond Cleaning in Sydney
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to know about bond cleaning in Sydney —
              answered simply and clearly.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.q}
                  value={`faq-${index}`}
                  className="bg-white rounded-xl border border-border shadow-card px-6 data-[state=open]:shadow-card-hover"
                  data-ocid={`home.faq.item.${index + 1}`}
                >
                  <AccordionTrigger className="font-display font-semibold text-navy text-left hover:text-teal hover:no-underline py-5 text-base md:text-lg">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-foreground text-sm md:text-base leading-relaxed pb-5 whitespace-pre-line">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ============================
          FINAL CTA
          ============================ */}
      <section className="py-16 bg-navy">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-block text-teal font-semibold text-sm uppercase tracking-wider mb-4">
              Don't Risk Your Bond
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Get Your Bond Back? Book Today!
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Join hundreds of happy Sydney renters who got their full bond back
              with Tru Bond Cleaning Sydney. Book now for a fast, fixed-price
              quote with no hidden fees.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/61488841883"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Book on WhatsApp: 0488 841 883
              </a>
              <Button
                asChild
                size="lg"
                className="bg-teal hover:bg-teal-dark text-white font-bold rounded-xl px-8 py-4 text-lg"
              >
                <Link to="/contact">
                  <Phone className="h-5 w-5 mr-2" />
                  Get Free Quote Online
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
