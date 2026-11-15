export function getSiteUrl(): string {
  const configurada = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const producao = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const ambiente = process.env.VERCEL_URL?.trim() ?? process.env.URL?.trim();

  const bruta =
    configurada ||
    (producao ? `https://${producao}` : "") ||
    (ambiente ? `https://${ambiente}` : "") ||
    "https://deposito-ebenezer.vercel.app";

  return bruta.startsWith("http") ? bruta : `https://${bruta}`;
}
