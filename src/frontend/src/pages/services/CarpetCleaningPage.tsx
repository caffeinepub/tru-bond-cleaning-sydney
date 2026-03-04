import { ServicePageLayout } from "../../components/shared/ServicePageLayout";
import { useMetaTags } from "../../hooks/useMetaTags";

export function CarpetCleaningPage() {
  useMetaTags({
    title:
      "Carpet Steam Cleaning Sydney | Bond Cleaning Carpet Service | Free Quote | Tru Bond Cleaning",
    description:
      "Professional carpet steam cleaning in Sydney for your bond clean. Tru Bond Cleaning Sydney uses hot water extraction to remove all stains, odours and allergens. Most Sydney real estate agents require professional carpet cleaning as part of bond. Book online for a free quote!",
    keywords:
      "carpet steam cleaning Sydney, carpet cleaning bond clean Sydney, professional carpet cleaning Sydney, hot water extraction Sydney, bond cleaning carpet Sydney, carpet stain removal Sydney, carpet odour removal Sydney, cheap carpet cleaning Sydney, same day carpet cleaning Sydney, bond back carpet clean Sydney, end of lease carpet cleaning Sydney",
    canonicalPath: "/services/carpet-cleaning",
  });

  return (
    <ServicePageLayout
      heroImage="/assets/generated/service-carpet-cleaning.dim_800x500.jpg"
      heroImageAlt="Professional carpet steam cleaning Sydney by Tru Bond Cleaning"
      h1="Carpet Steam Cleaning Sydney — Spotless Carpets, Full Bond Back"
      tagline="Powerful hot water extraction removes every stain, odour, and allergen. Most Sydney agents require professional carpet cleaning as part of your bond."
      intro={
        <>
          <p>
            Dirty carpets are one of the most common reasons landlords hold back
            bond money. If your carpets aren't spotless at your final
            inspection, you could lose hundreds of dollars. Tru Bond Cleaning
            Sydney's professional carpet steam cleaning service makes sure that
            doesn't happen to you.
          </p>
          <p>
            We use powerful hot water extraction machines — the same technology
            used by professional restorers — to deep clean your carpets from the
            inside out. We don't just mask odours or push dirt around. We pull
            it all out, leaving your carpets looking and smelling brand new.
          </p>
          <h3 className="font-display text-xl font-bold text-navy mt-4 mb-2">
            How Our Carpet Steam Cleaning Works
          </h3>
          <ol className="list-decimal pl-5 space-y-2 text-foreground">
            <li>
              Pre-inspection — We check the carpets for stains, damage, and
              high-traffic areas
            </li>
            <li>
              Pre-treatment — We apply a professional pre-spray to break down
              grease, stains, and allergens
            </li>
            <li>
              Hot water extraction — Our powerful machine injects hot water deep
              into the carpet fibres and extracts it with all the dirt
            </li>
            <li>
              Spot treatment — Stubborn stains get extra attention with
              specialised products
            </li>
            <li>Drying — Carpets dry within 2–4 hours</li>
          </ol>
        </>
      }
      whatWeClean={[
        "Pet stains and odours completely removed",
        "Coffee, wine, and food stains treated",
        "Dirt and mud extracted from deep fibres",
        "Dust mites and allergens eliminated",
        "General wear and discolouration reversed",
        "High-traffic areas pre-treated",
        "Stubborn spot stains with specialised products",
        "Receipt provided as proof for property manager",
      ]}
      whySection={
        <div>
          <h2 className="font-display text-2xl font-bold text-navy mb-4">
            Why Steam Cleaning Matters for Your Bond
          </h2>
          <p className="text-foreground leading-relaxed mb-4">
            Most real estate agents in Sydney require professional carpet steam
            cleaning as part of the bond clean checklist. Even if your carpets
            look okay, they often hold dust mites, allergens, and invisible
            stains that show up under UV light.
          </p>
          <p className="text-foreground leading-relaxed mb-4">
            A professional steam clean gives you the documentation you need — we
            provide a receipt that you can show your property manager as proof
            that the carpets were professionally cleaned.
          </p>
          <p className="text-foreground leading-relaxed">
            We offer carpet cleaning as a standalone service or bundled with
            your full end of lease clean for a better price. When you book both
            together, you save time and money.
          </p>
        </div>
      }
      pricing={[
        { label: "1-Bedroom Unit", price: "From $80" },
        { label: "2-Bedroom Unit", price: "From $120" },
        { label: "3-Bedroom House", price: "From $160" },
        { label: "4+ Bedroom House", price: "From $200" },
      ]}
      seoContent={
        <>
          <h3>Professional Carpet Steam Cleaning for Bond Inspections</h3>
          <p>
            Sydney real estate agents are experienced at spotting the difference
            between freshly vacuumed carpets and professionally steam-cleaned
            carpets. Even if your carpets look clean to the naked eye, they can
            contain embedded dirt, allergens, and microscopic stains that show
            up under inspection lighting.
          </p>
          <p>
            Our hot water extraction method is the gold standard in the cleaning
            industry. It penetrates deep into carpet fibres, loosens embedded
            grime, and extracts it completely — leaving your carpets genuinely
            clean, not just clean-looking.
          </p>
          <p>
            All our carpet cleaning technicians are trained and experienced. We
            bring all equipment and cleaning products — you don't need to supply
            anything. We work around your schedule and can come on weekends or
            at short notice.
          </p>
        </>
      }
    />
  );
}
