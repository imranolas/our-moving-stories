/**
 * Adds the parents' testimonials as Testimonial documents and a Testimonials section to the homepage,
 * between "Coming up" and "About".
 *
 * Run from the studio folder, against the *production* dataset only:
 *   SANITY_STUDIO_DATASET=production npx sanity exec scripts/seed-testimonials.ts --with-user-token
 *
 * Safe to run twice: the testimonials have fixed IDs and are only created when missing, and the homepage
 * section is only added when the homepage has none. The /testimonials page itself is left as it is.
 *
 * Sources: the two quotes on the /testimonials page, a thank-you message from Bero (a grandparent; the
 * granddaughter's name is left out on purpose), and the Creativity & Connection feedback form
 * (Google Form, Jun–Dec 2026; anonymous, so no names). Many parents write in English as a second
 * language, so the grammar is lightly edited for reading; the meaning, the claims and the tone are
 * theirs. Form answers are matched to events by date: June to Creativity & Connection, late November to
 * the Wednesday Move and Make sessions at Open Havelock. Highlights, "Who they are" lines and event links
 * are suggestions for the team to check in Studio.
 */
import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2024-10-17" });
const { dataset } = client.config();

if (dataset !== "production") {
  console.error(`Refusing to run: this script only writes to the "production" dataset (current: "${dataset}").`);
  process.exit(1);
}

const key = () => Math.random().toString(36).slice(2, 14);

type Quote = { _id: string; quote: string; highlight?: string; name?: string; context?: string; event?: string };

const QUOTES: Quote[] = [
  {
    "_id": "testimonial-toddler-groups",
    "quote": "As a mum, I would independently vouch for these as some of the best, most well-run groups for toddlers I have seen. The quality of the craft resources, the energy and creativity of Sarah and Gabi, their years of experience and their total commitment to child development and making memories are unmatched by any other provider I have experienced!\nNot only that, but the social side extends to parents as well: come and meet friends you didn't know were neighbours, and learn about the other activities coming up. Superstars!",
    "highlight": "I would independently vouch for these as some of the best, most well-run groups for toddlers I have seen.",
    "context": "Mum of a toddler"
  },
  {
    "_id": "testimonial-move-and-make-southall",
    "quote": "I currently attend the Move & Make sessions with my two-year-old daughter. As a resident of Southall, it is fantastic to have this type of activity in the local area. It is unlike anything else we have done locally, or even further afield in central London. My daughter and I really enjoy the combination of movement and dance followed by an art and craft activity, all inspired by a weekly theme.\nSarah has a real gift for interacting with the children and involving them through music, movement and dance. It has been a wonderful opportunity for me to see my daughter's capabilities and potential. Gabi is very skilled artistically and has a lovely approach. We have used ideas from the art and craft activities to be creative in different ways at home, especially because the resources include lots of household items like egg boxes and cotton wool.\nIt has also been a really nice opportunity to meet other parents in the local area. It is a very warm, welcoming and friendly environment where we can chat about parenting in a relaxed and supportive way.",
    "highlight": "It is unlike anything else we have done locally, or even further afield in central London.",
    "context": "Mum of a 2-year-old, Southall"
  },
  {
    "_id": "testimonial-bero",
    "quote": "Our heartfelt thanks for all the wonderful activities that Sarah and Gabi arrange for us every week.\nI come to these sessions with my granddaughter, who is nearly two. She has made lots of friends, grown in confidence and enjoys trying the new experiences the group opens up for her.\nThis is a much-needed community group that brings children and families together for fun in a safe environment.",
    "highlight": "She has made lots of friends, grown in confidence and enjoys trying the new experiences the group opens up for her.",
    "name": "Bero",
    "context": "Grandparent of a toddler"
  },
  {
    "_id": "testimonial-feedback-2026-06-18",
    "quote": "The wonderful part is the sense of togetherness: we enjoy dancing, painting and other creative activities. My daughter and I love coming to this session, and seeing diverse groups of people connect and share moments.\nThank you for this session, which gives us time to enjoy ourselves. Thanks to Sarah, Gabi and Supreet for all your efforts.",
    "highlight": "My daughter and I love coming to this session",
    "context": "From our feedback form",
    "event": "539f5070-523c-4694-a144-09d5ff7d3e3b"
  },
  {
    "_id": "testimonial-feedback-2026-06-19",
    "quote": "It's one of a kind. An amazing connection between mum and child. I love being part of it.\nThank you all for your creativity and dedication.",
    "context": "From our feedback form",
    "event": "539f5070-523c-4694-a144-09d5ff7d3e3b"
  },
  {
    "_id": "testimonial-feedback-2026-11-26a",
    "quote": "Really engaging for both parents and children.\nThe staff are very warm and welcoming to all!",
    "context": "From our feedback form",
    "event": "event-eb-2002907813186"
  },
  {
    "_id": "testimonial-feedback-2026-11-26b",
    "quote": "We really enjoy it there. The children are free to go all around, it's a nice environment for them to play, and they are very safe. Everyone is very helpful and very humble. It's like being in our own home: lots of freedom, no restrictions, nice food and nice activities every time. Really commendable.",
    "highlight": "It's like being in our own home",
    "context": "From our feedback form",
    "event": "event-eb-2002907813186"
  },
  {
    "_id": "testimonial-feedback-2026-11-27a",
    "quote": "A chance to connect with other local families in a safe, enclosed space.",
    "context": "From our feedback form",
    "event": "event-eb-2002907813186"
  },
  {
    "_id": "testimonial-feedback-2026-11-27b",
    "quote": "Everything: the selection of toys, the art and creativity, the love and kindness of the staff and volunteers, and their genuine interest in the children and what they do.\nSuch a sweet group. I definitely recommend them.",
    "highlight": "Such a sweet group. I definitely recommend them.",
    "context": "From our feedback form",
    "event": "event-eb-2002907813186"
  },
  {
    "_id": "testimonial-feedback-2026-11-27c",
    "quote": "Everything, especially the movement session for the grown-ups.\nPlease keep the sessions going, so we and our little ones can have a good time, with fun, creativity and learning!",
    "context": "From our feedback form",
    "event": "event-eb-2002907813186"
  },
  {
    "_id": "testimonial-feedback-2026-11-30",
    "quote": "Everyone is welcome, and the activities involve the toddlers and the mums too. It's a complete package for kids and mums.\nKeep it up, Move and Make! A big thank you to everyone for their continued efforts. I can't afford to miss a single day with them. Every time, there's something new for the little ones to learn.",
    "highlight": "I can't afford to miss a single day with them.",
    "context": "From our feedback form",
    "event": "event-eb-2002907813186"
  }
];

