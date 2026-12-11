import type { NextConfig } from "next";
import { cmsOrigin } from "./src/data/cms-config";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    const legacyRoutes = {
      "/hakkimizda": "/kurumsal/hakkimizda",
      "/yonetim-kurulu": "/kurumsal/yonetim-kurulu",
      "/kurumsal": "/kurumsal/hakkimizda",
      "/acil-yardim-calismalari": "/hizmetlerimiz/acil-yardim-calismalari",
      "/filistin-calismalari": "/hizmetlerimiz/filistin-ve-gazze-yardimlari",
      "/kurban-calismalari": "/hizmetlerimiz/kurban-calismalari",
      "/ramazan-calismalari": "/hizmetlerimiz/ramazan-calismalari",
      "/su-kuyusu-calismalari": "/hizmetlerimiz/su-kuyusu-calismalari",
      "/yetim-hamiligi-calismalari": "/hizmetlerimiz/yetim-hamiligi",
      "/yurtici-calismalar": "/hizmetlerimiz/yurtici-calismalar",
      "/yurtdisi-calismalar": "/hizmetlerimiz/yurtdisi-calismalar",
    };

    return Object.entries(legacyRoutes).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  async rewrites() {
    const mediaOrigin = process.env.CMS_MEDIA_PUBLIC_URL?.replace(/\/$/, "");
    if (mediaOrigin) {
      return [{ source: "/cms-media/:path*", destination: `${mediaOrigin}/:path*` }];
    }
    return cmsOrigin ? [{ source: "/cms-media/:path*", destination: `${cmsOrigin}/cms-media/:path*` }] : [];
  },
  images: {
    loader: "custom",
    loaderFile: "./src/data/site-image-loader.ts",
    qualities: [75, 85],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        port: "",
        pathname: "/vi/**",
        search: "",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
