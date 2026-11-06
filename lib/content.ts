import { cache } from "react";
import { type Content, defaults, type SectionKey } from "./content-defaults";

type Row = { key: string; data: Record<string, unknown> };

const FALLBACK_IMAGE = "/assets/images/hero-plumber.jpg";
const FALLBACK_ICON = "/assets/icons/plumbing.svg";

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function mergeContent(rows: Row[]): Content {
  const merged = { ...defaults } as Record<string, unknown>;
  for (const row of rows) {
    if (row.key in defaults) {
      merged[row.key] = { ...(defaults[row.key as SectionKey] as object), ...row.data };
    }
  }

  // A half-filled new service must not break the pages that list services.
  const content = merged as Content;
  return {
    ...content,
    services: {
      items: content.services.items
        .filter((service) => service.title?.trim())
        .map((service) => ({
          ...service,
          slug: service.slug?.trim() || slugify(service.title),
          image: service.image || FALLBACK_IMAGE,
          icon: service.icon || FALLBACK_ICON,
        })),
    },
  };
}

// Cached until a save in the admin panel clears it, or for an hour at most.
// Any failure falls back to the defaults, so the site never goes down with Supabase.
export const getContent = cache(async (): Promise<Content> => {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return mergeContent([]);

  try {
    const response = await fetch(`${url}/rest/v1/content?select=key,data`, {
      headers: { apikey: key, "Accept-Profile": "faza" },
      next: { revalidate: 3600, tags: ["content"] },
    });
    if (!response.ok) throw new Error(`Supabase responded ${response.status}`);
    return mergeContent((await response.json()) as Row[]);
  } catch (error) {
    console.warn("Using default content:", error instanceof Error ? error.message : error);
    return mergeContent([]);
  }
});
