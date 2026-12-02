export type BiomeId =
  | "savanna"
  | "ocean"
  | "rainforest"
  | "arctic"
  | "farm"
  | "dino";

export type SoundProfile =
  | "roar"
  | "trumpet"
  | "chirp"
  | "whale"
  | "dolphin"
  | "ribbit"
  | "splash"
  | "growl"
  | "squeak";

export interface Animal {
  id: string;
  name: string;
  emoji: string;
  biomeId: BiomeId;
  tagline: string;
  soundText: string;
  soundProfile: SoundProfile;
  narrationFact: string;
  compareToMe: {
    title: string;
    comparison: string;
    icon: string;
    fillPercent: number;
  };
  diet: {
    favoriteFood: string;
    favoriteEmoji: string;
    wrongFoods: { name: string; emoji: string }[];
    happyReaction: string;
  };
  bedtimeStory: string;
  cardBg: string;
  accentColor: string;
  hideSpot: {
    label: string;
    emoji: string;
    top: string;
    left: string;
  };
}

export interface Biome {
  id: BiomeId;
  name: string;
  emoji: string;
  subtitle: string;
  dayGradient: string;
  nightGradient: string;
  pillColor: string;
  ambientEmojis: string[];
}

export const BIOMES: Biome[] = [
  {
    id: "savanna",
    name: "Sunny Savanna",
    emoji: "🦁",
    subtitle: "Golden grasslands & big runners",
    dayGradient: "from-amber-200 via-orange-100 to-yellow-200",
    nightGradient: "from-indigo-950 via-slate-900 to-amber-950",
    pillColor: "bg-amber-500 text-white",
    ambientEmojis: ["☀️", "🌾", "🦋", "☁️"],
  },
  {
    id: "ocean",
    name: "Deep Ocean",
    emoji: "🐳",
    subtitle: "Sparkling waves & sea friends",
    dayGradient: "from-sky-300 via-cyan-200 to-blue-300",
    nightGradient: "from-slate-950 via-blue-950 to-indigo-950",
    pillColor: "bg-sky-500 text-white",
    ambientEmojis: ["🫧", "🌊", "⭐", "🐚"],
  },
  {
    id: "rainforest",
    name: "Rainforest",
    emoji: "🐼",
    subtitle: "Lush green trees & colorful birds",
    dayGradient: "from-emerald-200 via-green-100 to-lime-200",
    nightGradient: "from-emerald-950 via-slate-900 to-teal-950",
    pillColor: "bg-emerald-500 text-white",
    ambientEmojis: ["🌿", "🌺", "🍃", "✨"],
  },
  {
    id: "arctic",
    name: "Sparkling Arctic",
    emoji: "🐧",
    subtitle: "Snowy icebergs & chilly swimmers",
    dayGradient: "from-cyan-100 via-sky-100 to-indigo-200",
    nightGradient: "from-slate-950 via-indigo-950 to-cyan-950",
    pillColor: "bg-indigo-500 text-white",
    ambientEmojis: ["❄️", "🧊", "✨", "🌬️"],
  },
  {
    id: "farm",
    name: "Cozy Farm",
    emoji: "🐄",
    subtitle: "Red barns & friendly barnyard pals",
    dayGradient: "from-lime-200 via-yellow-100 to-amber-200",
    nightGradient: "from-slate-950 via-emerald-950 to-indigo-950",
    pillColor: "bg-rose-500 text-white",
    ambientEmojis: ["🚜", "🌾", "🌻", "🏡"],
  },
  {
    id: "dino",
    name: "Dino Valley",
    emoji: "🦖",
    subtitle: "Prehistoric volcanoes & giant dinos",
    dayGradient: "from-orange-200 via-amber-100 to-lime-200",
    nightGradient: "from-stone-950 via-orange-950 to-slate-950",
    pillColor: "bg-orange-600 text-white",
    ambientEmojis: ["🌋", "🦕", "🌿", "🦴"],
  },
];

