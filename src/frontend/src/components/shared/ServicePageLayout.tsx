import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";

interface PricingItem {
  label: string;
  price: string;
}

interface ServicePageLayoutProps {
  heroImage: string;
  heroImageAlt: string;
  h1: string;
  tagline: string;
  intro: React.ReactNode;
  whatWeClean: string[];
  whySection: React.ReactNode;
  pricing: PricingItem[];
  seoContent?: React.ReactNode;
}

export function ServicePageLayout({
  heroImage,
  heroImageAlt,
  h1,
  tagline,
  intro,
  whatWeClean,
  whySection,
  pricing,
  seoContent,
}: ServicePageLayoutProps) {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative h-64 md:h-80 lg:h-96 overflow-hidden">
        <img
          src={heroImage}
          alt={heroImageAlt}
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <nav className="text-white/70 text-sm mb-3 flex items-center gap-2">
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ArrowRight className="h-3 w-3" />
              <Link to="/" className="hover:text-white transition-colors">
                Services
              </Link>
              <ArrowRight className="h-3 w-3" />
              <span className="text-white">{h1.split(" — ")[0]}</span>
            </nav>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-3">
              {h1}
            </h1>
            <p className="text-white/90 text-lg md:text-xl max-w-2xl">
              {tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="bg-teal py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-6 text-white text-sm font-semibold">
            {[
              "100% Bond Back Guarantee",
              "Fixed Price — No Surprises",
              "7 Days a Week",
              "Free Re-Clean If Needed",
            ].map((badge) => (
              <div key={badge} className="flex items-center gap-2">
                <Check className="h-4 w-4 flex-shrink-0" />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left: Content */}
            <div className="lg:col-span-2 space-y-8">
              <div className="prose prose-lg max-w-none text-foreground">
                {intro}
              </div>

              {/* What we clean */}
              <div>
                <h2 className="font-display text-2xl font-bold text-navy mb-6">
                  What We Clean
                </h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {whatWeClean.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 p-3 bg-teal-light rounded-lg"
                    >
                      <Check className="h-5 w-5 text-teal flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground font-medium">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Why section */}
              <div>{whySection}</div>

              {seoContent && (
                <div className="prose prose-lg max-w-none text-foreground">
                  {seoContent}
                </div>
              )}
            </div>

            {/* Right: Booking sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Pricing card */}
                <div className="bg-white rounded-2xl border border-border shadow-card p-6">
                  <h3 className="font-display text-xl font-bold text-navy mb-4">
                    Our Pricing
                  </h3>
                  <ul className="space-y-3 mb-6">
                    {pricing.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-center justify-between py-2 border-b border-border last:border-0"
                      >
                        <span className="text-sm text-foreground">
                          {item.label}
                        </span>
                        <span className="font-bold text-teal text-sm">
                          {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-muted-foreground mb-4">
                    All prices are fixed. No hidden fees. GST included.
                  </p>
                  <div className="space-y-3">
                    <WhatsAppButton
                      label="Book on WhatsApp"
                      className="w-full justify-center"
                    />
                    <Button
                      asChild
                      variant="outline"
                      className="w-full border-navy text-navy hover:bg-navy hover:text-white"
                    >
                      <Link to="/contact">Get Free Quote</Link>
                    </Button>
                  </div>
                </div>

                {/* Trust badges */}
                <div className="bg-teal-light rounded-2xl p-6">
                  <h3 className="font-display font-bold text-navy mb-4 text-sm uppercase tracking-wider">
                    Why Choose Us
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "100% Bond Back Guarantee",
                      "Fully Insured & Police Checked",
                      "Eco-Friendly Products",
                      "Free Re-Clean if Needed",
                      "Available 7 Days a Week",
                      "Fixed Upfront Pricing",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-navy font-medium"
                      >
                        <Check className="h-4 w-4 text-teal flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="navy-gradient py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Ready to Book? Get Your Free Quote Now!
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Message us on WhatsApp for a fast, friendly, fixed-price quote.
            We're available 7 days a week including public holidays.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <WhatsAppButton
              size="lg"
              variant="white"
              label="Chat on WhatsApp: 0488 841 883"
            />
            <Button
              asChild
              size="lg"
              className="bg-teal hover:bg-teal-dark text-white font-bold rounded-xl px-8"
            >
              <Link to="/contact">Fill in Quote Form</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
