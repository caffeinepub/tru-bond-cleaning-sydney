import { ServicePageLayout } from "../../components/shared/ServicePageLayout";
import { useMetaTags } from "../../hooks/useMetaTags";

export function WindowCleaningPage() {
  useMetaTags({
    title:
      "Window Cleaning Sydney | Bond Clean Window Service | Streak-Free Guarantee | Tru Bond Cleaning",
    description:
      "Professional window cleaning in Sydney for bond and end of lease cleans. Tru Bond Cleaning Sydney delivers streak-free, crystal-clear windows — tracks, frames, sills and flyscreens included. Don't fail your bond inspection over dirty windows. Book today!",
    keywords:
      "window cleaning Sydney, end of lease window cleaning Sydney, bond clean window service Sydney, streak-free window cleaning Sydney, window washing Sydney, bond cleaning windows Sydney, professional window cleaners Sydney, flyscreen cleaning Sydney, window frame cleaning Sydney, vacate window cleaning Sydney",
    canonicalPath: "/services/window-cleaning",
  });

  return (
    <ServicePageLayout
      heroImage="/assets/generated/service-window-cleaning.dim_800x500.jpg"
      heroImageAlt="Window cleaning service Sydney by Tru Bond Cleaning - sparkling clean windows"
      h1="Window Cleaning Sydney — Streak-Free, Crystal Clear Results"
      tagline="Dirty windows are a dead giveaway at final inspection. We deliver streak-free, crystal-clear results every time."
      intro={
        <>
          <p>
            Dirty windows are a dead giveaway during a final rental inspection.
            Property managers notice them straight away, and they can hold back
            bond money to pay for professional window cleaning. Don't let that
            happen — let Tru Bond Cleaning Sydney deliver sparkling, streak-free
            windows every time.
          </p>
          <p>
            Our window cleaning service covers both internal and external
            windows, tracks, frames, and sills. We use professional-grade
            squeegees, scrubbers, and cleaning solutions to remove every smudge,
            water mark, and streak. When we're done, your windows will look like
            they're not even there!
          </p>
          <h3 className="font-display text-xl font-bold text-navy mt-4 mb-2">
            Our Method
          </h3>
          <p>
            We don't use harsh chemicals that leave residue. Our eco-safe
            cleaning solutions break down grime without damaging window seals or
            tints. Our team works quickly and carefully, protecting your floors
            and furniture from drips. We always leave the area cleaner than we
            found it.
          </p>
        </>
      }
      whatWeClean={[
        "Internal window surfaces — squeegeed to a streak-free finish",
        "External window surfaces — ground floor and accessible upper floors",
        "Window tracks — wiped clean of dust, grime, and mould",
        "Window frames — dust and grime removed",
        "Window sills — dusted and wiped clean",
        "Flyscreen cleaning — removed, washed, and replaced",
        "Sliding door glass — cleaned inside and out",
        "Glass panels and partitions throughout the property",
      ]}
      whySection={
        <div>
          <h2 className="font-display text-2xl font-bold text-navy mb-4">
            Why Clean Windows Matter for Your Bond
          </h2>
          <p className="text-foreground leading-relaxed mb-4">
            Real estate inspection checklists specifically include windows.
            Agents run their fingers along tracks and look for smudges on the
            glass. Even one dirty window can trigger a re-clean request, costing
            you time and money. Getting your windows professionally cleaned
            removes any doubt.
          </p>
          <p className="text-foreground leading-relaxed mb-4">
            Window cleaning is included in our full bond clean packages or
            available as a standalone service. When you bundle window cleaning
            with your end of lease clean, you get a discounted rate and one team
            handles everything.
          </p>
          <p className="text-foreground leading-relaxed">
            We service all Sydney suburbs, from Parramatta and Blacktown to the
            Eastern Suburbs, North Shore, and Inner West. Our team is available
            7 days a week.
          </p>
        </div>
      }
      pricing={[
        { label: "Studio / 1-Bedroom", price: "From $50" },
        { label: "2-Bedroom Unit", price: "From $80" },
        { label: "3-Bedroom House", price: "From $100" },
        { label: "4+ Bedroom House", price: "From $130" },
      ]}
      seoContent={
        <>
          <h3>Professional Window Cleaning for Sydney Bond Inspections</h3>
          <p>
            Sydney property managers are meticulous about window cleanliness
            during bond inspections. They check every pane, run fingers along
            tracks, and look for water spots, smudges, and streaks. Windows that
            look clean in general lighting can reveal marks under bright
            inspection lighting.
          </p>
          <p>
            Our professional window cleaning uses the right equipment for every
            window type — from standard aluminium-framed windows to
            double-glazed panels and tinted glass. We use purpose-formulated
            cleaning solutions that won't leave residue or damage any surface.
          </p>
          <p>
            Book your window clean today. Crystal clear windows are just one
            message away!
          </p>
        </>
      }
    />
  );
}
