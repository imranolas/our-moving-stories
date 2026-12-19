import { defineField, defineType, defineArrayMember } from "sanity";

export const settingsType = defineType({
  name: "settings",
  title: "Site Settings",
  type: "document",
  fieldsets: [
    {
      name: "seo",
      title: "Search and sharing",
      description:
        "What search results and link previews (WhatsApp, Facebook, etc.) show. Each page has its own description and share image; these cover the rest. Leave a field empty to keep the site's built-in one.",
      options: { collapsible: true },
    },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Site Title",
      description: "The title shown in browser tabs and search engine results.",
    }),

    defineField({
      name: "companyName",
      type: "string",
      title: "Company Name",
      description: "Full registered company name, displayed in the footer.",
    }),

    defineField({
      name: "companyNumber",
      type: "string",
      title: "Company Number",
      description: "8-digit Companies House registration number.",
      validation: (Rule) => Rule.regex(/^\d{8}$/),
    }),

    defineField({
      name: "url",
      type: "url",
      title: "Site URL",
      description: "The live website URL (e.g. https://ourmovingstories.org). Used for SEO and canonical links.",
      // Unused: the site's address is fixed in the code (web/src/lib/schema.ts). Hidden, data kept.
      hidden: true,
    }),

    defineField({
      name: "email",
      type: "email",
      title: "Contact Email",
      description: "Public contact email displayed on the site and linked in the footer.",
    }),

    defineField({
      name: "instagram",
      type: "string",
      title: "Instagram Handle",
      description: "Instagram username without the @ symbol.",
    }),

    defineField({
      name: "gaId",
      type: "string",
      title: "Google Analytics ID",
      description: "Measurement ID for Google Analytics (e.g. G-XXXXXXXXXX).",
      // Unused: the site uses Cloudflare Web Analytics (HANDOFF → Analytics). Hidden, data kept.
      hidden: true,
    }),

    defineField({
      name: "ogImage",
      type: "image",
      title: "Default share image",
      fieldset: "seo",
      description:
        "Shown in link previews for any page without a picture of its own. It's cropped to a wide 1200×630, so use the hotspot to keep the important part in frame.",
      options: { hotspot: true },
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 3,
      title: "Default meta description",
      fieldset: "seo",
      description: "The text under the title in search results and link previews, for any page without its own (about 120–155 characters).",
      validation: (Rule) => Rule.max(160).warning("Search results cut descriptions off at about 155 characters."),
    }),

    defineField({
      name: "eventsDescription",
      type: "text",
      rows: 3,
      title: "Events page (/events) meta description",
      fieldset: "seo",
      description: "The events listing.",
      validation: (Rule) => Rule.max(160).warning("Search results cut descriptions off at about 155 characters."),
    }),

    defineField({
      name: "sessionsDescription",
      type: "text",
      rows: 3,
      title: "Sessions page (/sessions) meta description",
      fieldset: "seo",
      description: "The session timetable.",
      validation: (Rule) => Rule.max(160).warning("Search results cut descriptions off at about 155 characters."),
    }),
  ],
});
