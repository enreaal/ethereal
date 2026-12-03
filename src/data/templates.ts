export const categories = {
  birthdays: 'Birthdays',
  anniversaries: 'Anniversaries',
  friendship: 'Friendship',
  gatherings: 'Gatherings',
  travel: 'Travel',
  weddings: 'Weddings',
} as const;

type Photo = { src: string; alt: string; credit: string };

export type Template = {
  slug: string;
  title: string;
  category: keyof typeof categories;
  tags: string[];
  thumbnail: string;
  layout: 'invitation' | 'letter' | 'album';
  demo: {
    heading: string;
    label: string;
    intro: string;
    note: string;
    theme: { paper: string; ink: string };
    photo: Photo;
    sections: { heading: string; text: string; photo?: Photo }[];
    birthday?: {
      photos: Photo[];
      wishes?: { text: string; from: string }[];
      closing: { heading: string; text: string; photo: Photo };
    };
    anniversary?: {
      names: string;
      milestone: string;
      salutation?: string;
      photos: Photo[];
      littleThings: string[];
      next: string;
      signature: string;
    };
    wedding?: {
      names: [string, string];
      date: string;
      dateLabel: string;
      ceremonyTime: string;
      venue: string;
      replyBy: string;
      schedule: { time: string; label: string; event: string; details?: string }[];
    };
  };
};

