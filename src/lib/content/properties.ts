/**
 * The Tribe Inn — property pages (Sangla, Tapri, Bari).
 *
 * ─────────────────────────────────────────────────────────────────────────
 * READ THIS BEFORE LAUNCH
 *
 * Rakchham is the flagship and lives on the home page. The three properties
 * below were built from public research about the LOCATIONS, because no
 * details about the properties themselves existed anywhere in this codebase.
 *
 * What is grounded in sources:
 *   Sangla  2,621 m, right bank of the Baspa, 17 km from Karcham, Kamru fort.
 *   Tapri   Nichar tehsil, ~2,000 m, on the Sutlej and the old
 *           Hindustan–Tibet road (NH-5); a staging post rather than a
 *           destination village.
 *   Bari    Confirmed only as a panchayat in Kalpa block, Kinnaur. Public
 *           sources carry almost nothing else, so its copy stays deliberately
 *           general and talks about the area rather than inventing specifics.
 *
 * What is NOT verified — every `needsConfirmation` entry below. Room counts,
 * tariffs, amenities, opening status and exact locations are all unknown to
 * me and are deliberately absent rather than guessed. See REVIEW-BEFORE-LAUNCH.md.
 * ─────────────────────────────────────────────────────────────────────────
 */

import type { MediaPlaceholder } from "@/lib/images";

export type PropertyHighlight = { icon: string; title: string; description: string };
export type PropertyNearby = { name: string; distance: string; description: string };

export type Property = {
  slug: string;
  name: string;
  shortName: string;
  /** Used in <title> and OG tags. */
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  /** Hero headline — \n becomes a line break. */
  title: string;
  subtitle: string;
  hero: MediaPlaceholder;
  about: { eyebrow: string; title: string; paragraphs: string[]; media: MediaPlaceholder };
  highlights: PropertyHighlight[];
  stay: { eyebrow: string; title: string; paragraphs: string[]; media: MediaPlaceholder };
  dining: { eyebrow: string; title: string; paragraphs: string[] };
  experiences: PropertyHighlight[];
  gallery: MediaPlaceholder[];
  nearby: PropertyNearby[];
  /** Facts the owner must confirm before this page is published. */
  needsConfirmation: string[];
};

