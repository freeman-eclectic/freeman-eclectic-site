const origin = "https://freeman-eclectic.com";

type PageMeta = { title: string; description: string; path: string; image: string; imageAlt: string };

export function siteMeta({ title, description, path, image, imageAlt }: PageMeta) {
  const url = origin + path;
  const imageUrl = origin + image;
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link" as const, rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Freeman Eclectic" },
    { property: "og:locale", content: "en_US" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: imageUrl },
    { property: "og:image:alt", content: imageAlt },
    { property: "og:image:width", content: "960" },
    { property: "og:image:height", content: "960" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
    { name: "twitter:image:alt", content: imageAlt },
  ];
}
