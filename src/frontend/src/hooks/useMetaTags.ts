import { useEffect } from "react";

interface MetaTagsOptions {
  title: string;
  description: string;
  keywords?: string;
  ogType?: string;
  ogImage?: string;
  canonicalPath?: string;
}

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://trubondcleaningsydney.com.au/#business",
  name: "Tru Bond Cleaning Sydney",
  description:
    "Professional bond cleaning in Sydney with 100% bond back guarantee. End of lease cleaning, carpet steam cleaning, oven cleaning and window cleaning across all Sydney suburbs.",
  url: "https://trubondcleaningsydney.com.au",
  telephone: "+61488841883",
  priceRange: "$$",
  image: "/assets/generated/hero-bond-cleaning-sydney.dim_1200x600.jpg",
  logo: "/assets/generated/tru-bond-cleaning-logo-transparent.dim_400x400.png",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sydney",
    addressRegion: "NSW",
    postalCode: "2000",
    addressCountry: "AU",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -33.8688,
    longitude: 151.2093,
  },
  areaServed: {
    "@type": "City",
    name: "Sydney",
    sameAs: "https://www.wikidata.org/wiki/Q3130",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "07:00",
      closes: "20:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Bond Cleaning Services Sydney",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "End of Lease Cleaning Sydney",
          description:
            "Complete end of lease cleaning in Sydney following the real estate inspection checklist. 100% bond back guarantee.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Carpet Steam Cleaning Sydney",
          description:
            "Professional carpet steam cleaning using hot water extraction to remove stains, odours and allergens.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Window Cleaning Sydney",
          description:
            "Streak-free window cleaning for bond and end of lease inspections including tracks, frames and flyscreens.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Oven Cleaning Sydney",
          description:
            "Deep oven and kitchen cleaning removing built-up grease and grime for bond inspections.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Move-In Cleaning Sydney",
          description:
            "Thorough move-in cleaning using eco-friendly, non-toxic products for a fresh, hygienic home.",
        },
      },
    ],
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "500",
    bestRating: "5",
    worstRating: "1",
  },
  sameAs: ["https://trubondcleaningbrisbane.com"],
};

export function useMetaTags({
  title,
  description,
  keywords,
  ogType = "website",
  ogImage = "/assets/generated/hero-bond-cleaning-sydney.dim_1200x600.jpg",
  canonicalPath = "",
}: MetaTagsOptions) {
  useEffect(() => {
    // Title
    document.title = title;

    const baseUrl = window.location.origin;
    const absoluteImage = ogImage.startsWith("http")
      ? ogImage
      : `${baseUrl}${ogImage}`;
    const canonicalUrl = `${baseUrl}${canonicalPath}`;

    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? "property" : "name";
      let el = document.querySelector(
        `meta[${attr}="${name}"]`,
      ) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const setLink = (rel: string, href: string) => {
      let el = document.querySelector(
        `link[rel="${rel}"]`,
      ) as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
    };

    setMeta("description", description);
    if (keywords) setMeta("keywords", keywords);
    setMeta("robots", "index, follow");
    setMeta("author", "Tru Bond Cleaning Sydney");
    setMeta("geo.region", "AU-NSW");
    setMeta("geo.placename", "Sydney, NSW, Australia");
    setMeta("geo.position", "-33.8688;151.2093");
    setMeta("ICBM", "-33.8688, 151.2093");
    setMeta("language", "en-AU");

    // Open Graph
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:type", ogType, true);
    setMeta("og:image", absoluteImage, true);
    setMeta("og:url", canonicalUrl, true);
    setMeta("og:site_name", "Tru Bond Cleaning Sydney", true);
    setMeta("og:locale", "en_AU", true);

    // Twitter
    setMeta("twitter:card", ogImage ? "summary_large_image" : "summary");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", absoluteImage);

    // Canonical
    setLink("canonical", canonicalUrl);

    // JSON-LD LocalBusiness Schema (inject once, on home; remove on others)
    const SCHEMA_ID = "local-business-schema";
    if (canonicalPath === "/" || canonicalPath === "") {
      let schemaEl = document.getElementById(
        SCHEMA_ID,
      ) as HTMLScriptElement | null;
      if (!schemaEl) {
        schemaEl = document.createElement("script");
        schemaEl.id = SCHEMA_ID;
        schemaEl.type = "application/ld+json";
        document.head.appendChild(schemaEl);
      }
      schemaEl.textContent = JSON.stringify(LOCAL_BUSINESS_SCHEMA);
    }

    return () => {};
  }, [title, description, keywords, ogType, ogImage, canonicalPath]);
}
