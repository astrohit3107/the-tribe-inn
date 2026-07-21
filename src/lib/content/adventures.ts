/**
 * Rakchham — adventure experiences, partner section and nearby attractions.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * BEFORE LAUNCH — two things need confirming by the owner:
 *
 *  1. HIMALAYAN TASKARS. The partner section below publicly names Himalayan
 *     Taskars (@himalayantaskars7) as the operator behind these activities.
 *     Naming a third-party business as your partner is a claim about someone
 *     else, so confirm they have agreed to appear on the site and that the
 *     description of what they run is accurate to your arrangement.
 *
 *  2. ACTIVITY SPECIFICS. Difficulty, duration and season below describe what
 *     these activities generally involve in the Baspa valley. Adjust them to
 *     what you actually run, and add pricing when confirmed — guests booking
 *     an activity will read these as commitments.
 * ─────────────────────────────────────────────────────────────────────────
 */

import type { MediaPlaceholder } from "@/lib/images";

export type Adventure = {
  id: string;
  /** Lucide icon key — see components/ui/Icon.tsx */
  icon: string;
  name: string;
  description: string;
  /** Rough guide, shown as a small meta line on the card. */
  meta?: string;
  media: MediaPlaceholder;
};

export const adventures = {
  eyebrow: "Adventures",
  title: "The valley, on foot and by hand",
  intro:
    "Rakchham sits at the quiet end of the Baspa valley, which makes it a rare basecamp: granite to climb, forest to walk, meadows to camp in, and skies dark enough to see the galaxy we live in. Everything below starts at our doorstep.",
  items: [
    {
      id: "rock-climbing",
      icon: "mountain",
      name: "Rock Climbing",
      description:
        "The valley's granite is clean, sun-warmed and largely untouched. Routes for first-timers through to climbers who know what they're doing, all within a short walk of the inn.",
      meta: "Guided · All levels · Apr–Oct",
      media: { id: "adv-rock-climbing", alt: "A climber on a granite face in the Baspa valley", tone: "stone", label: "Rock Climbing", src: "/images/adv-rock-climbing.jpg" },
    },
    {
      id: "bouldering",
      icon: "mountain-snow",
      name: "Bouldering",
      description:
        "Scattered glacial boulders along the riverbank make for an afternoon of problems close to the ground — no ropes, no experience needed, just chalk and a crash pad.",
      meta: "Guided · Beginner friendly",
      media: { id: "adv-bouldering", alt: "Bouldering on glacial rock beside the Baspa river", tone: "stone", label: "Bouldering", src: "/images/adv-bouldering.jpg" },
    },
    {
      id: "hiking",
      icon: "footprints",
      name: "Hiking",
      description:
        "Day hikes climbing out of the valley into high meadows and old shepherd routes, with the Kinner Kailash range opening up behind you as you gain height.",
      meta: "Half or full day",
      media: { id: "adv-hiking", alt: "Hikers on a high trail above Rakchham", tone: "forest", label: "Hiking", src: "/images/adv-hiking.jpg" },
    },
    {
      id: "nature-trails",
      icon: "trees",
      name: "Nature Trails",
      description:
        "Gentle marked walks through deodar and pine, thick with birdsong and alpine flowers after the snow goes. Easy underfoot and good for all ages.",
      meta: "1–2 hours · Easy",
      media: { id: "adv-nature-trails", alt: "A forest nature trail through deodar near Rakchham", tone: "forest", label: "Nature Trails", src: "/images/adv-nature-trails.jpg" },
    },
    {
      id: "village-walks",
      icon: "home",
      name: "Village Walks",
      description:
        "A slow wander through Rakchham itself — timber-and-stone houses, the village temple, apple drying in the sun, and whoever happens to be out on their step.",
      meta: "1–2 hours · With a local guide",
      media: { id: "adv-village-walks", alt: "Traditional timber and stone houses in Rakchham village", tone: "bark", label: "Village Walks", src: "/images/adv-village-walks.jpg" },
    },
    {
      id: "riverside-walks",
      icon: "waves",
      name: "Riverside Walks",
      description:
        "Follow the Baspa upstream through open meadow. Flat, unhurried, and the best hour of the day when the light drops behind the ridge.",
      meta: "Any time · Easy",
      media: { id: "adv-riverside-walks", alt: "The Baspa river running through meadow near Rakchham", tone: "teal", label: "Riverside Walks", src: "/images/adv-riverside-walks.jpg" },
    },
    {
      id: "camping",
      icon: "tent",
      name: "Camping",
      description:
        "Nights out in the meadows above the village, with a fire, a hot meal carried up, and nothing overhead but sky. Tents and bedding provided.",
      meta: "Overnight · May–Sep",
      media: { id: "adv-camping", alt: "Tents pitched in an alpine meadow above the valley", tone: "night", label: "Camping", src: "/images/adv-camping.jpg" },
    },
    {
      id: "bird-watching",
      icon: "wind",
      name: "Bird Watching",
      description:
        "The Baspa valley draws Himalayan monal, snow pigeon, lammergeier and a long list of smaller residents. Early mornings are best; we'll point you at the right stretch of river.",
      meta: "Early morning · Bring binoculars",
      media: { id: "adv-bird-watching", alt: "A Himalayan bird in the forest above the Baspa valley", tone: "forest", label: "Bird Watching", src: "/images/adv-bird-watching.jpg" },
    },
    {
      id: "stargazing",
      icon: "sparkles",
      name: "Stargazing",
      description:
        "No towns, no streetlights, no haze — on a clear night the Milky Way is plainly visible to the naked eye. Guided sessions with a telescope, a fire and hot chocolate.",
      meta: "Clear nights · Year-round",
      media: { id: "adv-stargazing", alt: "The night sky over the mountains above Rakchham", tone: "night", label: "Stargazing", src: "/images/adv-stargazing.jpg" },
    },
    {
      id: "photography",
      icon: "camera",
      name: "Photography Tours",
      description:
        "Walked routes timed to the light — blue hour over the river, the orchards in late afternoon, star trails after dark. Useful whether you shoot on a phone or a full kit.",
      meta: "Dawn or dusk",
      media: { id: "adv-photography", alt: "A photographer shooting the mountains above the Baspa valley", tone: "stone", label: "Photography Tours", src: "/images/adv-photography.jpg" },
    },
  ] satisfies Adventure[],
};