const photos = {
  garden: { src: '/templates/photos/weddings/garden-couple.webp', alt: 'Bride and groom embracing among white flowers', credit: 'https://unsplash.com/photos/a-bride-and-groom-embracing-amidst-white-flowering-bushes-s5fio5vZpw8' },
  cake: { src: '/templates/photos/birthdays/cake.webp', alt: 'Two berry pies on a table', credit: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81' },
  flowers: { src: '/templates/photos/weddings/flowers.webp', alt: 'Yellow poppies against a blue sky', credit: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946' },
  mountains: { src: '/templates/photos/anniversaries/mountains.webp', alt: "A lake and mountains at dusk", credit: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e' },
  road: { src: '/templates/photos/friendship/road.webp', alt: 'A road winding between red rock hills', credit: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee' },
  dinner: { src: '/templates/photos/gatherings/dinner.webp', alt: "A warmly lit dining room", credit: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4' },
  coffee: { src: '/templates/photos/friendship/coffee.webp', alt: "Roasted coffee beans", credit: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e' },
  forest: { src: '/templates/photos/gatherings/forest.webp', alt: 'Evergreen trees around a mountain lake', credit: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8' },
  ocean: { src: '/templates/photos/travel/ocean.webp', alt: "Ocean surf", credit: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21' },
  balloons: { src: '/templates/photos/birthdays/balloons.webp', alt: "Colorful party balloons", credit: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d' },
} satisfies Record<string, Photo>;

export const templates: readonly Template[] = [
  {
    slug: 'garden-vows', title: 'Garden Vows', category: 'weddings', layout: 'invitation',
    tags: ["botanical","romantic"], thumbnail: '/templates/previews/garden-vows.webp',
    demo: {
      heading: "Clara & Jules", label: "Together with their families",
      intro: "Join us for a garden ceremony and dinner around one long table.",
      note: "14 September · The Orangery", theme: { paper: '#f4f0df', ink: '#34412a' }, photo: photos.garden,
      wedding: {
        names: ['Clara', 'Jules'],
        date: '2030-09-14',
        dateLabel: 'Saturday, 14 September 2030',
        ceremonyTime: '16:00',
        venue: 'The Orangery',
        replyBy: '24 August 2030',
        schedule: [
          { time: '15:30', label: '3:30 pm', event: 'Guests arrive', details: 'Follow the short gravel path from the gate to the garden.' },
          { time: '16:00', label: '4:00 pm', event: 'Garden ceremony' },
          { time: '17:00', label: '5:00 pm', event: 'Drinks on the lawn' },
          { time: '18:00', label: '6:00 pm', event: 'Dinner under the lights', details: 'Take a seat at the long table, then join us on the dance floor.' },
        ],
      },
      sections: [],
    },
  },
  {
    slug: 'after-the-vows', title: 'After the Vows', category: 'weddings', layout: 'invitation',
    tags: ["editorial","minimal"], thumbnail: '/templates/previews/after-the-vows.webp',
    demo: {
      heading: "Lena & Adrian", label: "An evening wedding",
      intro: "Dinner, a little jazz, and a toast to the years ahead.",
      note: "21 November · The Glasshouse", theme: { paper: '#efe7de', ink: '#372d30' }, photo: photos.flowers,
      sections: [
        { heading: "Before dinner", text: "Doors open at five for a welcome drink in the courtyard." },
        { heading: "The evening", text: "Dinner begins at seven, followed by a first dance and an open floor." },
      ],
    },
  },
  {
    slug: 'for-you', title: 'For You', category: 'birthdays', layout: 'letter',
    tags: ["romantic","soft"], thumbnail: '/templates/previews/for-you.webp',
    demo: {
      heading: "Happy birthday, Mia.", label: "A birthday letter",
      intro: "For the person who makes a Tuesday feel like a holiday.",
      note: "With love, always", theme: { paper: '#f5dede', ink: '#6a293a' }, photo: photos.cake,
      birthday: {
        photos: [photos.coffee, photos.road],
        wishes: [
          { text: "Here’s to more mornings that turn into afternoons because we’re still talking.", from: "Sam" },
          { text: "Happy birthday, Mia! I’m bringing the cake next time.", from: "Jess" },
        ],
        closing: { heading: "Here’s to another year of you.", text: "With love, always", photo: photos.flowers },
      },
      sections: [
        { heading: "The best part", text: "You make room for the smallest things: the first coffee, the long walk home, the song we play twice." },
        { heading: "Your birthday wish", text: "This year, I hope you get long mornings, good books, and all the cake you can eat." },
      ],
    },
  },
  {
    slug: 'make-a-wish', title: 'Make a Wish', category: 'birthdays', layout: 'invitation',
    tags: ["playful","colorful"], thumbnail: '/templates/previews/make-a-wish.webp',
    demo: {
      heading: "Nina turns thirty!", label: "A birthday invitation",
      intro: "A Saturday with cake, loud music, and the people Nina loves.",
      note: "6 June · The upstairs room", theme: { paper: '#fae0a8', ink: '#733425' }, photo: photos.balloons,
      birthday: {
        photos: [photos.dinner, photos.cake],
        closing: { heading: "See you upstairs.", text: "Save some room for cake.", photo: photos.balloons },
      },
      sections: [
        { heading: "Come hungry", text: "We’ll order pizzas at seven and cut the cake once the candles are lit." },
        { heading: "Bring a song", text: "Pick one track for the birthday playlist. The more embarrassing, the better." },
      ],
    },
  },
  {
    slug: 'our-year', title: 'Our Year', category: 'anniversaries', layout: 'album',
    tags: ["cinematic","outdoors"], thumbnail: '/templates/previews/our-year.webp',
    demo: {
      heading: "A year of little things", label: "An anniversary album",
      anniversary: {
        names: 'Noa & Ellis', milestone: 'One year together',
        photos: [photos.road, photos.mountains, photos.coffee],
        littleThings: ['Coffee from the same dented flask', 'The window seat you always save me', 'One more song before we get out of the car'],
        next: 'Let’s go back to the lake in May and see if we can make it there before sunrise again.',
        signature: 'Noa',
      },
      intro: "Twelve months of early trains, late coffees, and the long way home.",
      note: "Year one · A photo diary", theme: { paper: '#e5e7dd', ink: '#2e463f' }, photo: photos.mountains,
      sections: [
        { heading: "The lake in May", text: "We left before sunrise and made coffee on the shore. You still remember how cold it was." },
        { heading: "The road home", text: "We took the long way and stopped wherever there was a view." },
      ],
    },
  },
  {
    slug: 'still-us', title: 'Still Us', category: 'anniversaries', layout: 'letter',
    tags: ["coastal","romantic"], thumbnail: '/templates/previews/still-us.webp',
    demo: {
      heading: "Here’s to us.", label: "An anniversary letter",
      anniversary: {
        names: 'Mara & Sam', milestone: 'Five years together', salutation: 'Dear Sam,',
        photos: [photos.ocean, photos.coffee, photos.road],
        littleThings: ['The mugs you pick out every morning', 'The crossword we finish over dinner', 'Your hand reaching for mine on the walk home'],
        next: 'Let’s go back to the coast in spring and leave a whole day free for walking.',
        signature: 'Mara',
      },
      intro: "Another year, and I’d still pick the seat next to yours.",
      note: "With all my love", theme: { paper: '#dce8ed', ink: '#203f53' }, photo: photos.ocean,
      sections: [
        { heading: "Our first place", text: "We spent the first night eating noodles on the floor. The chairs showed up a week later." },
        { heading: "The coast in spring", text: "We took our shoes off at the water and carried them all the way back to town." },
      ],
    },
  },
  {
    slug: 'side-by-side', title: 'Side by Side', category: 'friendship', layout: 'album',
    tags: ["outdoors","nostalgic"], thumbnail: '/templates/previews/side-by-side.webp',
    demo: {
      heading: "All the roads we took", label: "A friendship album",
      intro: "For the friend who always says yes to the scenic route.",
      note: "Summer in photographs", theme: { paper: '#f4e8ce', ink: '#533421' }, photo: photos.road,
      sections: [
        { heading: "The turnoff", text: "The hand-painted sign said the lookout was only a mile away. We stopped there for an hour.", photo: photos.mountains },
        { heading: "The last morning", text: "We packed the car before breakfast and saved the last slice of banana bread for the drive." },
      ],
    },
  },
  {
    slug: 'good-company', title: 'Good Company', category: 'friendship', layout: 'letter',
    tags: ["warm","personal"], thumbnail: '/templates/previews/good-company.webp',
    demo: {
      heading: "To my favorite friend", label: "A note for a friend",
      intro: "Thanks for saving me a seat, every single time.",
      note: "From the next chair over", theme: { paper: '#f4dfce', ink: '#633b28' }, photo: photos.coffee,
      sections: [
        { heading: "Our usual table", text: "We’ve done birthday breakfasts, bad-day breakfasts, and breakfasts that turned into lunch." },
        { heading: "Same time next week", text: "I’m ordering the usual. You can have the last bite." },
      ],
    },
  },
  {
    slug: 'the-long-table', title: 'The Long Table', category: 'gatherings', layout: 'invitation',
    tags: ["editorial","warm"], thumbnail: '/templates/previews/the-long-table.webp',
    demo: {
      heading: "Dinner at eight", label: "A dinner invitation",
      intro: "Pull up a chair for a November dinner with friends.",
      note: "7 November · The back room", theme: { paper: '#ead7c1', ink: '#452d25' }, photo: photos.dinner,
      sections: [
        { heading: "On the table", text: "There will be pasta, greens, and something chocolate for dessert." },
        { heading: "Before you come", text: "Come a little early if you’d like to help set the table. We have plenty of glasses." },
      ],
    },
  },
  {
    slug: 'a-day-out', title: 'A Day Out', category: 'gatherings', layout: 'invitation',
    tags: ["botanical","outdoors"], thumbnail: '/templates/previews/a-day-out.webp',
    demo: {
      heading: "Sunday in the woods", label: "An outdoor gathering",
      intro: "A slow walk through the trees and a picnic at the clearing.",
      note: "12 July · The south trail", theme: { paper: '#e5e8cf', ink: '#344b2c' }, photo: photos.forest,
      sections: [
        { heading: "Meet at ten", text: "We’ll meet at the south trail entrance and take the shaded path." },
        { heading: "Pack a picnic", text: "Bring lunch, water, and a layer for when we stop under the trees." },
      ],
    },
  },
  {
    slug: 'postcards', title: 'Postcards', category: 'travel', layout: 'album',
    tags: ["coastal","editorial"], thumbnail: '/templates/previews/postcards.webp',
    demo: {
      heading: "Notes from the coast", label: "A travel keepsake",
      intro: "Three days of tide charts and salt on the windows.",
      note: "An October travel diary", theme: { paper: '#e3e9e5', ink: '#25434a' }, photo: photos.ocean,
      sections: [
        { heading: "At the waterline", text: "The tide was coming in, so we took our shoes off and waited for the path to clear.", photo: photos.road },
        { heading: "On the way inland", text: "We stopped where the road opened up and watched the light go across the hills." },
      ],
    },
  },
  {
    slug: 'little-archive', title: 'Little Archive', category: 'travel', layout: 'album',
    tags: ["botanical","nostalgic","scrapbook"], thumbnail: '/templates/previews/little-archive.webp',
    demo: {
      heading: "A weekend away", label: "A travel scrapbook",
      intro: "Two days in the foothills, told through photos, ticket stubs, and a few notes.",
      note: "A weekend in April", theme: { paper: '#ece4ee', ink: '#50364a' }, photo: photos.flowers,
      sections: [
        { heading: "Saturday by the lake", text: "We followed the trail along the water and ate lunch on the dock.", photo: photos.forest },
        { heading: "Sunday on the train", text: "We tucked the tickets into the back of the notebook and watched the hills disappear." },
      ],
    },
  },
];
