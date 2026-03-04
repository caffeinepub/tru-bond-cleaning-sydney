import { ServicePageLayout } from "../../components/shared/ServicePageLayout";
import { useMetaTags } from "../../hooks/useMetaTags";

export function MoveInCleaningPage() {
  useMetaTags({
    title:
      "Move In Cleaning Sydney | Pre-Move Cleaning Service | Eco-Friendly | Tru Bond Cleaning",
    description:
      "Move into a spotlessly clean, hygienic home with Tru Bond Cleaning Sydney's move-in cleaning service. Perfect for families with kids and pets — we use eco-friendly, non-toxic products. Bond cleaning specialists serving all Sydney suburbs. Book today for a fresh start!",
    keywords:
      "move in cleaning Sydney, pre-move cleaning Sydney, new home cleaning Sydney, move-in house cleaning Sydney, bond cleaning company Sydney, eco-friendly cleaning Sydney, family-safe cleaning Sydney, move in clean Sydney, new rental cleaning Sydney, professional house cleaning Sydney, cleaning before moving in Sydney",
    canonicalPath: "/services/move-in-cleaning",
  });

  return (
    <ServicePageLayout
      heroImage="/assets/generated/service-move-in-cleaning.dim_800x500.jpg"
      heroImageAlt="Move-in cleaning service Sydney by Tru Bond Cleaning"
      h1="Move-In Cleaning Sydney — Start Fresh in a Spotless Home"
      tagline="Move into a genuinely clean, hygienic home. Perfect for families with kids and pets — we use eco-friendly, non-toxic products."
      intro={
        <>
          <p>
            Moving into a new home is exciting — but you want to make sure it's
            clean before you unpack your things. Even if the previous tenants
            had a bond clean done, a fresh move-in clean gives you peace of mind
            that your new home is truly clean, hygienic, and ready for your
            family.
          </p>
          <p>
            Tru Bond Cleaning Sydney's move-in cleaning service covers every
            room from top to bottom. We clean all surfaces, floors, kitchens,
            bathrooms, and windows so your new home feels fresh and welcoming
            from the moment you walk in.
          </p>
          <h3 className="font-display text-xl font-bold text-navy mt-4 mb-2">
            Great for Families with Kids and Pets
          </h3>
          <p>
            We use eco-friendly, non-toxic cleaning products that are completely
            safe for children and animals. You don't have to worry about
            chemical residue on floors or surfaces where your little ones play.
          </p>
        </>
      }
      whatWeClean={[
        "Full kitchen clean — oven, rangehood, stovetop, benchtops, sink",
        "Inside all cupboards and drawers",
        "All bathrooms — shower, bath, toilet, vanity, tiles, mirrors",
        "Bedrooms — vacuuming, mopping, dusting, skirting boards",
        "Living areas — all surfaces, light fittings, switches",
        "Laundry area — tub, taps, inside cupboards",
        "Windows — internal tracks, frames, and sills",
        "Floors — swept, vacuumed, and mopped throughout",
        "Walls — spot cleaning fingerprints and marks",
        "Garage or storage areas on request",
      ]}
      whySection={
        <div>
          <h2 className="font-display text-2xl font-bold text-navy mb-4">
            Why Book a Move-In Clean?
          </h2>
          <p className="text-foreground leading-relaxed mb-4">
            You never truly know what happened in a property before you moved
            in. Even a property that looks clean on the surface can hide
            bacteria, mould spores, and allergens in corners and grout lines.
          </p>
          <p className="text-foreground leading-relaxed mb-4">
            A professional move-in clean gives you confidence that your home is
            genuinely hygienic, a fresh start without someone else's dirt, and
            protection for your family — especially young children and pets.
          </p>
          <p className="text-foreground leading-relaxed">
            Bundle your move-in clean with carpet steam cleaning for a better
            price. We service all Sydney suburbs 7 days a week, including
            weekends and public holidays.
          </p>
        </div>
      }
      pricing={[
        { label: "Studio", price: "From $200" },
        { label: "1 Bedroom", price: "From $250" },
        { label: "2 Bedrooms", price: "From $320" },
        { label: "3 Bedrooms", price: "From $420" },
        { label: "4+ Bedrooms", price: "From $550" },
      ]}
      seoContent={
        <>
          <h3>Move-In Cleaning Sydney — A Hygienic Fresh Start</h3>
          <p>
            A move-in clean is one of the most overlooked but most valuable
            services for Sydney renters and homeowners. Even when a previous
            tenant has completed a bond clean, the cleaning standard can vary
            significantly. Our move-in clean goes above and beyond to ensure
            your new home meets the highest hygiene standards.
          </p>
          <p>
            We pay special attention to areas that are often missed in standard
            cleans — under appliances, inside kitchen cupboards, bathroom
            exhaust fans, window tracks, and the tops of door frames. We also
            check for mould in wet areas and treat any affected surfaces.
          </p>
          <p>
            Book your move-in clean today. We'll give you a fast, fixed-price
            quote with no surprises. Welcome to your fresh new home!
          </p>
        </>
      }
    />
  );
}
