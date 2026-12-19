import { defineArrayMember, defineField, defineType } from "sanity";
import { DoubleQuoteIcon } from "@sanity/icons/DoubleQuote";

export const testimonialsSectionType = defineType({
  name: "testimonialsSection",
  title: "Testimonials",
  type: "object",
  icon: DoubleQuoteIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Heading",
      description: "Wrap words in *asterisks* to make them coral.",
      initialValue: "In their *own words.*",
    }),
    defineField({
      name: "intro",
      type: "text",
      rows: 2,
      title: "Intro",
      description: "Optional. A short line beside the heading.",
    }),
    defineField({
      name: "testimonials",
      type: "array",
      title: "Quotes",
      description: "Pick and order up to six. Leave empty to show the newest four.",
      of: [defineArrayMember({ type: "reference", to: [{ type: "testimonial" }] })],
      validation: (Rule) => Rule.max(6).unique(),
    }),
    defineField({
      name: "theme",
      type: "string",
      title: "Colour",
      options: {
        list: [
          { title: "Cream", value: "cream" },
          { title: "Purple", value: "purple" },
          { title: "Dark", value: "dark" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "dark",
    }),
  ],
  preview: {
    select: { title: "title", count: "testimonials.length" },
    prepare: ({ title, count }) => ({
      title: (title || "Testimonials").replace(/\*/g, ""),
      subtitle: count ? `Testimonials · ${count} quote${count === 1 ? "" : "s"}` : "Testimonials · newest four",
    }),
  },
});
