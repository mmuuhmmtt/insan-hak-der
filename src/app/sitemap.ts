import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog";
import { HIDDEN_SERVICE_LIST_SLUGS, SERVICE_CATEGORIES } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const servicePaths = SERVICE_CATEGORIES
    .filter(({ slug }) => !HIDDEN_SERVICE_LIST_SLUGS.has(slug))
    .map(({ slug }) => `/hizmetlerimiz/${slug}`);
  const blogPaths = BLOG_POSTS.map(({ slug }) => `/blog/${slug}`);
  const paths = [
    "/",
    "/kurumsal/hakkimizda",
    "/kurumsal/yonetim-kurulu",
    "/galeri",
    "/blog",
    "/iletisim",
    "/bagis-yap",
    ...servicePaths,
    ...blogPaths,
  ];

  return paths.map((path) => ({ url: `https://www.insanhakder.org${path}` }));
}
