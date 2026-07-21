/**
 * Expeditions content
 * -------------------
 * The hub page intro + full data for each expedition landing page.
 * Add a new expedition by appending to `expeditions` — the hub, home preview
 * slider and dynamic route all read from this single source.
 */

import type { MediaPlaceholder } from "@/lib/images";

/* ------------------------------------------------------------------ *
 * Hub page
 * ------------------------------------------------------------------ */
export const expeditionsHub = {
  eyebrow: "Experiences",
  title: "Experiences Beyond Stay",
  hero: {
    id: "exp-hero", src: "/images/exp-hero.jpg",
    alt: "A guest looking out over the Sangla valley at first light",
    tone: "night",
    label: "Expeditions — hero banner",
  } as MediaPlaceholder,
  // ~300 word introduction
  intro: [
    "The Tribe Inn is more than a place to sleep. It is a basecamp — a warm, well-run home from which to step into one of the most quietly spectacular corners of the Himalaya.",
    "Rakchham sits in the Sangla Valley of Kinnaur, a landscape of glacial rivers, deodar forest, apple orchards and villages that have kept their rhythm for generations. Above it all stretches a night sky so dark and so clear that the Milky Way arrives like weather. It is a place made for experiences that ask you to slow down, look up, and pay attention.",
    "Our expeditions are designed and led by people who live here. Whether you come to trace constellations through a telescope, to greet the sunrise with breath and movement, or to trek high into the meadows and camp beneath the peaks, each experience is small, unhurried and deeply rooted in place. We keep groups intimate, our guides are local, and every journey ends the way the mountains prefer — around a fire, with hot food and good company.",
    "Choose a single experience or weave several into a longer, slower stay. Below are the journeys we run through the season; each has its own page with itineraries, inclusions and everything you'll need to know before you arrive.",
  ],
};

/* ------------------------------------------------------------------ *
 * Shared expedition types
 * ------------------------------------------------------------------ */
export type ItineraryStep = { time: string; title: string; description: string };
export type Package = {
  name: string;
  price: string;
  duration: string;
  highlights: string[];
  featured?: boolean;
};
export type Faq = { q: string; a: string };
export type Highlight = { icon: string; title: string; description: string };

export type Expedition = {
  slug: string;
  name: string;
  tagline: string;
  shortDescription: string;
  accent: "teal" | "forest" | "bark";
  hero: MediaPlaceholder;
  cardMedia: MediaPlaceholder;
  intro: string[];
  highlights: Highlight[];
  itinerary: ItineraryStep[];
  included: string[];
  whoCanJoin: string[];
  thingsToCarry: string[];
  bestSeason: string;
  duration: string;
  difficulty: string;
  gallery: MediaPlaceholder[];
  packages: Package[];
  faqs: Faq[];
};

/* ------------------------------------------------------------------ *
 * Expedition 1 — Stargazing
 * ------------------------------------------------------------------ */
