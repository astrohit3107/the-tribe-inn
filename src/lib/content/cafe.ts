/**
 * Tribe Osiya Café — page content.
 *
 * The café has its own identity ("Eat Local. Feel Tribal.") while staying
 * visually part of The Tribe Inn. All copy and media descriptors live here so
 * the page components stay presentational and the menu can be edited without
 * touching layout code.
 *
 * ADDING A DISH: append to the relevant `menuSections[].items` array. The
 * layout reflows automatically — no redesign needed, no fixed item counts.
 */

import type { MediaPlaceholder } from "@/lib/images";

export const cafeHero = {
  eyebrow: "Tribe Osiya Café · Rakchham",
  /** The café's signature line — deliberately dominates the hero. */
  title: "Eat Local.\nFeel Tribal.",
  subtitle:
    "Mountain food, made slow. Orchard-fresh, wood-fired and served where the valley meets the sky.",
  media: {
    id: "cafe-hero",
    alt: "A wood-fired mountain breakfast laid out at Tribe Osiya Café with the Baspa valley beyond",
    tone: "bark",
    label: "Café — hero food photography",
    src: "/images/cafe-hero.jpg",
  } as MediaPlaceholder,
};

export const cafeIntro = {
  eyebrow: "Our Kitchen",
  title: "Fresh from the valley, cooked with fire and patience",
  paragraphs: [
    "At 3,000 metres, food tastes different. The air is thinner, the appetite is bigger, and everything that arrives at the table has travelled only a short way to get there. Tribe Osiya Café is built around that idea: honest mountain food, grown close by and cooked with fire and patience.",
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
    src: "/images/cafe-fire.jpg",
  } as MediaPlaceholder,
};

/* -------------------------------------------------------------------------
 * Coffee
 * ---------------------------------------------------------------------- */

export type CoffeeItem = {
  id: string;
  name: string;
  description: string;
  /** Short note on how it's made — the detail that signals real craft. */
  note?: string;
  media: MediaPlaceholder;
};

export const coffee = {
  eyebrow: "The Coffee",
  title: "Pulled slow, against the cold",
  intro:
    "Good coffee at altitude takes patience — water boils cooler up here, so every cup is dialled in by hand. Beans are ground to order and brewed one at a time.",
  items: [
    {
      id: "espresso",
      name: "Espresso",
      description: "A short, dense shot with a thick crema — the honest measure of any café.",
      note: "Double shot as standard",
      media: { id: "coffee-espresso", alt: "An espresso shot in a small ceramic cup", tone: "bark", label: "Espresso", src: "/images/coffee-espresso.jpg" },
    },
    {
      id: "cappuccino",
      name: "Cappuccino",
      description: "Equal parts espresso, steamed milk and foam. The morning-on-the-terrace cup.",
      media: { id: "coffee-cappuccino", alt: "A cappuccino with latte art", tone: "cream", label: "Cappuccino", src: "/images/coffee-cappuccino.jpg" },
    },
    {
      id: "latte",
      name: "Latte",
      description: "Longer, milkier and gentler — for slow reading by the fire.",
      media: { id: "coffee-latte", alt: "A caffè latte in a glass", tone: "cream", label: "Latte", src: "/images/coffee-latte.jpg" },
    },
    {
      id: "americano",
      name: "Americano",
      description: "Espresso lengthened with hot water. Clean, strong, and it stays hot longer at altitude.",
      media: { id: "coffee-americano", alt: "A black americano coffee", tone: "bark", label: "Americano", src: "/images/coffee-americano.jpg" },
    },
    {
      id: "pour-over",
      name: "Pour Over",
      description: "Hand-poured in a slow spiral. Lighter in the cup, and the clearest way to taste the bean.",
      note: "Takes about five minutes — worth the wait",
      media: { id: "coffee-pourover", alt: "Pour over coffee being brewed by hand", tone: "stone", label: "Pour Over", src: "/images/coffee-pourover.jpg" },
    },
    {
      id: "house-special",
      name: "Himalayan House Special",
      description:
        "Our own cup: espresso with jaggery, a knot of cinnamon and cardamom, finished with hot milk. Sweet, spiced and built for a cold morning.",
      note: "The one we'd order",
      media: { id: "coffee-house", alt: "Roasted coffee beans and spices", tone: "bark", label: "House Special", src: "/images/coffee-house.jpg" },
    },
  ] satisfies CoffeeItem[],
};

