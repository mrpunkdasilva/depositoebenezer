import type { MetadataRoute } from "next";
import { produtos } from "@/lib/data";
import { getSiteUrl } from "@/lib/site-url";

const base = getSiteUrl().replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const estaticas: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/catalogo`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/calculadora`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/unidades`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sobre`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  const produtosUrls: MetadataRoute.Sitemap = produtos.map((produto) => ({
    url: `${base}/produto/${produto.id}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...estaticas, ...produtosUrls];
}
