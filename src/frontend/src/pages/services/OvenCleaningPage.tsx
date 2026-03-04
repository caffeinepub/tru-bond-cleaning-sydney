import { ServicePageLayout } from "../../components/shared/ServicePageLayout";
import { useMetaTags } from "../../hooks/useMetaTags";

export function OvenCleaningPage() {
  useMetaTags({
    title:
      "Oven Cleaning Sydney | Deep Kitchen Bond Clean | Grease Removal | Tru Bond Cleaning",
    description:
      "Professional oven and kitchen deep cleaning in Sydney for your bond inspection. Tru Bond Cleaning Sydney removes built-up grease and grime from ovens, stovetops, rangehoods and kitchen surfaces. Agents always check the oven — don't risk losing your bond. Book now for a free quote!",
    keywords:
      "oven cleaning Sydney, oven deep clean Sydney, kitchen cleaning bond inspection Sydney, rangehood cleaning Sydney, bond cleaning oven Sydney, stovetop cleaning Sydney, oven grease removal Sydney, kitchen degreasing Sydney, oven clean bond back Sydney, professional oven cleaning Sydney",
    canonicalPath: "/services/oven-cleaning",
  });

  return (
    <ServicePageLayout
      heroImage="/assets/generated/service-oven-cleaning.dim_800x500.jpg"
      heroImageAlt="Oven and kitchen deep cleaning Sydney by Tru Bond Cleaning"
      h1="Oven Cleaning Sydney — Deep Clean That Passes Every Inspection"
      tagline="The oven is the first thing agents check. Our commercial-strength deep clean makes your oven look factory fresh — guaranteed."
      intro={
        <>
          <p>
            The oven is one of the first things property managers check during a
            bond inspection — and it's one of the hardest things to clean
            properly on your own. Built-up grease, burnt food, and tough stains
            can take hours to scrub if you don't have the right products. Tru
            Bond Cleaning Sydney's professional oven cleaning service takes care
            of the hard work for you.
          </p>
          <p>
            We use professional dip-tank and brush techniques combined with
            commercial-strength degreasers to break down years of baked-on
            grime. The result? An oven that looks factory fresh — clean enough
            to impress even the fussiest property manager.
          </p>
          <h3 className="font-display text-xl font-bold text-navy mt-4 mb-2">
            Eco-Friendly Products
          </h3>
          <p>
            We use biodegradable, non-toxic degreasers wherever possible. Our
            products are safe for families, kids, and pets. We never use caustic
            lye-based chemicals that can damage your oven's surfaces or leave
            harmful residue. Your kitchen is safe to use straight after our
            clean.
          </p>
        </>
      }
      whatWeClean={[
        "Oven interior — racks, walls, floor, ceiling",
        "Oven door glass — inside and outside",
        "Oven exterior — front panel, knobs, top surface",
        "Rangehood — filters, interior, exterior (grease removed completely)",
        "Stovetop — burners, grates, drip trays, surface",
        "Kitchen benchtops and splashback",
        "Microwave — interior and exterior",
        "Kitchen sink and taps",
      ]}
      whySection={
        <div>
          <h2 className="font-display text-2xl font-bold text-navy mb-4">
            Why Professional Oven Cleaning is Worth It
          </h2>
          <p className="text-foreground leading-relaxed mb-4">
            Trying to clean a greasy oven yourself can take 3–4 hours and still
            leave residue. Commercial degreasers that professionals use are much
            stronger than supermarket oven cleaners. They cut through grease in
            minutes, not hours. And unlike DIY cleaning, professional oven
            cleaning leaves no chemical smell or residue — safe for cooking
            straight away.
          </p>
          <p className="text-foreground leading-relaxed mb-4">
            Property managers know the difference between a DIY oven clean and a
            professional one. A professionally cleaned oven gives you a much
            better chance of passing your inspection.
          </p>
          <p className="text-foreground leading-relaxed">
            Our oven cleaning service is available as a standalone booking or as
            part of your full end of lease bond clean. When bundled, it's faster
            and more affordable.
          </p>
        </div>
      }
      pricing={[
        { label: "Oven Cleaning (standalone)", price: "From $60" },
        { label: "Oven + Rangehood + Stovetop", price: "From $100" },
        { label: "Full Kitchen Package", price: "From $150" },
        { label: "Bundle with Bond Clean", price: "Discounted rate" },
      ]}
      seoContent={
        <>
          <h3>Why Oven Cleaning is Critical for Your Bond Return</h3>
          <p>
            In Sydney's highly competitive rental market, property managers hold
            tenants to strict standards during exit inspections. The kitchen —
            and especially the oven — is almost always the focus of the most
            detailed scrutiny. An oven that has visible grease splatter,
            burnt-on food residue, or cloudy door glass is an immediate red
            flag.
          </p>
          <p>
            Real estate agencies in Sydney commonly deduct $150–$300 from tenant
            bonds specifically for oven cleaning if the appliance is not
            professionally cleaned. At Tru Bond Cleaning Sydney, our oven deep
            clean service costs significantly less than what your agent would
            charge from your bond — and you get to keep your bond money.
          </p>
          <p>
            We cover all Sydney suburbs and are available 7 days a week. Say
            goodbye to greasy ovens — and hello to your bond money!
          </p>
        </>
      }
    />
  );
}