/* -------------------------------------------------------------------------
 * Menu
 * ---------------------------------------------------------------------- */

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
    title: "Breakfast",
    blurb: "Slow starts, warm plates and the valley waking up outside your window.",
    media: { id: "m-breakfast", alt: "Mountain breakfast plate with paratha and butter", tone: "cream", label: "Breakfast", src: "/images/m-breakfast.jpg" },
    items: [
      { name: "Wood-fired Aloo Paratha", description: "Stuffed paratha, white butter, house pickle", tag: "Local" },
      { name: "Kinnauri Honey & Orchard Toast", description: "Sourdough, valley honey, apple compote" },
      { name: "Eggs, Any Way", description: "Free-range eggs, herbed potatoes, grilled tomato" },
      { name: "Buckwheat Pancakes", description: "Local buckwheat, honey, seasonal fruit", tag: "Vegan on request" },
      { name: "Masala Oats & Poha", description: "Warm, spiced, comforting" },
    ],
  },
  {
    id: "local-specials",
    title: "Local Specials",
    blurb: "The dishes we're known for — valley produce, cooked to order.",
    media: { id: "m-lunch", alt: "A Himachali thali served on a brass plate", tone: "forest", label: "Local Specials", src: "/images/m-lunch.jpg" },
    items: [
      { name: "Tribe Himachali Thali", description: "Rajma, seasonal sabzi, red rice, roti, raita, pickle", tag: "Signature" },
      { name: "Baspa Valley Trout", description: "Pan-seared river trout, lemon butter, herbs" },
      { name: "Rajma Chawal", description: "Slow-cooked kidney beans, red rice" },
      { name: "Garden Bowl", description: "Kitchen-garden greens, buckwheat, toasted seeds", tag: "Vegan" },
      { name: "Tandoori Vegetable Platter", description: "Fire-charred seasonal vegetables, mint" },
    ],
  },
  {
    id: "kinnauri",
    title: "Traditional Kinnauri Dishes",
    blurb: "Recipes our cooks grew up with, made the way their families make them.",
    media: { id: "m-dinner", alt: "A traditional Kinnauri dinner spread", tone: "bark", label: "Traditional Kinnauri", src: "/images/m-dinner.jpg" },
    items: [
      { name: "Siddu with Ghee", description: "Steamed Himachali bread, walnut & poppy filling", tag: "Local" },
      { name: "Chha Meat", description: "Himachali festive-style meat in a yoghurt gravy", tag: "Local" },
      { name: "Slow-cooked Mutton Curry", description: "Kinnauri spices, simmered for hours" },
      { name: "Dal, Bukhari-style", description: "Smoked black dal, finished with butter" },
      { name: "Community Table Feast", description: "Chef's set menu, served family-style", tag: "Pre-order" },
    ],
  },
  {
    id: "snacks",
    title: "Snacks",
    blurb: "Small plates for long afternoons, and something to carry up the trail.",
    media: { id: "m-snacks", alt: "Pakoras and hot snacks served with chai", tone: "bark", label: "Snacks", src: "/images/m-snacks.jpg" },
    items: [
      { name: "Hot Pakoras", description: "Onion, potato or paneer, fried to order", tag: "Local" },
      { name: "Maggi, Mountain-style", description: "The Himalayan trail classic, with egg or vegetables" },
      { name: "Grilled Cheese & Tomato", description: "On sourdough, pressed until golden" },
      { name: "Roasted Walnuts & Apricots", description: "Dried valley fruit and nuts", tag: "Local" },
      { name: "Trail Pack", description: "Packed to take out on a hike — ask the night before", tag: "Pre-order" },
    ],
  },
  {
    id: "beverages",
    title: "Beverages",
    blurb: "Mountain coffee, chai on tap and things to warm your hands.",
    media: { id: "m-bev", alt: "Masala chai and coffee cups on a wooden table", tone: "teal", label: "Beverages", src: "/images/m-bev.jpg" },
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
    media: { id: "m-dessert", alt: "Warm apple and walnut crumble", tone: "cream", label: "Desserts", src: "/images/m-dessert.jpg" },
    items: [
      { name: "Warm Apple & Walnut Crumble", description: "Orchard apples, oat crumble, cream", tag: "Signature" },
      { name: "Fireside S'mores", description: "For the bonfire nights" },
      { name: "Gur & Ghee Halwa", description: "Jaggery, semolina, roasted nuts", tag: "Local" },
      { name: "Chocolate Mud Cake", description: "Dense, dark, with hot chocolate sauce" },
    ],
  },
];