/* -------------------------------------------------------------------------
 * Adventure partner
 * ---------------------------------------------------------------------- */

export const adventurePartner = {
  eyebrow: "In Partnership",
  title: "Adventure Experiences Powered by Himalayan Taskars",
  handle: "himalayantaskars7",
  profileUrl: "https://www.instagram.com/himalayantaskars7/",
  intro:
    "Our climbing, trekking and camping experiences are run with Himalayan Taskars — a Kinnaur-based outfit who know this valley the way you only can by growing up in it.",
  points: [
    {
      icon: "graduation-cap",
      title: "Certified Guides",
      description: "Trained mountain guides leading every climb, trek and overnight.",
    },
    {
      icon: "map",
      title: "Local Knowledge",
      description: "Routes, weather and river conditions read by people from this valley.",
    },
    {
      icon: "heart-handshake",
      title: "Safety First",
      description: "Checked equipment, sensible group sizes and honest calls when conditions turn.",
    },
    {
      icon: "compass",
      title: "Authentic Exploration",
      description: "Small groups on real routes — not a packaged tour with a photo stop.",
    },
  ],
};

/* -------------------------------------------------------------------------
 * Nearby attractions
 * ---------------------------------------------------------------------- */

export type Attraction = {
  id: string;
  name: string;
  distance: string;
  description: string;
  media: MediaPlaceholder;
};

export const nearbyAttractions = {
  eyebrow: "Close By",
  title: "What's within reach",
  intro:
    "Rakchham sits midway between Sangla and Chitkul, which puts the best of the Baspa valley inside an easy morning.",
  items: [
    {
      id: "baspa",
      name: "The Baspa River",
      distance: "At the doorstep",
      description:
        "Glacier-fed and startlingly clear, the Baspa runs the length of the valley. Follow it in either direction and you have the walk of the trip.",
      media: { id: "near-baspa", alt: "The Baspa river running through the Sangla valley", tone: "teal", label: "Baspa River", src: "/images/near-baspa.jpg" },
    },
    {
      id: "rakchham",
      name: "Rakchham Village",
      distance: "A short walk",
      description:
        "One of the last traditional villages in the valley — timber-and-slate houses, a working temple, and apple orchards running right up to the doors.",
      media: { id: "near-rakchham", alt: "Traditional houses in Rakchham village, Kinnaur", tone: "bark", label: "Rakchham Village", src: "/images/near-rakchham.jpg" },
    },
    {
      id: "meadows",
      name: "Sangla Meadows",
      distance: "About 30 minutes",
      description:
        "Wide open grazing meadow along the river, ringed by peaks. Best in the hour before sunset when the whole valley turns gold.",
      media: { id: "near-meadows", alt: "Open meadow in the Sangla valley below the peaks", tone: "forest", label: "Sangla Meadows", src: "/images/near-meadows.jpg" },
    },
    {
      id: "chitkul",
      name: "Chitkul",
      distance: "About 45 minutes",
      description:
        "The last inhabited village before the old Tibet trade route closes off — famous for it, and still worth the drive for the setting alone.",
      media: { id: "near-chitkul", alt: "Chitkul village, the last village in the Baspa valley", tone: "night", label: "Chitkul", src: "/images/near-chitkul.jpg" },
    },
    {
      id: "orchards",
      name: "Apple Orchards",
      distance: "All around you",
      description:
        "Kinnaur grows some of India's best apples. Come in September and the orchards around the inn are mid-harvest, crates stacked along every path.",
      media: { id: "near-orchards", alt: "Apple orchards in Kinnaur at harvest time", tone: "forest", label: "Apple Orchards", src: "/images/near-orchards.jpg" },
    },
    {
      id: "kinnauri-homes",
      name: "Traditional Kinnauri Homes",
      distance: "Throughout the valley",
      description:
        "Kath-kuni building — interlocked timber and dry stone, built to flex in an earthquake. Centuries old and still standing, still lived in.",
      media: { id: "near-kinnauri-homes", alt: "Traditional kath-kuni timber and stone architecture in Kinnaur", tone: "bark", label: "Kinnauri Homes", src: "/images/near-kinnauri-homes.jpg" },
    },
    {
      id: "trails",
      name: "Mountain Trails",
      distance: "From the door",
      description:
        "Old shepherd paths climb out of the valley in every direction, from an easy hour to a full day above the treeline.",
      media: { id: "near-trails", alt: "A mountain trail climbing out of the Baspa valley", tone: "forest", label: "Mountain Trails", src: "/images/near-trails.jpg" },
    },
  ] satisfies Attraction[],
};
