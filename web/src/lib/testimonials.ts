import { stegaClean } from "@sanity/client/stega";
import { clip } from "./text";

export type Testimonial = {
  _id: string;
  quote: string;
  highlight?: string;
  name?: string;
  context?: string;
  source?: "direct" | "eventbrite";
  sourceUrl?: string;
  event?: { name?: string; slug?: { current?: string } };
};

/** GROQ projection for a testimonial. */
export const TESTIMONIAL_FIELDS = `_id, quote, highlight, name, context, source, sourceUrl, event->{ name, slug }`;

/**
 * The quote as paragraphs, without the quote marks editors paste around it (the design draws its own).
 * Stega is dropped: the string is split and trimmed, which would break its markers.
 */
export function paragraphs(quote = ""): string[] {
  return stegaClean(quote)
    .trim()
    .replace(/^[“"]+|[”"]+$/g, "")
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** One line to show at a glance: the highlight, a short quote whole, or the start of a long one. */
export function pullLine(t: Testimonial): { text: string; whole: boolean } {
  if (t.highlight?.trim()) return { text: t.highlight, whole: false };
  const text = paragraphs(t.quote).join(" ");
  return text.length <= 200 ? { text, whole: true } : { text: clip(text, 160), whole: false };
}

/** "Priya, Mum of a 2-year-old"; the source when there's neither. */
export function credit(t: Testimonial): string {
  const who = [t.name, t.context].map((s) => stegaClean(s ?? "").trim()).filter(Boolean).join(", ");
  return who || (stegaClean(t.source) === "eventbrite" ? "Eventbrite review" : "");
}
