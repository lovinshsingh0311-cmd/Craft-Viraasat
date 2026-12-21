/** Child pages belong to the same editorial navigation destination. */
export function activeNavigationLabel(pathname: string, hash: string) {
  if (pathname === "/")
    return hash === "crafts" ? "Explore" : hash === "authenticity" ? "Authenticity" : "";
  if (pathname === "/marketplace" || pathname.startsWith("/product/")) return "Marketplace";
  if (pathname === "/artisans" || pathname.startsWith("/artisans/")) return "Artisans";
  if (pathname.startsWith("/passports/")) return "Authenticity";
  if (pathname === "/about") return "About";
  if (pathname.startsWith("/collections/")) return "Explore";
  return "";
}
