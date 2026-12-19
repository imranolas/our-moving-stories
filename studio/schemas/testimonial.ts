import { defineField, defineType } from "sanity";
import { DoubleQuoteIcon } from "@sanity/icons/DoubleQuote";

/** Folds quote marks, case and spacing so a highlight can be matched against the quote it comes from. */
const fold = (s = "") =>
  s
    .toLowerCase()
    .replace(/[“”"‘’'.…]/g, "")
    .replace(/\s+/g, " ")
    .trim();

export const testimonialType = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  icon: DoubleQuoteIcon,
  fields: [
    defineField({
      name: "quote",
      type: "text",
      rows: 8,
      title: "Their words",
      description:
        "Exactly as they wrote or said it, with a line break between paragraphs. Only use words the person has agreed to share.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "highlight",
      type: "string",
      title: "Highlight",
      description:
        "Optional. One sentence copied from the quote, shown large; the rest opens under “Read the full review”. Worth adding when the quote is longer than a few lines.",
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const quote = (context.document?.quote as string | undefined) ?? "";
          if (!value) return quote.length > 320 ? "This quote is long: a highlight keeps the section short." : true;
          if (!fold(quote).includes(fold(value))) return "Copy the highlight from the quote word for word, so it doesn't change what they said.";
          return true;
        }).warning(),
    }),
    defineField({
      name: "name",
      type: "string",
      title: "Name",
      description: "Optional. Leave empty to keep the quote anonymous. A first name is usually enough.",
    }),
    defineField({
      name: "context",
      type: "string",
      title: "Who they are",
      description: "Optional, e.g. “Mum of a 2-year-old, Southall”. Shown under the name, or on its own without one.",
    }),
    defineField({
      name: "source",
      type: "string",
      title: "Where it came from",
      options: {
        list: [
          { title: "Sent to us", value: "direct" },
          { title: "Eventbrite review", value: "eventbrite" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "direct",
    }),
    defineField({
      name: "sourceUrl",
      type: "url",
      title: "Link to the review",
      description: "Optional. The review on Eventbrite, so readers can see it there.",
      hidden: ({ parent }) => parent?.source !== "eventbrite",
    }),
    defineField({
      name: "event",
      type: "reference",
      title: "Event",
      to: [{ type: "event" }],
      description: "Optional. The quote also shows on this event's page, under the booking button.",
    }),
  ],
  preview: {
    select: { highlight: "highlight", quote: "quote", name: "name", context: "context", source: "source" },
    prepare: ({ highlight, quote, name, context, source }) => ({
      title: (highlight || quote || "Empty quote").replace(/^[“"]+/, ""),
      subtitle: [[name, context].filter(Boolean).join(", ") || "Anonymous", source === "eventbrite" && "Eventbrite review"]
        .filter(Boolean)
        .join(" · "),
    }),
  },
});
