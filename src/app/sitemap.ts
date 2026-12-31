import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    "https://gireeshh741.github.io/Siddharoodha-Tabla-Music-Academy";

  const routes = [
    "",
    "about",
    "courses",
    "courses/tabla",
    "courses/music",
    "teachers",
    "journey",
    "gallery",
    "videos",
    "events",
    "achievements",
    "testimonials",
    "blog",
    "contact",
    "enquire",
    "privacy-policy",
    "terms",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}/${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}