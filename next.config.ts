import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Keep the WordPress-style URLs with a trailing slash (e.g. /about/) so search rankings carry over
  trailingSlash: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Old WordPress URLs that no longer exist
  async redirects() {
    return [
      { source: "/services/:path*", destination: "/", permanent: true },
      { source: "/hello-world/", destination: "/news-and-resources/", permanent: true },
      { source: "/test-post/", destination: "/news-and-resources/", permanent: true },
      { source: "/category/:path*", destination: "/news-and-resources/", permanent: true },
      { source: "/author/:path*", destination: "/news-and-resources/", permanent: true },
      { source: "/feed/:path*", destination: "/", permanent: true },
      { source: "/home/:path*", destination: "/", permanent: true },
      // WordPress media attachment pages nested under real pages, e.g. /technology/h-2/
      {
        source:
          "/:page(about|contact|hydrogen|technology|news-and-resources|faq|benefits-of-hydrogen-vehicles-over-battery)/:slug+",
        destination: "/:page/",
        permanent: true,
      },
      { source: "/wp-admin/:path*", destination: "/", permanent: false },
      { source: "/wp-login.php", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
