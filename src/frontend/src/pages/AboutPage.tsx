import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Award, Check, Clock, Leaf, Shield, Users } from "lucide-react";
import { WhatsAppButton } from "../components/shared/WhatsAppButton";
import { useMetaTags } from "../hooks/useMetaTags";

const values = [
  {
    icon: Check,
    title: "Honesty",
    desc: "We give you a fixed price and stick to it. No hidden fees. No nasty surprises when the job is done.",
  },
  {
    icon: Award,
    title: "Quality",
    desc: "We follow the exact real estate inspection checklists. We don't cut corners — ever.",
  },
  {
    icon: Clock,
    title: "Reliability",
    desc: "We show up on time, every time. We do the job right the first time so you don't have to worry.",
  },
  {
    icon: Shield,
    title: "Guarantee",
    desc: "If your agent isn't happy with the result, we come back and fix it for free. Simple as that.",
  },
];

const stats = [
  { num: "500+", label: "Happy Customers" },
  { num: "100%", label: "Bond Back Success Rate" },
  { num: "7", label: "Days a Week" },
  { num: "5★", label: "Average Rating" },
];

const suburbs = [
  "Parramatta",
  "Liverpool",
  "Blacktown",
  "Penrith",
  "Sutherland Shire",
  "Eastern Suburbs",
  "Inner West",
  "North Sydney",
  "Hills District",
  "Hornsby",
  "Ryde",
  "Manly",
  "Bondi",
  "Newtown",
  "Chatswood",
];

