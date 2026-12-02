export type BiomeId = "savanna" | "ocean" | "rainforest" | "arctic";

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
];
