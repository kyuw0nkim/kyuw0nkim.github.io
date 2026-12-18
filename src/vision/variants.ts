// ===========================================================================
// One page, two entry points:
//   /vision/     → "dialogue" (constructive dialogue programs)
//   /portfolio/  → now redirects to /vision/ (portfolio/index.html), so "stem" is unused
// The variant comes from <html data-variant="…"> in each entry HTML.
// Overrides are empty for now, so both pages are identical.
// ===========================================================================

export type Variant = "dialogue" | "stem";

export interface VariantOverrides {
  /** Replaces the "I aim…" sentence under the headline. */
  vision?: string;
  /** Project ids (see data.ts `works`) in the order to show them. */
  worksOrder?: string[];
}

export const variantOverrides: Record<Variant, VariantOverrides> = {
  dialogue: {},
  stem: {},
};

export function currentVariant(): Variant {
  return document.documentElement.dataset.variant === "stem" ? "stem" : "dialogue";
}
