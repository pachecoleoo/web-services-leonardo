/**
 * URL pública canónica del portfolio.
 * Configurar NEXT_PUBLIC_SITE_URL=https://tu-dominio.com al publicar.
 * Las previews y localhost no se consideran dominios canónicos.
 */
const rawUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

export const siteUrl = (() => {
  if (!rawUrl) return undefined;
  try {
    const url = new URL(rawUrl);
    if (url.protocol !== "https:" && url.hostname !== "localhost") return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
})();

export const siteName = "Leonardo Web Services";
export const siteDescription =
  "Diseño y desarrollo web a medida con foco en experiencia de usuario, SEO y comunicación digital. Sitios web y sistemas para marcas y negocios en Argentina.";
