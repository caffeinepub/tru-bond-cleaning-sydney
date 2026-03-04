import { ServicePageLayout } from "../../components/shared/ServicePageLayout";
import { useMetaTags } from "../../hooks/useMetaTags";

export function EndOfLeasePage() {
  useMetaTags({
    title:
      "End of Lease Cleaning Sydney | Bond Cleaning | 100% Bond Back Guarantee | Tru Bond Cleaning",
    description:
      "Need end of lease cleaning in Sydney? Tru Bond Cleaning Sydney follows the real estate inspection checklist exactly — guaranteed bond back or we re-clean for free. Fixed price, fully insured. Book your bond clean online today!",
    keywords:
      "end of lease cleaning Sydney, bond cleaning Sydney, vacate cleaning Sydney, end of tenancy cleaning Sydney, bond back guarantee Sydney, exit cleaning Sydney, move out cleaning Sydney, lease end cleaning Sydney, bond clean checklist Sydney, real estate approved cleaning Sydney, bond cleaning cost Sydney, professional vacate cleaners Sydney, bond cleaning near me Sydney",
    canonicalPath: "/services/end-of-lease-cleaning",
  });

  return (
    <ServicePageLayout
      heroImage="/assets/generated/service-end-of-lease-cleaning.dim_800x500.jpg"
      heroImageAlt="End of lease cleaning service in Sydney by Tru Bond Cleaning - spotless apartment ready for inspection"
      h1="End of Lease Cleaning Sydney — Get Your Full Bond Back"
      tagline="Professional, thorough, and guaranteed. We follow the exact real estate inspection checklist so you pass first time."
      intro={
        <>
          <p>
            Moving out of your rental is stressful enough without worrying about
            the clean. That's where Tru Bond Cleaning Sydney steps in. We take
            care of everything so you can focus on your move.
          </p>
          <p>
            End of lease cleaning — also called bond cleaning or vacate cleaning
            — is a comprehensive top-to-bottom clean of your entire rental
            property. Real estate agents and landlords use a detailed inspection
            checklist, and they expect the property to be in the same condition
            as when you moved in. One missed spot can cost you part of your
            bond.
          </p>
          <p>
            At Tru Bond Cleaning Sydney, we follow the exact checklist your
            property manager uses. We clean every room, every surface, and every
            corner — nothing gets missed.
          </p>
        </>
      }
      whatWeClean={[
        "Kitchen: oven interior and exterior, rangehood filters, stovetop, sink",
        "Benchtops, inside all cupboards and drawers, splashback",
        "Bathrooms: shower screens, tiles, grout, toilet bowl, vanity",
        "Mirrors, exhaust fans, all bathroom fixtures",
        "Living areas: vacuuming, mopping, dusting ceiling fans",
        "Light fittings, skirting boards, window sills, light switches",
        "Bedrooms: built-in wardrobes inside and out, all surfaces",
        "Laundry: tub, taps, inside cupboards",
        "Walls: spot cleaning marks and scuffs",
        "Windows: internal window cleaning (external as add-on)",
        "Garage: sweep and mop",
        "Door handles, doors, and door frames",
      ]}
      whySection={
        <div>
          <h2 className="font-display text-2xl font-bold text-navy mb-4">
            Why Choose Tru Bond Cleaning Sydney?
          </h2>
          <p className="text-foreground leading-relaxed mb-4">
            We guarantee your bond back. If the real estate agent is not happy
            after our clean, we come back and re-clean at no extra cost. That's
            our promise to you.
          </p>
          <p className="text-foreground leading-relaxed mb-4">
            We use eco-friendly, professional-grade cleaning products that are
            safe for kids and pets but tough on grime. Our team is fully
            insured, police-checked, and trained to real estate standards.
          </p>
          <p className="text-foreground leading-relaxed">
            We serve all Sydney suburbs including Parramatta, Blacktown,
            Liverpool, Penrith, Sutherland, North Sydney, Eastern Suburbs, Inner
            West, and more.
          </p>
        </div>
      }
      pricing={[
        { label: "Studio", price: "From $250" },
        { label: "1 Bedroom", price: "From $300" },
        { label: "2 Bedrooms", price: "From $380" },
        { label: "3 Bedrooms", price: "From $480" },
        { label: "4+ Bedrooms", price: "From $600" },
      ]}
      seoContent={
        <>
          <h3>End of Lease Cleaning Sydney — Complete Guide</h3>
          <p>
            End of lease cleaning in Sydney (also known as bond cleaning or
            vacate cleaning) is the most important thing you do before handing
            back your keys. Real estate agents across Sydney use detailed
            room-by-room checklists during their final inspection, and they look
            at every surface, every corner, and every appliance.
          </p>
          <p>
            Most Sydney landlords and property managers require the property to
            be returned in the same clean condition as documented in your entry
            condition report. If the exit condition report shows the property is
            not up to standard, they have the right to claim from your rental
            bond to cover the cost of professional cleaning.
          </p>
          <p>
            By booking Tru Bond Cleaning Sydney, you get a team that knows
            exactly what Sydney real estate agents look for. We've helped
            hundreds of Sydney tenants get their full bond back, from studio
            apartments in the CBD to 5-bedroom family homes in the Hills
            District and beyond.
          </p>
          <h3>What Does End of Lease Cleaning Include?</h3>
          <p>
            A proper end of lease clean covers every single area of the property
            — not just the visible surfaces. We clean inside ovens, inside
            cupboards, inside wardrobes, exhaust fans, rangehood filters, shower
            grout, window tracks, and everything in between.
          </p>
          <p>
            We bring all our own professional equipment and commercial-grade
            cleaning products. You don't need to supply anything — just let us
            know the date and give us access, and we'll take care of the rest.
          </p>
        </>
      }
    />
  );
}