export const ANIMALS: Animal[] = [
  // SAVANNA
  {
    id: "lion",
    name: "Leo the Lion",
    emoji: "🦁",
    biomeId: "savanna",
    tagline: "King of the Sunny Grasslands",
    soundText: "ROOOAAR!",
    soundProfile: "roar",
    narrationFact:
      "A lion's roar is so loud you can hear it from 5 miles away! They love to nap for 20 hours a day in the warm sun.",
    compareToMe: {
      title: "Super Loud Voice",
      comparison: "Louder than 10 thunderclaps!",
      icon: "📣",
      fillPercent: 92,
    },
    diet: {
      favoriteFood: "Yummy Meat",
      favoriteEmoji: "🍖",
      wrongFoods: [
        { name: "Carrot", emoji: "🥕" },
        { name: "Ice Cream", emoji: "🍦" },
      ],
      happyReaction: "Roar-some! That hit the spot!",
    },
    bedtimeStory:
      "As the golden sun sets over the savanna, Leo curls his big fluffy paws and purrs softly under the stars. Goodnight, sleepy lion.",
    cardBg: "bg-amber-50",
    accentColor: "text-amber-600",
    hideSpot: { label: "Tall Grass", emoji: "🌾", top: "28%", left: "16%" },
  },
  {
    id: "elephant",
    name: "Ellie Elephant",
    emoji: "🐘",
    biomeId: "savanna",
    tagline: "Gentle Giant with a Super Trunk",
    soundText: "PAWOOO!",
    soundProfile: "trumpet",
    narrationFact:
      "Elephants use their long trunks like a snorkel when swimming and like a shower to spray cool water on their backs!",
    compareToMe: {
      title: "Giant Size",
      comparison: "As heavy as 4 big cars!",
      icon: "🚗",
      fillPercent: 95,
    },
    diet: {
      favoriteFood: "Fresh Leaves",
      favoriteEmoji: "🌿",
      wrongFoods: [
        { name: "Pizza", emoji: "🍕" },
        { name: "Fish", emoji: "🐟" },
      ],
      happyReaction: "Yum! Crunchy green leaves!",
    },
    bedtimeStory:
      "Ellie wraps her trunk gently around her baby's tail so they stay close all night long. Sweet dreams, gentle giant.",
    cardBg: "bg-orange-50",
    accentColor: "text-orange-600",
    hideSpot: { label: "Acacia Tree", emoji: "🌳", top: "24%", left: "62%" },
  },
  {
    id: "giraffe",
    name: "Gigi Giraffe",
    emoji: "🦒",
    biomeId: "savanna",
    tagline: "Tallest Friend in the World",
    soundText: "HUM-HUM!",
    soundProfile: "growl",
    narrationFact:
      "A giraffe's tongue is purple and as long as your whole arm! That helps it grab tasty leaves from the very top of trees.",
    compareToMe: {
      title: "Super Tall",
      comparison: "Taller than a 2-story house!",
      icon: "🏠",
      fillPercent: 98,
    },
    diet: {
      favoriteFood: "Tree Tops",
      favoriteEmoji: "🍃",
      wrongFoods: [
        { name: "Donut", emoji: "🍩" },
        { name: "Cheese", emoji: "🧀" },
      ],
      happyReaction: "Delicious treetop snacks!",
    },
    bedtimeStory:
      "Gigi tucks her long neck onto her cozy back and takes a peaceful 30-minute catnap under the moonlight. Nighty night, Gigi.",
    cardBg: "bg-yellow-50",
    accentColor: "text-yellow-700",
    hideSpot: { label: "Sunny Bush", emoji: "🪴", top: "58%", left: "26%" },
  },
  {
    id: "cheetah",
    name: "Dash the Cheetah",
    emoji: "🐆",
    biomeId: "savanna",
    tagline: "Fastest Runner on Land",
    soundText: "CHIRP-PURR!",
    soundProfile: "chirp",
    narrationFact:
      "Cheetahs can't roar like lions—instead, they chirp like little birds and purr like house cats! They can zoom faster than a highway car.",
    compareToMe: {
      title: "Turbo Speed",
      comparison: "Faster than a car on the highway!",
      icon: "🏎️",
      fillPercent: 100,
    },
    diet: {
      favoriteFood: "Savanna Snack",
      favoriteEmoji: "🍗",
      wrongFoods: [
        { name: "Banana", emoji: "🍌" },
        { name: "Watermelon", emoji: "🍉" },
      ],
      happyReaction: "Zoom! Powered up and happy!",
    },
    bedtimeStory:
      "After a big day of zooming across the grass, Dash rests his speedy paws on a warm rock and purrs himself to sleep.",
    cardBg: "bg-amber-50",
    accentColor: "text-amber-700",
    hideSpot: { label: "Warm Rock", emoji: "🪨", top: "62%", left: "66%" },
  },

  // OCEAN
  {
    id: "whale",
    name: "Bloo the Blue Whale",
    emoji: "🐳",
    biomeId: "ocean",
    tagline: "Biggest Animal Ever on Earth",
    soundText: "WOOOOO!",
    soundProfile: "whale",
    narrationFact:
      "The Blue Whale is the largest animal to ever live—even bigger than the biggest dinosaurs! Its heart is the size of a small car.",
    compareToMe: {
      title: "Mega Length",
      comparison: "As long as 3 school buses!",
      icon: "🚌",
      fillPercent: 100,
    },
    diet: {
      favoriteFood: "Tiny Krill",
      favoriteEmoji: "🦐",
      wrongFoods: [
        { name: "Apple", emoji: "🍎" },
        { name: "Bread", emoji: "🍞" },
      ],
      happyReaction: "Splash! A big gulp of tiny krill!",
    },
    bedtimeStory:
      "Bloo sings a soft, deep ocean lullaby while floating gently in the quiet blue waves. Sleep tight, big whale.",
    cardBg: "bg-sky-50",
    accentColor: "text-sky-700",
    hideSpot: { label: "Big Wave", emoji: "🌊", top: "26%", left: "20%" },
  },
  {
    id: "dolphin",
    name: "Flip the Dolphin",
    emoji: "🐬",
    biomeId: "ocean",
    tagline: "Playful Ocean Acrobat",
    soundText: "EEEE-EEEE!",
    soundProfile: "dolphin",
    narrationFact:
      "Dolphins give each other special whistle names, just like humans have names! They love to jump high and surf ocean waves.",
    compareToMe: {
      title: "High Jumper",
      comparison: "Jumps higher than a basketball hoop!",
      icon: "🏀",
      fillPercent: 85,
    },
    diet: {
      favoriteFood: "Shiny Fish",
      favoriteEmoji: "🐟",
      wrongFoods: [
        { name: "Broccoli", emoji: "🥦" },
        { name: "Cookie", emoji: "🍪" },
      ],
      happyReaction: "Flip-tastic! Thank you!",
    },
    bedtimeStory:
      "Did you know dolphins sleep with half their brain awake so they can keep swimming safely? Drift into calm dreams, Flip.",
    cardBg: "bg-cyan-50",
    accentColor: "text-cyan-700",
    hideSpot: { label: "Bubble Reef", emoji: "🫧", top: "24%", left: "64%" },
  },
  {
    id: "otter",
    name: "Ollie Sea Otter",
    emoji: "🦦",
    biomeId: "ocean",
    tagline: "Cuddly Floater of the Sea",
    soundText: "SQUEAK-SQUEAK!",
    soundProfile: "squeak",
    narrationFact:
      "Sea otters have a secret pocket under their arm to carry their favorite rock! They use the rock to crack open yummy shells.",
    compareToMe: {
      title: "Cozy Fur",
      comparison: "Warmest fur coat in the ocean!",
      icon: "🧥",
      fillPercent: 88,
    },
    diet: {
      favoriteFood: "Crunchy Clam",
      favoriteEmoji: "🦪",
      wrongFoods: [
        { name: "Strawberry", emoji: "🍓" },
        { name: "Cupcake", emoji: "🧁" },
      ],
      happyReaction: "Crack! Crunch! So yummy!",
    },
    bedtimeStory:
      "Ollie wraps up in cozy kelp and holds paws with his best friend so they never float apart while sleeping.",
    cardBg: "bg-blue-50",
    accentColor: "text-blue-700",
    hideSpot: { label: "Sea Kelp", emoji: "🪸", top: "60%", left: "24%" },
  },
  {
    id: "octopus",
    name: "Otis the Octopus",
    emoji: "🐙",
    biomeId: "ocean",
    tagline: "8-Armed Color-Changing Genius",
    soundText: "BLOOP-BLOOP!",
    soundProfile: "splash",
    narrationFact:
      "An octopus has three hearts and eight super-smart arms! It can change its skin color in one second to hide like a ninja.",
    compareToMe: {
      title: "Super Hearts",
      comparison: "Has 3 hearts beating at once!",
      icon: "❤️",
      fillPercent: 90,
    },
    diet: {
      favoriteFood: "Little Crab",
      favoriteEmoji: "🦀",
      wrongFoods: [
        { name: "Corn", emoji: "🌽" },
        { name: "Cake", emoji: "🍰" },
      ],
      happyReaction: "Eight happy high-fives!",
    },
    bedtimeStory:
      "Otis tucks all eight arms into a cozy little seashell cave and turns soft sleepy blue for the night.",
    cardBg: "bg-indigo-50",
    accentColor: "text-indigo-700",
    hideSpot: { label: "Coral Cave", emoji: "🐚", top: "62%", left: "66%" },
  },

  // RAINFOREST
  {
    id: "panda",
    name: "Pippa Giant Panda",
    emoji: "🐼",
    biomeId: "rainforest",
    tagline: "Fluffy Bamboo Muncher",
    soundText: "MUNCH-BLEAT!",
    soundProfile: "squeak",
    narrationFact:
      "Giant pandas spend up to 12 hours every day munching on bamboo! They even have a special extra thumb to hold bamboo sticks.",
    compareToMe: {
      title: "Snack Time",
      comparison: "Eats 40 bowls of bamboo a day!",
      icon: "🎋",
      fillPercent: 90,
    },
    diet: {
      favoriteFood: "Fresh Bamboo",
      favoriteEmoji: "🎋",
      wrongFoods: [
        { name: "Burger", emoji: "🍔" },
        { name: "Popcorn", emoji: "🍿" },
      ],
      happyReaction: "Munch munch! Best bamboo ever!",
    },
    bedtimeStory:
      "Pippa leans against a soft mossy tree trunk with a tummy full of bamboo and snoozes peacefully.",
    cardBg: "bg-emerald-50",
    accentColor: "text-emerald-700",
    hideSpot: { label: "Bamboo Grove", emoji: "🎋", top: "26%", left: "18%" },
  },
  {
    id: "toucan",
    name: "Tiki the Toucan",
    emoji: "🦜",
    biomeId: "rainforest",
    tagline: "Rainbow-Beaked Jungle Singer",
    soundText: "SQUAWK-CHIRP!",
    soundProfile: "chirp",
    narrationFact:
      "A toucan's colorful beak looks heavy, but it is actually super light—like a hollow sponge! They use it to reach sweet jungle fruit.",
    compareToMe: {
      title: "Giant Beak",
      comparison: "Beak is half as long as its body!",
      icon: "🍌",
      fillPercent: 80,
    },
    diet: {
      favoriteFood: "Sweet Berries",
      favoriteEmoji: "🫐",
      wrongFoods: [
        { name: "Hotdog", emoji: "🌭" },
        { name: "Cheese", emoji: "🧀" },
      ],
      happyReaction: "Chirp-chirp! Sweet & juicy!",
    },
    bedtimeStory:
      "Tiki tucks his bright colorful beak neatly under his soft wing and dreams of juicy rainforest mangoes.",
    cardBg: "bg-lime-50",
    accentColor: "text-lime-700",
    hideSpot: { label: "Jungle Canopy", emoji: "🌴", top: "22%", left: "62%" },
  },
  {
    id: "frog",
    name: "Hoppy Tree Frog",
    emoji: "🐸",
    biomeId: "rainforest",
    tagline: "Sticky-Toed Super Jumper",
    soundText: "RIBBIT-RIBBIT!",
    soundProfile: "ribbit",
    narrationFact:
      "Tree frogs have sticky suction-cup toes that let them climb straight up smooth leaves and glass! They drink water through their skin.",
    compareToMe: {
      title: "Super Leap",
      comparison: "Jumps 40 times its own body length!",
      icon: "🚀",
      fillPercent: 94,
    },
    diet: {
      favoriteFood: "Buzzy Bug",
      favoriteEmoji: "🪰",
      wrongFoods: [
        { name: "Pineapple", emoji: "🍍" },
        { name: "Cookie", emoji: "🍪" },
      ],
      happyReaction: "Ribbit! Zap! Got it!",
    },
    bedtimeStory:
      "Hoppy curls up inside a giant rainforest leaf like a green hammock as gentle raindrops sing a lullaby.",
    cardBg: "bg-green-50",
    accentColor: "text-green-700",
    hideSpot: { label: "Giant Leaf", emoji: "🌿", top: "60%", left: "22%" },
  },
  {
    id: "sloth",
    name: "Sloane the Sloth",
    emoji: "🦥",
    biomeId: "rainforest",
    tagline: "Slowest & Coziest Tree Hugger",
    soundText: "YAAAWN!",
    soundProfile: "growl",
    narrationFact:
      "Sloths move so slowly that tiny green plants can grow on their fur to help them hide! They hang upside down even while sleeping.",
    compareToMe: {
      title: "Chill Speed",
      comparison: "Slower than a walking turtle!",
      icon: "🐢",
      fillPercent: 25,
    },
    diet: {
      favoriteFood: "Juicy Leaf",
      favoriteEmoji: "🥬",
      wrongFoods: [
        { name: "Taco", emoji: "🌮" },
        { name: "Pretzel", emoji: "🥨" },
      ],
      happyReaction: "Sloooowly... yum!",
    },
    bedtimeStory:
      "Sloane hugs her favorite branch tight, gives a big cozy yawn, and drifts off into slow, happy dreams.",
    cardBg: "bg-teal-50",
    accentColor: "text-teal-700",
    hideSpot: { label: "Mossy Vine", emoji: "🪴", top: "58%", left: "66%" },
  },

  // ARCTIC
  {
    id: "penguin",
    name: "Puddles the Penguin",
    emoji: "🐧",
    biomeId: "arctic",
    tagline: "Tuxedo Belly-Slider",
    soundText: "HONK-CHIRP!",
    soundProfile: "chirp",
    narrationFact:
      "Penguins can't fly in the sky, but they fly underwater at super speed! They also love to slide on their bellies across the snow.",
    compareToMe: {
      title: "Snowy Slide",
      comparison: "Swims faster than an Olympic swimmer!",
      icon: "🏊",
      fillPercent: 86,
    },
    diet: {
      favoriteFood: "Icy Fish",
      favoriteEmoji: "🐟",
      wrongFoods: [
        { name: "Lemon", emoji: "🍋" },
        { name: "Fries", emoji: "🍟" },
      ],
      happyReaction: "Happy feet dance! Yum!",
    },
    bedtimeStory:
      "Puddles huddles close with all his penguin friends to stay warm and toasty under the dancing northern lights.",
    cardBg: "bg-sky-50",
    accentColor: "text-sky-700",
    hideSpot: { label: "Snow Drift", emoji: "❄️", top: "26%", left: "20%" },
  },
  {
    id: "polarbear",
    name: "Bram Polar Bear",
    emoji: "🐻‍❄️",
    biomeId: "arctic",
    tagline: "Snowy Swimmer with Big Paws",
    soundText: "GRRR-HUM!",
    soundProfile: "roar",
    narrationFact:
      "A polar bear's fur isn't actually white—it's clear and hollow like tiny straws! Underneath, their skin is black to soak up warm sunlight.",
    compareToMe: {
      title: "Giant Paws",
      comparison: "Paws as wide as a dinner plate!",
      icon: "🍽️",
      fillPercent: 92,
    },
    diet: {
      favoriteFood: "Arctic Salmon",
      favoriteEmoji: "🍣",
      wrongFoods: [
        { name: "Grapes", emoji: "🍇" },
        { name: "Pancake", emoji: "🥞" },
      ],
      happyReaction: "Grrr-eat! So fresh and chilly!",
    },
    bedtimeStory:
      "Bram digs a soft, cozy snow bed and covers his little black nose with a giant fluffy paw to keep warm.",
    cardBg: "bg-slate-50",
    accentColor: "text-slate-700",
    hideSpot: { label: "Iceberg", emoji: "🧊", top: "24%", left: "62%" },
  },
  {
    id: "fox",
    name: "Frosty Arctic Fox",
    emoji: "🦊",
    biomeId: "arctic",
    tagline: "Fluffy-Tailed Snow Jumper",
    soundText: "YIP-YIP!",
    soundProfile: "squeak",
    narrationFact:
      "The Arctic fox changes its coat color with the seasons—snowy white in winter and earthy brown in summer! Its fluffy tail is a built-in blanket.",
    compareToMe: {
      title: "Warm Blanket",
      comparison: "Stays cozy even in freezer weather!",
      icon: "🧣",
      fillPercent: 84,
    },
    diet: {
      favoriteFood: "Arctic Berry",
      favoriteEmoji: "🍓",
      wrongFoods: [
        { name: "Donut", emoji: "🍩" },
        { name: "Pizza", emoji: "🍕" },
      ],
      happyReaction: "Yip! Tail wagging with joy!",
    },
    bedtimeStory:
      "Frosty wraps her big, bushy tail right over her nose like a warm fluffy scarf and falls fast asleep.",
    cardBg: "bg-indigo-50",
    accentColor: "text-indigo-700",
    hideSpot: { label: "Snowy Hill", emoji: "🏔️", top: "60%", left: "24%" },
  },
  {
    id: "seal",
    name: "Sammy Harp Seal",
    emoji: "🦭",
    biomeId: "arctic",
    tagline: "Snowball Pup of the Ice",
    soundText: "ARF-ARF!",
    soundProfile: "dolphin",
    narrationFact:
      "Baby harp seals are born fluffy and snow-white! They can hold their breath underwater for 15 whole minutes while exploring.",
    compareToMe: {
      title: "Breath Holder",
      comparison: "Holds breath for 15 whole minutes!",
      icon: "⏱️",
      fillPercent: 89,
    },
    diet: {
      favoriteFood: "Ocean Shrimp",
      favoriteEmoji: "🍤",
      wrongFoods: [
        { name: "Carrot", emoji: "🥕" },
        { name: "Cake", emoji: "🍰" },
      ],
      happyReaction: "Arf! Clap clap! Yummy!",
    },
    bedtimeStory:
      "Sammy snoozes on a sparkling ice pillow while gentle snowflakes fall silently around him. Goodnight, little seal.",
    cardBg: "bg-cyan-50",
    accentColor: "text-cyan-700",
    hideSpot: { label: "Ice Floe", emoji: "🫧", top: "62%", left: "66%" },
  },

  // EXTRA ANIMALS IN EXISTING BIOMES
  {
    id: "zebra",
    name: "Ziggy the Zebra",
    emoji: "🦓",
    biomeId: "savanna",
    tagline: "Striped Sprinter of the Plains",
    soundText: "BARK-WHINNY!",
    soundProfile: "squeak",
    narrationFact:
      "No two zebras have the exact same stripes—their black-and-white patterns are as unique as your fingerprints!",
    compareToMe: {
      title: "Dazzle Stripes",
      comparison: "Confuses hungry lions when running in a herd!",
      icon: "🦓",
      fillPercent: 86,
    },
    diet: {
      favoriteFood: "Fresh Grass",
      favoriteEmoji: "🌾",
      wrongFoods: [
        { name: "Burger", emoji: "🍔" },
        { name: "Ice Cream", emoji: "🍦" },
      ],
      happyReaction: "Neigh! Stripe-tastic!",
    },
    bedtimeStory:
      "Ziggy stands shoulder-to-shoulder with his zebra family under the starry savanna sky so everyone feels safe and cozy.",
    cardBg: "bg-stone-50",
    accentColor: "text-stone-700",
    hideSpot: { label: "Savanna Path", emoji: "🌿", top: "42%", left: "44%" },
  },
  {
    id: "turtle",
    name: "Shelly Sea Turtle",
    emoji: "🐢",
    biomeId: "ocean",
    tagline: "Gentle Ocean Glider",
    soundText: "SPLASH-SWISH!",
    soundProfile: "splash",
    narrationFact:
      "Sea turtles can travel thousands of miles across the ocean and always find their way back to the exact beach where they were born!",
    compareToMe: {
      title: "Built-in GPS",
      comparison: "Navigates whole oceans without a map!",
      icon: "🧭",
      fillPercent: 91,
    },
    diet: {
      favoriteFood: "Sea Grass",
      favoriteEmoji: "🥬",
      wrongFoods: [
        { name: "Pizza", emoji: "🍕" },
        { name: "Donut", emoji: "🍩" },
      ],
      happyReaction: "Swish! Crunchy ocean greens!",
    },
    bedtimeStory:
      "Shelly tucks gently beneath a quiet coral ledge and can hold her breath for hours while dreaming in the deep blue.",
    cardBg: "bg-teal-50",
    accentColor: "text-teal-700",
    hideSpot: { label: "Coral Garden", emoji: "🪸", top: "42%", left: "44%" },
  },
  {
    id: "monkey",
    name: "Milo the Monkey",
    emoji: "🐒",
    biomeId: "rainforest",
    tagline: "Tail-Swinging Tree Acrobat",
    soundText: "OOH-OOH-AAH!",
    soundProfile: "chirp",
    narrationFact:
      "Spider monkeys have a super-strong tail that works like a fifth hand! They can hang upside down from a branch just by their tail.",
    compareToMe: {
      title: "Fifth Hand",
      comparison: "Tail is strong enough to hold its whole body!",
      icon: "🌴",
      fillPercent: 87,
    },
    diet: {
      favoriteFood: "Sweet Banana",
      favoriteEmoji: "🍌",
      wrongFoods: [
        { name: "Hotdog", emoji: "🌭" },
        { name: "Fish", emoji: "🐟" },
      ],
      happyReaction: "Ooh-ooh! Banana dance!",
    },
    bedtimeStory:
      "Milo curls his long tail around a high rainforest branch and snuggles up with his troop for a peaceful jungle night.",
    cardBg: "bg-amber-50",
    accentColor: "text-amber-700",
    hideSpot: { label: "Vine Swing", emoji: "🌿", top: "42%", left: "44%" },
  },
  {
    id: "narwhal",
    name: "Nari the Narwhal",
    emoji: "🦄",
    biomeId: "arctic",
    tagline: "Unicorn of the Icy Sea",
    soundText: "CLICK-WHISTLE!",
    soundProfile: "whale",
    narrationFact:
      "A narwhal's famous unicorn horn is actually a giant spiral tooth that can grow as long as a grown-up person!",
    compareToMe: {
      title: "Magic Tusk",
      comparison: "Spiral tooth grows up to 10 feet long!",
      icon: "✨",
      fillPercent: 93,
    },
    diet: {
      favoriteFood: "Arctic Squid",
      favoriteEmoji: "🦑",
      wrongFoods: [
        { name: "Apple", emoji: "🍎" },
        { name: "Cake", emoji: "🍰" },
      ],
      happyReaction: "Splash! Magical snack!",
    },
    bedtimeStory:
      "Nari glides beneath glowing green northern lights, listening to the soft crackle of Arctic ice as she drifts to sleep.",
    cardBg: "bg-sky-50",
    accentColor: "text-sky-700",
    hideSpot: { label: "Aurora Pool", emoji: "❄️", top: "42%", left: "44%" },
  },

  // COZY FARM
  {
    id: "cow",
    name: "Bella the Cow",
    emoji: "🐄",
    biomeId: "farm",
    tagline: "Friendly Meadow Moo-er",
    soundText: "MOOOOO!",
    soundProfile: "growl",
    narrationFact:
      "Cows have best friends in their herd and get super happy when they spend time together! They also have four stomach compartments to digest grass.",
    compareToMe: {
      title: "Best Friends",
      comparison: "Has 4 tummy pockets for chewing grass!",
      icon: "🍀",
      fillPercent: 88,
    },
    diet: {
      favoriteFood: "Golden Hay",
      favoriteEmoji: "🌾",
      wrongFoods: [
        { name: "Fish", emoji: "🐟" },
        { name: "Cookie", emoji: "🍪" },
      ],
      happyReaction: "Mooo! So fresh and sweet!",
    },
    bedtimeStory:
      "Bella settles down in a warm, soft pile of golden straw inside the red barn. Goodnight, friendly cow.",
    cardBg: "bg-rose-50",
    accentColor: "text-rose-700",
    hideSpot: { label: "Red Barn", emoji: "🏡", top: "28%", left: "20%" },
  },
  {
    id: "pig",
    name: "Pippin the Piglet",
    emoji: "🐷",
    biomeId: "farm",
    tagline: "Smart & Mud-Loving Piggie",
    soundText: "OINK-OINK!",
    soundProfile: "squeak",
    narrationFact:
      "Pigs are super smart—even smarter than dogs! They roll in cool mud to protect their skin from the hot sun, just like wearing sunscreen.",
    compareToMe: {
      title: "Super Smart",
      comparison: "Can learn tricks and even play simple games!",
      icon: "🧠",
      fillPercent: 85,
    },
    diet: {
      favoriteFood: "Crisp Apple",
      favoriteEmoji: "🍎",
      wrongFoods: [
        { name: "Shrimp", emoji: "🦐" },
        { name: "Ice Cream", emoji: "🍦" },
      ],
      happyReaction: "Oink oink! Crunchy apple!",
    },
    bedtimeStory:
      "After a fun splash in the mud puddle, Pippin washes off and snuggles nose-to-nose with his piggy brothers.",
    cardBg: "bg-pink-50",
    accentColor: "text-pink-700",
    hideSpot: { label: "Mud Puddle", emoji: "💦", top: "62%", left: "26%" },
  },
  {
    id: "duck",
    name: "Quackers the Duck",
    emoji: "🦆",
    biomeId: "farm",
    tagline: "Waterproof Pond Paddler",
    soundText: "QUACK-QUACK!",
    soundProfile: "chirp",
    narrationFact:
      "A duck's feathers are naturally waterproof! Even when they dive underwater, the feathers underneath stay completely dry and warm.",
    compareToMe: {
      title: "Raincoat Feathers",
      comparison: "Water rolls right off like a magic raincoat!",
      icon: "☔",
      fillPercent: 82,
    },
    diet: {
      favoriteFood: "Sweet Corn",
      favoriteEmoji: "🌽",
      wrongFoods: [
        { name: "Burger", emoji: "🍔" },
        { name: "Cheese", emoji: "🧀" },
      ],
      happyReaction: "Quack quack! Flap flap!",
    },
    bedtimeStory:
      "Quackers tucks his orange bill under a soft wing and floats gently on the quiet farm pond under the moon.",
    cardBg: "bg-yellow-50",
    accentColor: "text-yellow-700",
    hideSpot: { label: "Farm Pond", emoji: "🪷", top: "26%", left: "64%" },
  },
  {
    id: "horse",
    name: "Clover the Horse",
    emoji: "🐴",
    biomeId: "farm",
    tagline: "Galloping Pasture Pal",
    soundText: "NEIGH-HEIGH!",
    soundProfile: "trumpet",
    narrationFact:
      "Horses can see almost all the way around themselves because their eyes are on the sides of their head! They also love galloping in open fields.",
    compareToMe: {
      title: "Big Gallop",
      comparison: "Can run faster than a city scooter!",
      icon: "💨",
      fillPercent: 90,
    },
    diet: {
      favoriteFood: "Crunchy Carrot",
      favoriteEmoji: "🥕",
      wrongFoods: [
        { name: "Hotdog", emoji: "🌭" },
        { name: "Sushi", emoji: "🍣" },
      ],
      happyReaction: "Neigh! Crunch crunch!",
    },
    bedtimeStory:
      "Clover rests her head gently over the wooden stall door and listens to the crickets sing goodnight.",
    cardBg: "bg-amber-50",
    accentColor: "text-amber-700",
    hideSpot: { label: "Sunflower Field", emoji: "🌻", top: "60%", left: "66%" },
  },

  // DINO VALLEY
  {
    id: "trex",
    name: "Rexy the T-Rex",
    emoji: "🦖",
    biomeId: "dino",
    tagline: "King of Dino Valley",
    soundText: "STOMP-ROAAAR!",
    soundProfile: "roar",
    narrationFact:
      "Tyrannosaurus Rex had teeth as big as bananas! Even though its arms were tiny, they were super strong.",
    compareToMe: {
      title: "Banana Teeth",
      comparison: "Teeth as long as whole bananas!",
      icon: "🍌",
      fillPercent: 100,
    },
    diet: {
      favoriteFood: "Dino Feast",
      favoriteEmoji: "🍖",
      wrongFoods: [
        { name: "Cupcake", emoji: "🧁" },
        { name: "Strawberry", emoji: "🍓" },
      ],
      happyReaction: "CHOMP! T-Rex approved!",
    },
    bedtimeStory:
      "Rexy lets out one tiny sleepy yawn, curls his giant tail around a warm mossy boulder, and snoozes under the stars.",
    cardBg: "bg-orange-50",
    accentColor: "text-orange-700",
    hideSpot: { label: "Volcano Ridge", emoji: "🌋", top: "26%", left: "20%" },
  },
  {
    id: "bronto",
    name: "Bronto Long-Neck",
    emoji: "🦕",
    biomeId: "dino",
    tagline: "Gentle Giant of the Treetops",
    soundText: "THUMP-HUM!",
    soundProfile: "whale",
    narrationFact:
      "Long-neck dinosaurs like Brachiosaurus were as tall as a 4-story apartment building! They swallowed stones to help squish up leaves in their tummy.",
    compareToMe: {
      title: "Sky-High Neck",
      comparison: "As tall as a 4-story building!",
      icon: "🏢",
      fillPercent: 100,
    },
    diet: {
      favoriteFood: "Prehistoric Fern",
      favoriteEmoji: "🌿",
      wrongFoods: [
        { name: "Pizza", emoji: "🍕" },
        { name: "Crab", emoji: "🦀" },
      ],
      happyReaction: "Munch! Treetop perfection!",
    },
    bedtimeStory:
      "Bronto lowers his super-long neck gently onto a soft fern pillow as fireflies dance around Dino Valley.",
    cardBg: "bg-lime-50",
    accentColor: "text-lime-700",
    hideSpot: { label: "Giant Ferns", emoji: "🌴", top: "24%", left: "64%" },
  },
  {
    id: "mammoth",
    name: "Manny the Mammoth",
    emoji: "🦣",
    biomeId: "dino",
    tagline: "Woolly Giant with Curved Tusks",
    soundText: "BRRR-PAWOO!",
    soundProfile: "trumpet",
    narrationFact:
      "Woolly mammoths wore a super-thick shaggy fur coat to stay warm during the Ice Age! Their curved tusks helped them sweep snow away to find grass.",
    compareToMe: {
      title: "Shaggy Coat",
      comparison: "Fur coat thicker than 5 winter blankets!",
      icon: "🧥",
      fillPercent: 95,
    },
    diet: {
      favoriteFood: "Valley Grass",
      favoriteEmoji: "🌾",
      wrongFoods: [
        { name: "Donut", emoji: "🍩" },
        { name: "Fish", emoji: "🐟" },
      ],
      happyReaction: "Pawooo! Cozy and full!",
    },
    bedtimeStory:
      "Manny fluffs up his warm woolly coat and dreams of snowy meadows while the valley grows quiet.",
    cardBg: "bg-amber-50",
    accentColor: "text-amber-800",
    hideSpot: { label: "Canyon Rock", emoji: "🪨", top: "60%", left: "24%" },
  },
  {
    id: "croc",
    name: "Snap Prehistoric Croc",
    emoji: "🐊",
    biomeId: "dino",
    tagline: "Armored River Lurker",
    soundText: "SNAP-SPLASH!",
    soundProfile: "splash",
    narrationFact:
      "Crocodiles lived alongside the dinosaurs and haven't changed much since! They float with just their eyes and nose peeking above the water.",
    compareToMe: {
      title: "Dino Survivor",
      comparison: "Has lived on Earth since dinosaur times!",
      icon: "🦴",
      fillPercent: 90,
    },
    diet: {
      favoriteFood: "River Fish",
      favoriteEmoji: "🐟",
      wrongFoods: [
        { name: "Banana", emoji: "🍌" },
        { name: "Pretzel", emoji: "🥨" },
      ],
      happyReaction: "Snap! Splash! Delicious!",
    },
    bedtimeStory:
      "Snap floats peacefully in the warm dino lagoon, letting the gentle ripples rock him to sleep.",
    cardBg: "bg-emerald-50",
    accentColor: "text-emerald-700",
    hideSpot: { label: "Dino Lagoon", emoji: "🪷", top: "62%", left: "66%" },
  },
];