const stargazing: Expedition = {
  slug: "stargazing",
  name: "Stargazing Expedition",
  tagline: "Under the darkest skies in the Himalaya",
  shortDescription:
    "Telescopes, the naked-eye Milky Way and night-sky storytelling around a mountain bonfire.",
  accent: "teal",
  hero: { id: "star-hero", src: "/images/star-hero.jpg", alt: "The Milky Way arching over the peaks above Rakchham", tone: "night", label: "Night sky — hero" },
  cardMedia: { id: "star-card", src: "/images/star-card.jpg", alt: "Stars over the Sangla valley", tone: "night", label: "Stargazing" },
  intro: [
    "Rakchham sits far from the nearest city glow, high in a valley ringed by peaks. The result is a sky most people have never truly seen — a deep, velvet dark in which the Milky Way is not a rumour but a river of light you can trace from horizon to horizon.",
    "Our Stargazing Expedition is a guided journey into that sky. As night falls we gather away from every lamp, let our eyes adjust, and begin: constellations named and storied, planets found, deep-space objects pulled close through the telescope. It is equal parts science, wonder and quiet.",
    "Between viewings there is a bonfire, hot chocolate, and the particular stillness of a mountain night. Bring your curiosity; we'll bring the rest.",
  ],
  highlights: [
    { icon: "sparkles", title: "The Milky Way", description: "Our galaxy, visible to the naked eye on clear nights." },
    { icon: "telescope", title: "Telescope Viewing", description: "Guided deep-space observation through quality optics." },
    { icon: "moon", title: "Moon Observation", description: "Craters, seas and terminator detail up close." },
    { icon: "orbit", title: "Galaxies & Nebulae", description: "Andromeda, star clusters and seasonal deep-sky objects." },
    { icon: "camera", title: "Astrophotography", description: "Capture star trails and the Milky Way with guidance." },
    { icon: "flame", title: "Bonfire & Hot Chocolate", description: "Warmth, stories and the night sky overhead." },
  ],
  itinerary: [
    { time: "6:30 PM", title: "Gather & Brief", description: "Meet your guide, warm layers on, an introduction to tonight's sky." },
    { time: "7:00 PM", title: "Dark Adaptation & Bonfire", description: "Move to the viewing site, light the fire, let your eyes adjust." },
    { time: "7:30 PM", title: "Constellation Storytelling", description: "Naked-eye tour — myths, navigation and the season's constellations." },
    { time: "8:30 PM", title: "Telescope Session", description: "Moon, planets, star clusters, galaxies and nebulae through the scope." },
    { time: "9:30 PM", title: "Astrophotography", description: "Star-trail and Milky Way photography with hands-on help." },
    { time: "10:15 PM", title: "Hot Chocolate & Wind-down", description: "Fireside close under an open sky before heading in." },
  ],
  included: [
    "Expert night-sky guide",
    "Telescope & binocular viewing",
    "Constellation & deep-space storytelling",
    "Astrophotography guidance",
    "Bonfire & hot chocolate",
    "Warm blankets at the viewing site",
  ],
  whoCanJoin: [
    "All ages — families welcome",
    "Complete beginners and seasoned skywatchers",
    "Couples and solo travellers",
    "No prior astronomy experience needed",
  ],
  thingsToCarry: [
    "Warm layers (nights are cold, even in summer)",
    "A beanie, gloves and warm socks",
    "A red-light torch if you have one",
    "Your camera + tripod for astrophotography",
    "A sense of wonder",
  ],
  bestSeason: "April–June & September–November (clearest, driest skies)",
  duration: "~3.5 hours, after dark",
  difficulty: "Easy · suitable for everyone",
  gallery: [
    { id: "star-g1", src: "/images/star-g1.jpg", alt: "Milky Way over the valley", tone: "night", label: "Milky Way" },
    { id: "star-g2", src: "/images/star-g2.jpg", alt: "Telescope silhouette under stars", tone: "night", label: "Telescope" },
    { id: "star-g3", src: "/images/star-g3.jpg", alt: "Star trails above the peaks", tone: "night", label: "Star trails" },
    { id: "star-g4", src: "/images/star-g4.jpg", alt: "Bonfire under a starry sky", tone: "bark", label: "Bonfire" },
  ],
  packages: [
    {
      name: "Night Sky Session",
      price: "On request",
      duration: "One evening",
      highlights: ["Guided stargazing", "Telescope viewing", "Bonfire & hot chocolate"],
    },
    {
      name: "Astrophotography Night",
      price: "On request",
      duration: "One evening (extended)",
      highlights: ["Everything in Night Sky", "Hands-on astrophotography", "Star-trail capture", "Edit & keep your shots"],
      featured: true,
    },
    {
      name: "Two-Night Sky Immersion",
      price: "On request",
      duration: "Two evenings + stay",
      highlights: ["Two guided sessions", "Astrophotography", "Two nights at the inn", "Fireside dinners"],
    },
  ],
  faqs: [
    { q: "What if it's cloudy?", a: "Mountain weather shifts quickly. If clouds roll in, we adapt — storytelling, planetary viewing between breaks, or rescheduling to another night of your stay where possible." },
    { q: "Do I need to know anything about astronomy?", a: "Not at all. Our guide takes you from the very first star to deep-sky objects at your pace. Beginners often enjoy it most." },
    { q: "Is it suitable for children?", a: "Yes — children love it. We simply recommend very warm clothing and an afternoon nap so they can stay up." },
    { q: "How cold does it get?", a: "Even in summer, nights at 3,000m are cold. Dress as if for winter; we provide blankets and a bonfire." },
  ],
};

/* ------------------------------------------------------------------ *
 * Expedition 2 — Yoga Retreat
 * ------------------------------------------------------------------ */
