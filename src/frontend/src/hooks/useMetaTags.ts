import { useEffect } from "react";

interface MetaTagsOptions {
  title: string;
  description: string;
  keywords?: string;
  ogType?: string;
  ogImage?: string;
  canonicalPath?: string;
}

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

    return () => {};
  }, [title, description, keywords, ogType, ogImage, canonicalPath]);
}