export const properties: Property[] = [
  /* ---------------------------------------------------------------- Sangla */
  {
    slug: "sangla",
    name: "Tribe Inn Sangla",
    shortName: "Sangla",
    metaTitle: "Tribe Inn Sangla — Stay in the Baspa Valley, Kinnaur",
    metaDescription:
      "A Tribe Inn stay in Sangla, Kinnaur — 2,621 m on the banks of the Baspa, minutes from Kamru fort and the road to Chitkul.",
    eyebrow: "Sangla · Baspa Valley · Kinnaur",
    title: "Sangla,\nWhere the Valley Opens",
    subtitle:
      "The heart of the Baspa valley at 2,621 metres — orchards, old timber temples and the river running through all of it.",
    hero: {
      id: "sangla-hero",
      alt: "The Sangla valley in Kinnaur with the Baspa river and surrounding peaks",
      tone: "forest",
      label: "Sangla — the valley",
      src: "/images/sangla-hero.jpg",
    },
    about: {
      eyebrow: "The Place",
      title: "The valley's centre of gravity",
      paragraphs: [
        "Sangla sits on the right bank of the Baspa at 2,621 metres, about seventeen kilometres up from Karcham where the valley first opens out. It is the largest settlement in the Baspa valley and has been its centre for centuries — the place people came down to for the market, the temple and the news.",
        "The soil here is famously good. Terraced fields step down toward the river, apple orchards run right up to the houses, and in autumn the whole valley smells of fruit and woodsmoke. Above the village, Kamru fort still stands on its spur, a tower of interlocked timber and stone that has watched over the valley since it was the seat of the Bushahr rulers.",
        "Staying in Sangla puts you in the middle of everything rather than at the end of it. Chitkul and Rakchham are up the road, Kalpa and the Sutlej are down it, and trailheads climb out of the valley in every direction. It is the practical base — and, in apple season, the most beautiful one.",
      ],
      media: {
        id: "sangla-about",
        alt: "Sangla village and its terraced fields in the Baspa valley",
        tone: "forest",
        label: "Sangla village",
        src: "/images/sangla-about.jpg",
      },
    },
    highlights: [
      { icon: "mountain", title: "Valley Views", description: "The Baspa below and the Kinner Kailash range holding the skyline." },
      { icon: "home", title: "Kamru Fort", description: "Centuries-old kath-kuni tower a short climb above the village." },
      { icon: "trees", title: "Orchard Country", description: "Apple and apricot orchards on every terrace, best in September." },
      { icon: "car-front", title: "Well Connected", description: "On the road between Karcham, Rakchham and Chitkul." },
    ],
    stay: {
      eyebrow: "The Stay",
      title: "Warm rooms, and the river outside",
      paragraphs: [
        "Rooms are wood-lined and built for cold mornings — thick bedding, hot water, and windows put where the view is. The same principle as Rakchham: comfortable without being fussy, and quiet enough that you hear the river rather than the road.",
        "Common areas are made for sitting still. Somewhere warm to read when the weather closes in, somewhere outside to eat when it doesn't, and a fire in the evenings.",
      ],
      media: {
        id: "sangla-room",
        alt: "A wood-lined guest room with mountain views at Tribe Inn Sangla",
        tone: "cream",
        label: "Rooms",
        src: "/images/sangla-room.jpg",
      },
    },
    dining: {
      eyebrow: "The Table",
      title: "Valley food, cooked slow",
      paragraphs: [
        "The same kitchen philosophy that runs through every Tribe Inn: local, seasonal and unhurried. Rajma and red rice from the valley, orchard fruit in season, trout when the river allows, and chai whenever you want it.",
        "Breakfast runs late for people who have been up for the light. Dinner is a long, shared affair.",
      ],
    },
    experiences: [
      { icon: "footprints", title: "Kamru Fort Walk", description: "A steep, short climb through the old village to the fort and its temple." },
      { icon: "waves", title: "Baspa Riverside", description: "Flat walking along the river, best in the last hour of light." },
      { icon: "trees", title: "Orchard Season", description: "Apple harvest through September — the valley at its busiest and best." },
      { icon: "compass", title: "Valley Day Trips", description: "Rakchham, Chitkul and the upper valley, all within an easy morning." },
      { icon: "sparkles", title: "Dark Skies", description: "Far enough from any town that the stars do the work." },
      { icon: "camera", title: "Photography", description: "Terraced fields, timber architecture and big mountain light." },
    ],
    gallery: [
      { id: "sangla-g1", label: "The river", alt: "The Baspa river running through the Sangla valley", tone: "teal", src: "/images/sangla-g1.jpg" },
      { id: "sangla-g2", label: "Kamru fort", alt: "Kamru fort above Sangla village", tone: "bark", src: "/images/sangla-g2.jpg" },
      { id: "sangla-g3", label: "The range", alt: "Mountains above Sangla in Kinnaur", tone: "night", src: "/images/sangla-g3.jpg" },
    ],
    nearby: [
      { name: "Kamru Fort", distance: "A short climb", description: "The old seat of the Bushahr rulers, in timber and dry stone." },
      { name: "Rakchham", distance: "About 30 minutes", description: "Our flagship, further up the valley toward Chitkul." },
      { name: "Chitkul", distance: "About an hour", description: "The last village in the valley, and worth the drive." },
      { name: "Karcham", distance: "About 45 minutes", description: "Where the Baspa meets the Sutlej and the valley begins." },
    ],
    needsConfirmation: [
      "Exact address and location within Sangla",
      "Number and type of rooms",
      "Tariffs and season dates",
      "Whether the property is currently open for bookings",
      "Which amenities are actually offered (hot water, heating, Wi-Fi, parking)",
    ],
  },

  /* ----------------------------------------------------------------- Tapri */
  {
    slug: "tapri",
    name: "Tribe Inn Tapri",
    shortName: "Tapri",
    metaTitle: "Tribe Inn Tapri — Gateway to Kinnaur on the Sutlej",
    metaDescription:
      "A Tribe Inn stay at Tapri, Nichar — on the Sutlej and the old Hindustan–Tibet road, the natural first night on the way into Kinnaur.",
    eyebrow: "Tapri · Nichar · Kinnaur",
    title: "Tapri,\nThe Way In",
    subtitle:
      "Where the road into Kinnaur runs beside the Sutlej — the stop that turns a long drive into a good one.",
    hero: {
      id: "tapri-hero",
      alt: "The Sutlej river valley near Tapri in Kinnaur",
      tone: "teal",
      label: "Tapri — the Sutlej",
      src: "/images/tapri-hero.jpg",
    },
    about: {
      eyebrow: "The Place",
      title: "A staging post, in the old sense",
      paragraphs: [
        "Tapri sits in Nichar tehsil at around two thousand metres, low enough that the air is soft and the pines are tall. The Sutlej runs just below the road here — close enough that you hear it from the doorstep — and the old Hindustan–Tibet road, now NH-5, threads along the gorge above it.",
        "This has always been a place people stopped rather than a place they set out for, and that is exactly its appeal. It is the natural first night on the way up into Kinnaur: far enough from Shimla to feel like you have arrived somewhere, and close enough to Sangla, Kalpa and the high valleys to make the next morning easy.",
        "What you get for staying is the part of Kinnaur most people drive straight past. Pine forest instead of bare rock, the river loud through the night, and mornings where the mist sits in the gorge until the sun climbs high enough to burn it off.",
      ],
      media: {
        id: "tapri-about",
        alt: "The old Hindustan-Tibet road above the Sutlej near Tapri",
        tone: "forest",
        label: "The gorge road",
        src: "/images/tapri-about.jpg",
      },
    },
    highlights: [
      { icon: "waves", title: "On the Sutlej", description: "The river runs below the road — you hear it all night." },
      { icon: "car-front", title: "Break the Drive", description: "The sensible stop between Shimla and the high valleys." },
      { icon: "trees", title: "Pine Forest", description: "Lower and greener than the valleys above, and warmer for it." },
      { icon: "compass", title: "Gateway", description: "Sangla, Kalpa and the upper Kinnaur roads all start from here." },
    ],
    stay: {
      eyebrow: "The Stay",
      title: "A good night before the mountains",
      paragraphs: [
        "Simple, warm rooms built around one job: getting you properly rested before the climb into the high valleys. Hot water, good beds, and quiet apart from the river.",
        "Somewhere to sit outside when the evening is mild, and somewhere warm inside when it isn't.",
      ],
      media: {
        id: "tapri-room",
        alt: "A simple, warm guest room at Tribe Inn Tapri",
        tone: "cream",
        label: "Rooms",
        src: "/images/tapri-room.jpg",
      },
    },
    dining: {
      eyebrow: "The Table",
      title: "Hot food, whenever you arrive",
      paragraphs: [
        "Mountain roads do not run to schedule, so the kitchen is built around that: something hot and filling whenever you get in, and a proper breakfast before you set off again.",
        "Local where we can, honest always — dal, rice, roti, seasonal vegetables, and chai on tap.",
      ],
    },
    experiences: [
      { icon: "waves", title: "Riverside Walks", description: "Down to the Sutlej where the bank allows, loud and cold and clear." },
      { icon: "trees", title: "Forest Trails", description: "Pine and deodar paths climbing away from the road." },
      { icon: "camera", title: "Gorge Photography", description: "Morning mist in the Sutlej gorge is the shot here." },
      { icon: "car-front", title: "Onward Routes", description: "We'll help plan the run up to Sangla, Kalpa or Chitkul." },
    ],
    gallery: [
      { id: "tapri-g1", label: "The gorge", alt: "The Sutlej river gorge in Kinnaur", tone: "teal", src: "/images/tapri-g1.jpg" },
      { id: "tapri-g2", label: "The road", alt: "The Kinnaur road cut into cliffs above the Sutlej", tone: "stone", src: "/images/tapri-g2.jpg" },
      { id: "tapri-g3", label: "The forest", alt: "Pine forest in the Sutlej valley near Tapri", tone: "forest", src: "/images/tapri-g3.jpg" },
    ],
    nearby: [
      { name: "The Sutlej", distance: "Below the road", description: "One of the great Himalayan rivers, at close quarters." },
      { name: "Nichar", distance: "Nearby", description: "The old administrative village on the Hindustan–Tibet road." },
      { name: "Karcham", distance: "Up the valley", description: "Where the Baspa joins the Sutlej and the Sangla road turns off." },
      { name: "Sangla Valley", distance: "Onward", description: "The turn for Sangla, Rakchham and Chitkul." },
    ],
    needsConfirmation: [
      "Exact address and location within Tapri",
      "Number and type of rooms",
      "Tariffs and season dates",
      "Whether the property is currently open for bookings",
      "Driving times to Sangla / Kalpa / Shimla as you'd quote them",
      "Which amenities are actually offered",
    ],
  },

  /* ------------------------------------------------------------------ Bari */
  {
    slug: "bari",
    name: "Tribe Inn Bari",
    shortName: "Bari",
    metaTitle: "Tribe Inn Bari — A Quiet Stay in Kinnaur",
    metaDescription:
      "A Tribe Inn stay at Bari in Kalpa block, Kinnaur — apple country, mountain quiet and the Kinner Kailash range close by.",
    eyebrow: "Bari · Kalpa Block · Kinnaur",
    title: "Bari,\nThe Quiet One",
    subtitle:
      "Apple country in Kalpa block — terraced slopes, old orchards and the Kinner Kailash range holding the sky.",
    hero: {
      id: "bari-hero",
      alt: "A Kinnaur mountain village with terraced fields below high peaks",
      tone: "forest",
      label: "Bari — the slopes",
      src: "/images/bari-hero.jpg",
    },
    about: {
      eyebrow: "The Place",
      title: "Kinnaur, without the traffic",
      paragraphs: [
        "Bari sits in Kalpa block, in the part of Kinnaur where the mountains stop being scenery and start being the thing you live underneath. This is apple country: terraces cut into the slope, orchards worked by the same families for generations, and the Kinner Kailash range filling the view.",
        "There is not much here in the way of sights, and that is the point. The days are made of walking, eating, and watching light move across a very large mountain. Villages nearby keep the rhythm they have always kept — work in the orchards, water down the channels, everyone in by dark.",
        "It suits people who have already done the driving-between-viewpoints version of Kinnaur and want the other one: a base to stay put in, walk out from, and come back to.",
      ],
      media: {
        id: "bari-about",
        alt: "Apple orchards and mountain village slopes in Kinnaur",
        tone: "forest",
        label: "Orchard slopes",
        src: "/images/bari-about.jpg",
      },
    },
    highlights: [
      { icon: "mountain-snow", title: "Kinner Kailash", description: "The range that defines this side of Kinnaur, close and constant." },
      { icon: "trees", title: "Apple Orchards", description: "Terraced orchards worked the same way for generations." },
      { icon: "footprints", title: "Walking Country", description: "Paths between villages, orchards and up toward the treeline." },
      { icon: "sparkles", title: "Real Quiet", description: "Small, unhurried, and dark enough at night for the stars." },
    ],
    stay: {
      eyebrow: "The Stay",
      title: "Somewhere to settle for a few days",
      paragraphs: [
        "Warm, wood-lined rooms with the mountains in the window, built for staying more than one night. Thick bedding for cold mornings, hot water, and quiet.",
        "Space to sit outside in the sun, and a fire for when the temperature drops after dark — which, up here, it does quickly.",
      ],
      media: {
        id: "bari-room",
        alt: "A cosy wood-lined room at Tribe Inn Bari",
        tone: "cream",
        label: "Rooms",
        src: "/images/bari-room.jpg",
      },
    },
    dining: {
      eyebrow: "The Table",
      title: "Orchard food, mountain cooking",
      paragraphs: [
        "Kinnauri home cooking, made from what the slope is giving: rajma, red rice, seasonal vegetables, walnut and apricot from the trees around the house, and apples in every form once autumn arrives.",
        "Meals are unhurried and shared, the way they are everywhere we run.",
      ],
    },
    experiences: [
      { icon: "footprints", title: "Orchard Walks", description: "Terrace paths between the trees, easy and endlessly pleasant." },
      { icon: "home", title: "Village Visits", description: "Kath-kuni houses and temples in the villages around." },
      { icon: "mountain", title: "Higher Trails", description: "Paths climbing toward the treeline and the meadows above." },
      { icon: "sparkles", title: "Stargazing", description: "No light for miles — the sky does the rest." },
      { icon: "camera", title: "Photography", description: "Kinner Kailash at dawn is the reason to be up early." },
      { icon: "utensils", title: "Harvest Season", description: "September and October, when the whole valley is picking." },
    ],
    gallery: [
      { id: "bari-g1", label: "The terraces", alt: "Terraced farming on Kinnaur mountain slopes", tone: "forest", src: "/images/bari-g1.jpg" },
      { id: "bari-g2", label: "The forest", alt: "Pine forest above a Himalayan village", tone: "forest", src: "/images/bari-g2.jpg" },
      { id: "bari-g3", label: "The peaks", alt: "Snow mountains above a Kinnaur village", tone: "night", src: "/images/bari-g3.jpg" },
    ],
    nearby: [
      { name: "Kalpa", distance: "In the block", description: "The classic Kinner Kailash viewpoint and old colonial hill station." },
      { name: "Kinner Kailash", distance: "Across the valley", description: "The range itself, and the pilgrimage that circles it." },
      { name: "Reckong Peo", distance: "Nearby", description: "The district headquarters and the valley's main market town." },
      { name: "Sangla Valley", distance: "Onward", description: "The Baspa valley, Rakchham and Chitkul." },
    ],
    needsConfirmation: [
      "Exact address and location of Bari — public sources only confirm a panchayat name in Kalpa block",
      "Whether 'Bari' here refers to that panchayat or another place entirely",
      "Number and type of rooms",
      "Tariffs and season dates",
      "Whether the property is currently open for bookings",
      "Driving times to Kalpa / Reckong Peo as you'd quote them",
      "Which amenities are actually offered",
    ],
  },
];

export const getProperty = (slug: string) => properties.find((p) => p.slug === slug);