const yoga: Expedition = {
  slug: "yoga-retreat",
  name: "Yoga Retreat",
  tagline: "Breathe with the mountains",
  shortDescription:
    "Sunrise yoga, breathwork, forest walks and a gentle digital detox in the Sangla valley.",
  accent: "forest",
  hero: { id: "yoga-hero", src: "/images/yoga-hero.jpg", alt: "Sunrise yoga on a terrace above the Sangla valley", tone: "forest", label: "Mountain sunrise — hero" },
  cardMedia: { id: "yoga-card", src: "/images/yoga-card.jpg", alt: "Yoga at sunrise in the mountains", tone: "forest", label: "Yoga Retreat" },
  intro: [
    "There is a kind of quiet you can only find above three thousand metres — a silence so complete it becomes its own presence. Our Yoga Retreat is built around that silence: a few slow days to breathe deeply, move gently, eat well, and let the mountains do what they do best.",
    "Each morning begins before the valley wakes. As the first light finds the peaks, we gather on the terrace for meditation and breathwork, then flow through a practice that meets you where you are — grounding, unhurried, guided. The air is thin and clean; every breath feels like it counts.",
    "Between practices there is space — deliberate, unstructured space. Walk the forest trails. Sit by the Baspa river and do nothing at all. Eat food grown in the valley and cooked with care. Leave your phone in the room; there is nothing here it can improve.",
    "By evening, the pace slows further. A restorative session as the light turns gold, a warm meal by the fire, and the deep, dreamless sleep that only mountain air seems to give. Over a few days, something settles. You arrive tired; you leave restored.",
    "This is not a bootcamp. It is a return — to breath, to stillness, to the simple rhythm of a day lived at the pace of the mountains. Whether you have practised for years or are unrolling a mat for the first time, you are welcome, and you are enough.",
    "We keep our retreats small so the experience stays personal. Our teachers adapt each session to the group, and there is always the option to simply rest. Mindfulness here is not a scheduled hour — it is the whole day, held gently by the landscape around you.",
  ],
  highlights: [
    { icon: "sunrise", title: "Morning Meditation", description: "Guided stillness as the valley wakes." },
    { icon: "wind", title: "Breathwork", description: "Pranayama to steady the mind at altitude." },
    { icon: "flower", title: "Yoga Practice", description: "Grounding, all-levels sessions morning and evening." },
    { icon: "trees", title: "Nature Walks", description: "Forest and riverside walks between practices." },
    { icon: "salad", title: "Healthy Food", description: "Nourishing, largely organic valley cuisine." },
    { icon: "smartphone", title: "Digital Detox", description: "Space to disconnect and genuinely rest." },
    { icon: "users", title: "Community", description: "Small groups, shared meals, quiet company." },
    { icon: "mountain-snow", title: "Mountain Silence", description: "The rare, restorative quiet of high places." },
  ],
  itinerary: [
    { time: "6:00 AM", title: "Sunrise Meditation", description: "Seated stillness and intention on the terrace." },
    { time: "6:30 AM", title: "Breathwork & Asana", description: "Pranayama into an all-levels morning flow." },
    { time: "8:30 AM", title: "Mindful Breakfast", description: "Slow, nourishing food with the mountains in view." },
    { time: "11:00 AM", title: "Nature Walk", description: "Guided forest or riverside walk." },
    { time: "1:30 PM", title: "Lunch & Rest", description: "Valley cuisine, then unstructured quiet time." },
    { time: "5:00 PM", title: "Restorative Practice", description: "Gentle, grounding evening session as light turns gold." },
    { time: "7:30 PM", title: "Fireside Dinner", description: "A warm, shared meal and early, deep sleep." },
  ],
  included: [
    "Two daily guided sessions (yoga, meditation, breathwork)",
    "All meals — nourishing valley cuisine",
    "Guided nature & river walks",
    "Yoga mats & props",
    "Digital-detox support",
    "Fireside evenings",
  ],
  whoCanJoin: [
    "All levels, including complete beginners",
    "Solo travellers and couples",
    "Anyone seeking rest and a reset",
    "Reasonable comfort walking at altitude recommended",
  ],
  thingsToCarry: [
    "Comfortable layers for practice",
    "Warm clothing for mornings and evenings",
    "Walking shoes",
    "A refillable water bottle",
    "An open, unhurried mind",
  ],
  bestSeason: "April–June & September–October (mild days, clear mornings)",
  duration: "3–5 day retreats",
  difficulty: "Gentle · all levels",
  gallery: [
    { id: "yoga-g1", src: "/images/yoga-g1.jpg", alt: "Sunrise yoga on the terrace", tone: "forest", label: "Sunrise flow" },
    { id: "yoga-g2", src: "/images/yoga-g2.jpg", alt: "Meditation by the river", tone: "teal", label: "Riverside" },
    { id: "yoga-g3", src: "/images/yoga-g3.jpg", alt: "Forest walk", tone: "forest", label: "Forest walk" },
    { id: "yoga-g4", src: "/images/yoga-g4.jpg", alt: "Healthy mountain meal", tone: "cream", label: "Nourishment" },
  ],
  packages: [
    {
      name: "Weekend Reset",
      price: "On request",
      duration: "3 days / 2 nights",
      highlights: ["Daily yoga & meditation", "All meals", "One guided walk", "Fireside evenings"],
    },
    {
      name: "Slow Week Retreat",
      price: "On request",
      duration: "5 days / 4 nights",
      highlights: ["Full daily schedule", "All meals", "Guided walks & river time", "Digital detox", "One stargazing evening"],
      featured: true,
    },
    {
      name: "Private Retreat",
      price: "On request",
      duration: "Tailored",
      highlights: ["Bespoke schedule", "Private teacher", "Custom meal plan", "Ideal for couples or small groups"],
    },
  ],
  faqs: [
    { q: "I've never done yoga — can I join?", a: "Absolutely. Sessions are all-levels and our teachers adapt to you. There is always the option to rest or observe." },
    { q: "Will I struggle at altitude?", a: "Rakchham is high but the practice is gentle and paced accordingly. We recommend arriving a day early to acclimatise and drinking plenty of water." },
    { q: "Is the retreat vegetarian?", a: "Meals are largely plant-forward and can be fully vegetarian or vegan. Tell us your preferences when you book." },
    { q: "Can I really disconnect?", a: "That's the point. Connectivity in the valley is limited by nature — we encourage you to lean into it." },
  ],
};

