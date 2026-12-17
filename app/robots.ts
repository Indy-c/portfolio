import { siteUrl } from "@/lib/portfolio";
export default function robots() {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: siteUrl + "/sitemap.xml" };
}