/* -------------------------------------------------------------------------
 * Featured dishes & gallery
 * ---------------------------------------------------------------------- */

export type FeaturedDish = {
  id: string;
  name: string;
  origin: string;
  description: string;
  media: MediaPlaceholder;
};

export const featuredDishes = {
  eyebrow: "Ask For These",
  title: "Four dishes worth the journey",
  intro:
    "If you only eat one meal with us, make it one of these. Each is cooked the long way, because that is the only way it works.",
  items: [
    {
      id: "siddu",
      name: "Siddu with Ghee",
      origin: "Himachal Pradesh",
      description:
        "Wheat dough left to rise for hours, stuffed with walnut and poppy seed, then steamed until pillowy. Served split open with local ghee melting into it. Ask in the morning — it needs the time.",
      media: { id: "dish-siddu", alt: "Siddu, a steamed Himachali stuffed bread, served with ghee", tone: "cream", label: "Siddu", src: "/images/dish-siddu.jpg" },
    },
    {
      id: "thali",
      name: "Tribe Himachali Thali",
      origin: "The house plate",
      description:
        "Everything the valley is giving that week on one plate: rajma simmered since morning, a seasonal sabzi, red rice grown down the road, hot roti, raita and our own pickle.",
      media: { id: "dish-thali", alt: "A full Himachali thali with rajma, rice, roti and pickle", tone: "forest", label: "Thali", src: "/images/dish-thali.jpg" },
    },
    {
      id: "trout",
      name: "Baspa Valley Trout",
      origin: "From the river below",
      description:
        "Trout from the Baspa, pan-seared in butter with lemon and mountain herbs. Simple, and better for it. Availability depends on the river and the season.",
      media: { id: "dish-trout", alt: "Pan-seared Baspa valley trout with lemon and herbs", tone: "teal", label: "Trout", src: "/images/dish-trout.jpg" },
    },
    {
      id: "crumble",
      name: "Apple & Walnut Crumble",
      origin: "From the orchards around us",
      description:
        "Kinnauri apples from the trees you can see from the terrace, baked under an oat and walnut crumble, served warm with cream. Carry it outside on a clear night.",
      media: { id: "dish-crumble", alt: "Warm apple and walnut crumble with cream", tone: "cream", label: "Crumble", src: "/images/dish-crumble.jpg" },
    },
  ] satisfies FeaturedDish[],
};

export const cafeGallery: MediaPlaceholder[] = [
  { id: "cafe-g1", label: "The room", alt: "Warm wooden interior of Tribe Osiya Café", tone: "bark", src: "/images/cafe-g1.jpg" },
  { id: "cafe-g2", label: "The pour", alt: "A barista pouring coffee at the café counter", tone: "bark", src: "/images/cafe-g2.jpg" },
  { id: "cafe-g3", label: "The table", alt: "Guests sharing a meal at the café", tone: "cream", src: "/images/cafe-g3.jpg" },
  { id: "cafe-g4", label: "The counter", alt: "The wooden café counter", tone: "bark", src: "/images/cafe-g4.jpg" },
  { id: "cafe-g5", label: "The setting", alt: "A Himalayan café in a mountain village", tone: "forest", src: "/images/cafe-g5.jpg" },
  { id: "cafe-g6", label: "The cold-weather cup", alt: "A mug of hot chocolate", tone: "cream", src: "/images/cafe-g6.jpg" },
];