/* ------------------------------------------------------------------ *
 * Expedition 3 — Adventure
 * ------------------------------------------------------------------ */
const adventure: Expedition = {
  slug: "adventure",
  name: "Adventure Expedition",
  tagline: "Into the wild heart of Kinnaur",
  shortDescription:
    "Trekking, camping, off-road drives, river days and village walks across the Sangla valley.",
  accent: "bark",
  hero: { id: "adv-hero", src: "/images/adv-hero.jpg", alt: "Trekkers on a high meadow trail above Rakchham", tone: "forest", label: "Adventure — hero" },
  cardMedia: { id: "adv-card", src: "/images/adv-card.jpg", alt: "Trekking in the Sangla valley", tone: "forest", label: "Adventure" },
  intro: [
    "The Sangla valley is a playground for those who like their mountains up close. From The Tribe Inn, trails climb through deodar forest to high meadows and glacial streams; the Baspa river carves its way past ancient villages; and rough tracks lead to viewpoints few travellers ever reach. Our Adventure Expedition is your way into all of it.",
    "We build each journey around you and the season. Trek to alpine pastures and turn back by dusk, or push higher and camp beneath the peaks, falling asleep to the sound of the river and waking to frost on the tent. Days can be spent on foot, in the water, or bouncing along off-road tracks to hidden corners of Kinnaur.",
    "Trekking is at the heart of it. Routes range from gentle forest walks to demanding day-hikes and multi-day traverses, always led by guides who grew up on these trails. For those who want to stay out, we camp in comfort — good tents, warm bedding, hot food cooked over fire, and a sky full of stars for a ceiling.",
    "There is more than walking. Village walks take you into the living culture of Kinnaur — its wooden temples, its orchards, its people and their stories. Photographers will find the light here extraordinary, from misted dawns to golden dusks. Off-road drives open up the wider valley, and on warm days the river offers its own cold, clear kind of adventure.",
    "Every day ends the way it should: back at the inn or around a camp bonfire, boots off, a hot meal in hand, tired in the best way. Between the effort and the evenings, our guides share the outdoor knowledge of a lifetime in these mountains — how to read the weather, move safely on a trail, and truly see a landscape rather than just pass through it.",
    "Adventure here is not about conquering anything. It is about immersion — earning your views, learning the land, and letting the mountains set the terms. Come for a single day out or string together a week of them; we'll match the challenge to your appetite and keep you safe while you find your edge.",
  ],
  highlights: [
    { icon: "footprints", title: "Trekking", description: "Forest walks to high-meadow day-hikes and traverses." },
    { icon: "tent", title: "Camping", description: "Comfortable camps beneath the peaks, under the stars." },
    { icon: "home", title: "Village Walks", description: "Into the living culture and temples of Kinnaur." },
    { icon: "camera", title: "Photography", description: "Extraordinary mountain light, dawn to dusk." },
    { icon: "car-front", title: "Off-road Drives", description: "Rough tracks to hidden corners of the valley." },
    { icon: "waves", title: "River Experiences", description: "Cold, clear days by and in the Baspa." },
    { icon: "flame", title: "Bonfire Evenings", description: "Fireside food and stories after the trail." },
    { icon: "graduation-cap", title: "Outdoor Learning", description: "Trail craft, weather-reading and mountain skills." },
  ],
  itinerary: [
    { time: "7:00 AM", title: "Breakfast & Brief", description: "Fuel up, gear check and the plan for the day." },
    { time: "8:00 AM", title: "Trailhead", description: "Drive or walk to the start; set the pace together." },
    { time: "9:00 AM", title: "The Ascent", description: "Through forest and meadow, with your local guide." },
    { time: "1:00 PM", title: "Summit Picnic", description: "A packed mountain lunch at a high viewpoint." },
    { time: "3:00 PM", title: "River or Village", description: "Descend via the Baspa or a Kinnauri village walk." },
    { time: "7:00 PM", title: "Camp / Inn Bonfire", description: "Hot food, a fire, and the day's stories under the stars." },
  ],
  included: [
    "Experienced local mountain guide",
    "All trekking & safety equipment",
    "Camping gear (for overnight options)",
    "Meals on the trail",
    "Off-road transfers where included",
    "First-aid trained team",
  ],
  whoCanJoin: [
    "Reasonably fit adults and teens (14+)",
    "First-time trekkers (choose easier routes)",
    "Experienced hikers (choose harder routes)",
    "Families — on selected gentle days",
  ],
  thingsToCarry: [
    "Broken-in hiking shoes or boots",
    "Warm and waterproof layers",
    "A daypack, water and sunblock",
    "A hat, sunglasses and gloves",
    "Any personal medication",
  ],
  bestSeason: "May–June & September–October (best trail conditions)",
  duration: "Day trips to multi-day expeditions",
  difficulty: "Easy to challenging · you choose",
  gallery: [
    { id: "adv-g1", src: "/images/adv-g1.jpg", alt: "High meadow trek", tone: "forest", label: "The trek" },
    { id: "adv-g2", src: "/images/adv-g2.jpg", alt: "Camp beneath the peaks", tone: "night", label: "The camp" },
    { id: "adv-g3", src: "/images/adv-g3.jpg", alt: "Baspa river day", tone: "teal", label: "The river" },
    { id: "adv-g4", src: "/images/adv-g4.jpg", alt: "Kinnauri village walk", tone: "bark", label: "The village" },
  ],
  packages: [
    {
      name: "Day Trek",
      price: "On request",
      duration: "One day",
      highlights: ["Guided day-hike", "Trail lunch", "Return by evening", "Inn bonfire"],
    },
    {
      name: "Trek & Camp",
      price: "On request",
      duration: "2 days / 1 night",
      highlights: ["High-meadow trek", "Comfortable overnight camp", "All meals", "Stargazing from camp"],
      featured: true,
    },
    {
      name: "Kinnaur Explorer",
      price: "On request",
      duration: "4–5 days",
      highlights: ["Multi-day trekking", "Off-road drives", "Village & river days", "Mix of camp & inn stays"],
    },
  ],
  faqs: [
    { q: "Do I need to be very fit?", a: "It depends on the route. We offer everything from gentle forest walks to demanding traverses and match the day to your fitness. Tell us honestly and we'll plan accordingly." },
    { q: "Is it safe?", a: "Safety is led by experienced local guides who know these trails intimately. We carry first-aid kits, monitor weather closely, and never push beyond a group's ability." },
    { q: "What about equipment?", a: "We provide trekking and camping equipment. You bring good footwear and personal layers — we'll send a full packing list on booking." },
    { q: "Can beginners camp overnight?", a: "Yes. Our Trek & Camp option is beginner-friendly, with a moderate trek and a comfortable, fully supported camp." },
  ],
};

export const expeditions: Expedition[] = [stargazing, yoga, adventure];

export const getExpedition = (slug: string): Expedition | undefined =>
  expeditions.find((e) => e.slug === slug);
