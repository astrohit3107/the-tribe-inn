/**
 * Café page content — "The Café at The Tribe Inn" (also home to Osiya Café).
 * ~500 words of hospitality copy plus structured menu sections.
 */

import type { MediaPlaceholder } from "@/lib/images";

export const cafeHero = {
  eyebrow: "Osiya Café · The Tribe Inn",
  title: "The Café at\nThe Tribe Inn",
  subtitle:
    "Mountain food, made slow. Orchard-fresh, wood-fired and served where the valley meets the sky.",
  // Large food photography placeholder — Replace with original property image
  media: {
    id: "cafe-hero",
    alt: "A wood-fired mountain breakfast laid out at Osiya Café with the valley beyond",
    tone: "bark",
    label: "Café — hero food photography",
  } as MediaPlaceholder,
};

export const cafeIntro = {
  eyebrow: "Our Kitchen",
  title: "Fresh from the valley, cooked with fire and patience",
  // ~500 words across paragraphs
  paragraphs: [
    "At 3,000 metres, food tastes different. The air is thinner, the appetite is bigger, and everything that arrives at the table has travelled only a short way to get there. The Café at The Tribe Inn — home to our much-loved Osiya Café — is built around that idea: honest mountain food, grown close by and cooked with fire and patience.",
    "Mornings here are unhurried. Breakfast begins with coffee — proper coffee, pulled slow and served hot against the cold — alongside eggs any way, wood-fired parathas, local honey and jams made from Kinnauri apples picked in the orchards around us. You eat by the window as mist lifts off the Baspa river, or out on the terrace with the peaks catching the first light.",
    "By midday the kitchen turns to the food of these mountains. We cook seasonal, largely organic and almost entirely local: buckwheat and barley from the valley, rajma slow-simmered for hours, red rice, fresh valley trout, and vegetables pulled from kitchen gardens that morning. Our cooks are from Kinnaur, and the recipes are theirs — the dishes their grandmothers made, plated with a little more care but none of the soul lost.",
    "As the light fades, the café changes character again. The fireplace is lit, lamps come on low, and dinner becomes a long, shared affair. This is community dining the way the mountains intended — big pots, warm bread, and tables where guests who arrived as strangers leave as friends. There is chai on tap, hot chocolate for the children (and the young at heart), and, when the sky is clear, a reason to carry your dessert outside and eat it under the stars.",
    "We care deeply about where our food comes from. Wherever we can, we source from farmers and foragers in the valley, favour organic and seasonal produce, and cook without shortcuts. It means our menu shifts with what the mountains are giving — and we think that's exactly how it should be. Whether you're staying with us or simply passing through Rakchham, a seat at the café is a seat at the table.",
  ],
  media: {
    id: "cafe-fire",
    alt: "The café fireplace lit for an evening meal",
    tone: "bark",
    label: "Fireplace evenings",
  } as MediaPlaceholder,
};

export type MenuItem = { name: string; description: string; tag?: string };
export type MenuSection = {
  id: string;
  title: string;
  blurb: string;
  media: MediaPlaceholder;
  items: MenuItem[];
};

export const menuSections: MenuSection[] = [
  {
    id: "breakfast",
    title: "Mountain Breakfasts",
    blurb: "Slow starts, warm plates and the valley waking up outside your window.",
    media: { id: "m-breakfast", alt: "Mountain breakfast plate", tone: "cream", label: "Breakfast" },
    items: [
      { name: "Wood-fired Aloo Paratha", description: "Stuffed paratha, white butter, house pickle", tag: "Local" },
      { name: "Kinnauri Honey & Orchard Toast", description: "Sourdough, valley honey, apple compote" },
      { name: "Eggs, Any Way", description: "Free-range eggs, herbed potatoes, grilled tomato" },
      { name: "Buckwheat Pancakes", description: "Local buckwheat, honey, seasonal fruit", tag: "Vegan on request" },
      { name: "Masala Oats & Poha", description: "Warm, spiced, comforting" },
    ],
  },
  {
    id: "lunch",
    title: "Valley Lunch",
    blurb: "The food of Kinnaur — seasonal, largely organic and cooked to order.",
    media: { id: "m-lunch", alt: "Himachali thali", tone: "forest", label: "Lunch" },
    items: [
      { name: "Tribe Himachali Thali", description: "Rajma, seasonal sabzi, red rice, roti, raita, pickle", tag: "Signature" },
      { name: "Siddu with Ghee", description: "Steamed Himachali bread, walnut & poppy filling", tag: "Local" },
      { name: "Baspa Valley Trout", description: "Pan-seared river trout, lemon butter, herbs" },
      { name: "Rajma Chawal", description: "Slow-cooked kidney beans, red rice" },
      { name: "Garden Bowl", description: "Kitchen-garden greens, buckwheat, toasted seeds", tag: "Vegan" },
    ],
  },
  {
    id: "dinner",
    title: "Fireside Dinner",
    blurb: "Long, shared evenings by the fireplace under a canopy of stars.",
    media: { id: "m-dinner", alt: "Fireside dinner spread", tone: "bark", label: "Dinner" },
    items: [
      { name: "Slow-cooked Mutton Curry", description: "Kinnauri spices, simmered for hours" },
      { name: "Chha Meat (Traditional)", description: "Himachali festive-style meat, yoghurt gravy", tag: "Local" },
      { name: "Dal, Bukhari-style", description: "Smoked black dal, finished with butter" },
      { name: "Tandoori Vegetable Platter", description: "Fire-charred seasonal vegetables, mint" },
      { name: "Community Table Feast", description: "Chef's set menu, served family-style", tag: "Pre-order" },
    ],
  },
  {
    id: "beverages",
    title: "Beverages",
    blurb: "Mountain coffee, chai on tap and things to warm your hands.",
    media: { id: "m-bev", alt: "Coffee and chai", tone: "teal", label: "Beverages" },
    items: [
      { name: "Pour-over & Espresso", description: "Freshly ground, pulled slow" },
      { name: "Masala Chai", description: "Cardamom, ginger, on tap all day", tag: "Bottomless" },
      { name: "Sea-Buckthorn Cooler", description: "Himalayan berry, honey, soda", tag: "Local" },
      { name: "Hot Chocolate", description: "Thick, dark, for cold nights" },
      { name: "Fresh Apple Cider (Seasonal)", description: "Pressed from orchard apples" },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    blurb: "Sweet endings — best carried outside under the stars.",
    media: { id: "m-dessert", alt: "Mountain desserts", tone: "cream", label: "Desserts" },
    items: [
      { name: "Warm Apple & Walnut Crumble", description: "Orchard apples, oat crumble, cream", tag: "Signature" },
      { name: "Fireside S'mores", description: "For the bonfire nights" },
      { name: "Gur & Ghee Halwa", description: "Jaggery, semolina, roasted nuts", tag: "Local" },
      { name: "Chocolate Mud Cake", description: "Dense, dark, with hot chocolate sauce" },
    ],
  },
];
