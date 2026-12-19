import { defineField, defineType, defineArrayMember } from "sanity";
import { DocumentIcon } from "@sanity/icons/Document";

export const pageType = defineType({
  name: "page",
  title: "Page",
  type: "document",
  icon: DocumentIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Title",
      description: "The page title, shown in the browser tab and used for SEO.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      title: "Slug",
      description:
        "The URL path for this page (e.g. 'about' becomes /about). Use 'index' for the homepage.",
      options: {
        source: "title",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "seoTitle",
      type: "string",
      title: "SEO title",
      description:
        "Optional. The full title shown in search results and browser tabs (about 60 characters). Leave empty to use “Title · Our Moving Stories”.",
      validation: (Rule) => Rule.max(70).warning("Search results cut titles off at about 60 characters."),
    }),
    defineField({
      name: "description",
      type: "text",
      title: "Meta Description",
      description:
        "The text search engines and link previews show under the title (about 120–155 characters). Leave empty to use the default in Site Settings.",
      rows: 3,
      validation: (Rule) => Rule.max(160).warning("Search results cut descriptions off at about 155 characters."),
    }),
    defineField({
      name: "ogImage",
      type: "image",
      title: "Share image",
      description:
        "Optional. Shown when a link to this page is shared (WhatsApp, Facebook, etc.), cropped to a wide 1200×630. Leave empty to use the hero image, or the default in Site Settings.",
      options: { hotspot: true },
    }),

    defineField({
      name: "pageBuilder",
      type: "array",
      title: "Page Builder",
      description: "Add and arrange content sections to build the page layout.",
      of: [
        defineArrayMember({
          name: "hero",
          type: "hero",
        }),
        defineArrayMember({
          name: "textSection",
          type: "textSection",
        }),
        defineArrayMember({
          name: "people",
          type: "peopleSection",
        }),
        defineArrayMember({
          name: "events",
          type: "eventsSection",
        }),
        defineArrayMember({
          name: "upcomingSessions",
          type: "upcomingSessionsSection",
        }),
        defineArrayMember({
          name: "testimonials",
          type: "testimonialsSection",
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      slug: "slug.current",
    },
    prepare({ title, slug }) {
      return {
        title: title || "Untitled",
        subtitle: slug,
        media: DocumentIcon,
      };
    },
  },
});
