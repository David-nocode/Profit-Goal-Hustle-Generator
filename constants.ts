
export const MIN_GOAL = 1000;
export const MIN_DAYS = 30;
export const DEFAULT_PPC = 230;
export const MIN_PPC = 20;
export const MAX_PPC = 450;
export const PPC_STEP = 10;

export const SARCASTIC_MESSAGES = [
  "GH{goal} in {days} days? My brother, even the Cedi doesn't fall that fast. Are you printing your own notes? 🇬🇭📉",
  "{days} days to hit GH{goal}? Unless you are supplying fuel to the whole of Kasoa, this math is from a herbalist. 🧙‍♂️",
  "Wait, GH{goal} in {days} days? You want to pay off the national debt alone? Take it easy on the Bank of Ghana. 🏦",
  "Respectfully, GH{goal} in {days} days is 'Sakawa' energy. If you haven't found a laptop and a red candle, let's be realistic. 🕯️💻",
  "You want to make GH{goal} in {days} days? Even your Pastor will ask for a 'special seed' before he believes this miracle. 🙏✨",
  "At this rate, you'll be buying the whole of East Legon before the month ends. Did you discover oil in your backyard? 🧐",
  "GH{goal} in {days} days? You're selling sachet water at the price of Hennessy? Even Ashaiman boys will fear your hustle. 🍾",
  "My sister, GH{goal} in {days} days? If it was that easy, Dumsor would have ended in 1992. Reset your brain. 💡❌",
  "GH{goal} in {days} days? Are you the one who sold the national stadium? The math is not mathing! 🏟️💰",
  "Calculated the math. You need to be selling chilled 'pito' in hell to hit GH{goal} in {days} days. Try again! 🔥🍶"
];

export const FALLBACK_PRODUCTS: Record<string, { name: string; description: string; icon: string }[]> = {
  low: [
    { name: "Sachet mouthwash", description: "Fast-moving, super low cost, easy daily sales at bus stops", icon: "clean_hands" },
    { name: "Phone charms", description: "Trendy accessory for Gen-Z, low weight, high volume potential", icon: "stars" },
    { name: "Face mask packs", description: "Essential health item, sold in packs for better profit margin", icon: "mask" }
  ],
  mid: [
    { name: "Designer-look phone cases", description: "High perceived value, easy to source in bulk at Makola", icon: "smartphone" },
    { name: "Trendy sunglasses", description: "Perfect for the sunny Accra heat, stylish and quick flip", icon: "wb_sunny" },
    { name: "Quality leather belts", description: "Durable essential that men always need, good markup potential", icon: "straighten" }
  ],
  high: [
    { name: "Popular sneakers", description: "High demand, especially limited releases or clones with great look", icon: "directions_run" },
    { name: "Bluetooth earbuds", description: "Every commuter wants music, high tech value at mid-range cost", icon: "headphones" },
    { name: "Men's casual shirts", description: "Friday wear essentials, good margins if sourced from reliable tailors", icon: "checkroom" }
  ],
  premium: [
    { name: "Premium handbags", description: "Luxury feel, high margin items for niche upscale clients", icon: "shopping_bag" },
    { name: "Bluetooth speakers", description: "Small but loud, great for home or office desks", icon: "speaker" },
    { name: "Jewelry sets", description: "Perfect for gifts, lightweight to carry but commands high price", icon: "diamond" }
  ]
};
