import { site } from "@/lib/site";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/dashboard", "/learn", "/checkout", "/auth", "/api"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