export function AboutPage() {
  useMetaTags({
    title:
      "About Tru Bond Cleaning Sydney | Trusted Bond Cleaners | Fully Insured & 5-Star Rated",
    description:
      "Tru Bond Cleaning Sydney is a fully insured, 5-star rated bond cleaning company serving all Sydney suburbs. We specialise in end of lease cleaning, carpet steam cleaning, oven and window cleaning with a 100% bond back guarantee. Meet the team that thousands of Sydney renters trust.",
    keywords:
      "about Tru Bond Cleaning Sydney, professional bond cleaners Sydney, trusted cleaning company Sydney, best bond cleaning Sydney, insured bond cleaners Sydney, 5 star bond cleaning Sydney, bond cleaning specialists Sydney, Tru Bond Cleaning reviews Sydney, experienced bond cleaners Sydney",
    canonicalPath: "/about",
    ogImage: "/assets/generated/about-team-tru-bond-cleaning.dim_800x500.jpg",
  });

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <img
          src="/assets/generated/about-team-tru-bond-cleaning.dim_800x500.jpg"
          alt="Tru Bond Cleaning Sydney professional team of bond cleaners"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
              About Tru Bond Cleaning Sydney
            </h1>
            <p className="text-white/90 text-lg md:text-xl max-w-2xl">
              Sydney's dedicated bond cleaning specialists — committed to
              getting your full bond back.
            </p>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="bg-teal py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-6 text-white text-sm font-semibold">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-display font-bold">
                  {stat.num}
                </div>
                <div className="text-white/80 text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-teal font-semibold text-sm uppercase tracking-wider mb-3">
                Our Story
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mb-6">
                We Started Because Renters Deserve Better
              </h2>
              <div className="space-y-4 text-foreground leading-relaxed">
                <p>
                  We are Sydney's dedicated bond cleaning specialists. At Tru
                  Bond Cleaning, our one goal is simple: get your full bond
                  back.
                </p>
                <p>
                  We started because we saw too many renters losing hundreds of
                  dollars from their bond simply because the clean wasn't up to
                  standard. We knew there had to be a better way — one that was
                  affordable, professional, and guaranteed.
                </p>
                <p>
                  So we built a cleaning service that follows the exact same
                  room-by-room inspection checklists that Sydney real estate
                  agents use. We trained our team to the highest professional
                  standards. We invested in commercial-grade cleaning equipment.
                  And we backed it all with a bond back guarantee that puts your
                  mind at ease.
                </p>
                <p>
                  Today, we've helped over 500 Sydney renters get their full
                  bond back. We're proud of every five-star review and every
                  customer who walked away with money in their pocket.
                </p>
              </div>
              <div className="mt-8">
                <WhatsAppButton
                  label="Chat With Our Team on WhatsApp"
                  size="lg"
                />
              </div>
            </div>

            <div className="relative">
              <img
                src="/assets/generated/about-team-tru-bond-cleaning.dim_800x500.jpg"
                alt="Tru Bond Cleaning Sydney professional team of bond cleaners"
                className="rounded-2xl shadow-card-hover w-full h-80 object-cover"
                loading="lazy"
              />
              {/* Overlay badge */}
              <div className="absolute -bottom-6 -left-6 bg-navy rounded-2xl p-5 shadow-card-hover">
                <div className="text-4xl font-display font-bold text-teal">
                  500+
                </div>
                <div className="text-white text-sm font-semibold">
                  Happy Customers
                </div>
                <div className="text-white/70 text-xs">Across Sydney</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 section-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-teal font-semibold text-sm uppercase tracking-wider mb-3">
              What We Stand For
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy">
              Our Values
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow text-center"
              >
                <div className="w-14 h-14 bg-teal rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-display font-bold text-navy text-xl mb-2">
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

      {/* Why trust us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-teal font-semibold text-sm uppercase tracking-wider mb-3">
                Our Promise
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mb-6">
                Why Sydney Renters Trust Us
              </h2>
              <ul className="space-y-4">
                {[
                  {
                    icon: Users,
                    title: "500+ Happy Customers Across Sydney",
                    desc: "We've helped hundreds of Sydney renters get their full bond back.",
                  },
                  {
                    icon: Award,
                    title: "100% Bond Back Success Rate",
                    desc: "Every customer who followed our process got their full bond back.",
                  },
                  {
                    icon: Shield,
                    title: "Fully Insured & Police Checked Team",
                    desc: "Every team member holds a current police clearance and we carry full public liability insurance.",
                  },
                  {
                    icon: Leaf,
                    title: "Eco-Friendly Products Safe for Kids & Pets",
                    desc: "We use biodegradable, non-toxic products throughout — completely safe for your whole family.",
                  },
                  {
                    icon: Clock,
                    title: "Available 7 Days a Week",
                    desc: "We work weekends and public holidays to fit your moving schedule.",
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <li key={title} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-teal-light rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="h-5 w-5 text-teal" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy">{title}</h3>
                      <p className="text-muted-foreground text-sm mt-1">
                        {desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-navy rounded-2xl p-8 text-white">
              <h3 className="font-display text-2xl font-bold mb-6 text-teal">
                Our Service Area
              </h3>
              <p className="text-white/80 mb-6 text-sm leading-relaxed">
                We cover all Sydney suburbs. Here are just some of the areas we
                service:
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {suburbs.map((suburb) => (
                  <span
                    key={suburb}
                    className="bg-white/10 border border-white/20 rounded-full px-3 py-1 text-sm text-white/90"
                  >
                    {suburb}
                  </span>
                ))}
                <span className="bg-teal/20 border border-teal/30 rounded-full px-3 py-1 text-sm text-teal font-semibold">
                  + Many More
                </span>
              </div>
              <div className="border-t border-white/10 pt-6">
                <p className="text-white/80 text-sm mb-4">
                  Not sure if we cover your suburb? Send us a WhatsApp and we'll
                  confirm straight away.
                </p>
                <WhatsAppButton
                  label="Check Your Suburb: 0488 841 883"
                  variant="white"
                  className="w-full justify-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 navy-gradient">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Your Bond Back?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Book your bond clean today and join the hundreds of Sydney renters
            who got their full bond back with Tru Bond Cleaning Sydney.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <WhatsAppButton
              size="lg"
              variant="white"
              label="Book on WhatsApp: 0488 841 883"
            />
            <Button
              asChild
              size="lg"
              className="bg-teal hover:bg-teal-dark text-white font-bold rounded-xl px-8"
            >
              <Link to="/contact">Get Free Quote Online</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