// The homepage section shows these, in this order.
const HOMEPAGE = [
  "testimonial-bero",
  "testimonial-toddler-groups",
  "testimonial-feedback-2026-11-30",
  "testimonial-feedback-2026-11-27b",
];

async function run() {
  const tx = client.transaction();
  for (const q of QUOTES) {
    if (q.highlight && !q.quote.includes(q.highlight)) throw new Error(`The highlight for ${q._id} isn't in its quote.`);
    tx.createIfNotExists({
      _id: q._id,
      _type: "testimonial",
      quote: q.quote,
      ...(q.highlight ? { highlight: q.highlight } : {}),
      ...(q.name ? { name: q.name } : {}),
      ...(q.context ? { context: q.context } : {}),
      source: "direct",
      ...(q.event ? { event: { _type: "reference", _ref: q.event } } : {}),
    });
    console.log(`Testimonial ${q._id}: ${q.quote.length} characters.`);
  }

  const home = await client.fetch(
    `*[_type == "page" && slug.current == "index" && !(_id in path("drafts.**"))][0]{ _id, pageBuilder }`,
  );
  if (!home) throw new Error("No homepage (slug 'index') found.");
  const builder: any[] = home.pageBuilder ?? [];
  if (builder.some((b) => b._type === "testimonials")) {
    console.log("The homepage already has a Testimonials section: left as it is.");
  } else {
    const events = builder.find((b) => b._type === "events");
    const section = {
      _key: key(),
      _type: "testimonials",
      title: "In their *own words.*",
      theme: "dark",
      testimonials: HOMEPAGE.map((id) => ({ _key: key(), _type: "reference", _ref: id })),
    };
    tx.patch(home._id, (p) =>
      events ? p.insert("after", `pageBuilder[_key == "${events._key}"]`, [section]) : p.append("pageBuilder", [section]),
    );
    console.log(`Homepage: Testimonials section added ${events ? "after Coming up" : "at the end"}.`);
  }

  await tx.commit();
  console.log("Done.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
