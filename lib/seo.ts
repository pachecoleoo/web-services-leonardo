/**
 * Dominio público de producción.
 * NEXT_PUBLIC_SITE_URL permite reemplazarlo si se conecta un dominio propio.
 * Los despliegues de preview y el entorno local no deben indexarse.
 */
const productionUrl = "https://web-services-leonardo.vercel.app";
const rawUrl =
  process.env.VERCEL_ENV === "production"
    ? process.env.NEXT_PUBLIC_SITE_URL || productionUrl
    : process.env.VERCEL_ENV
      ? undefined
      : process.env.NODE_ENV === "production"
        ? process.env.NEXT_PUBLIC_SITE_URL || productionUrl
        : undefined;

export const siteUrl = (() => {
  if (!rawUrl) return undefined;
  try {
    const url = new URL(rawUrl);
    if (url.protocol !== "https:") return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
})();

export const siteName = "Leonardo Web Services";
export const siteDescription =
  "Diseño y desarrollo web a medida con foco en experiencia de usuario, SEO y comunicación digital. Sitios web y sistemas para marcas y negocios en Argentina.";
