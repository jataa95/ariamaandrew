export const instagram = "okeoghene_ariama";

export type View = { src: string; w: number; h: number; alt: string };

export type Work = {
  slug: string;
  title: string;
  medium: string;
  /** Width and height in cm, when the artist has given them. */
  size?: [number, number];
  year: number;
  /** Light the painting throws on the wall around it, taken from its ground. */
  glow: string;
  /** Room colour on the opening screen: the painting's ground, deep enough for white type. */
  ground: string;
  /** How far across the painting to centre the tall crop on the opening screen, in %. */
  focus?: number;
  /** The artist's own caption. */
  note?: string;
  views: View[];
};

const view = (name: string, w: number, h: number, alt: string): View => ({
  src: `/works/${name}.webp`,
  w,
  h,
  alt,
});

export const works: Work[] = [
  {
    slug: "vine",
    title: "Vine (The Woman in Blue)",
    medium: "Acrylic on canvas",
    size: [107, 138],
    year: 2026,
    glow: "#2a14ff",
    ground: "#170ca6",
    views: [
      view("vine", 829, 1083, "A tall woman in a wide-brimmed hat and long blue gown holds three red roses against a deep blue ground"),
      view("vine-2", 1080, 1335, "The woman in blue from the waist up, with hat, pearl pendant and roses"),
      view("vine-3", 1080, 1335, "Close view of her face under the brim of the hat"),
      view("vine-4", 1080, 1335, "Close view of her hands and the red roses"),
    ],
  },
  {
    slug: "united-in-spirit",
    title: "United in Spirit, Bound by Love",
    medium: "Acrylic on canvas",
    size: [92, 120],
    year: 2026,
    glow: "#d9402f",
    ground: "#8f1b17",
    views: [
      view("united-in-spirit", 817, 1080, "Four women in orange dresses and sheer dotted capes lean together against a red ground, one with an arm raised"),
      view("united-in-spirit-2", 1080, 1307, "Close view of the woman on the left and her sheer cape with green dots"),
      view("united-in-spirit-3", 1080, 1308, "Close view of three of the women"),
      view("united-in-spirit-4", 1080, 1307, "Close view of the central figure's cape and hand"),
      view("united-in-spirit-5", 1080, 1308, "The canvas taped to a green wall in the studio"),
    ],
  },
  {
    slug: "dream-alive",
    title: "Dream Alive",
    medium: "Acrylic on canvas",
    size: [82, 92],
    year: 2026,
    glow: "#0b57c9",
    ground: "#063c7c",
    note: "Dreaming is the spark that ignites our potential. To “dream alive” means turning those aspirations into actions, setting goals, and consistently working towards them. It's about believing in your dreams and actively pursuing them, fostering growth and inspiring others along the way.",
    views: [
      view("dream-alive", 791, 874, "A figure in a cream knitted hat and large green coat, with three red roses in the pocket, on a dark blue ground"),
      view("dream-alive-2", 1080, 1164, "Close view of the face under the cream knitted hat"),
      view("dream-alive-3", 1080, 1164, "The figure from the chest up, with blue shirt and dark tie"),
      view("dream-alive-4", 1080, 1164, "The artist, arms folded, in front of the unstretched canvas"),
      view("dream-alive-5", 1080, 1165, "The painting shown in a pale wood frame"),
    ],
  },
  {
    slug: "regal-stillness",
    title: "Regal Stillness",
    medium: "Acrylic on canvas",
    size: [70, 70],
    year: 2026,
    glow: "#8b55f5",
    ground: "#5229ad",
    focus: 22,
    views: [
      view("regal-stillness", 841, 849, "A seated figure in a pink jacket and black trousers beside a bowl of green fruit, against violet"),
      view("regal-stillness-2", 1080, 1080, "Close view of the face, silver cross and pink lapels"),
      view("regal-stillness-3", 1080, 1080, "Close view of the hands and the bowl of fruit"),
      view("regal-stillness-4", 1080, 1080, "The whole unstretched canvas, with its raw white border"),
    ],
  },
  {
    slug: "faith",
    title: "Faith",
    medium: "Acrylic on canvas",
    size: [72, 72],
    year: 2026,
    glow: "#c98f86",
    ground: "#6d4a42",
    focus: 52,
    note: "When the unusual becomes a normal thing, then there's a default. There are so many lessons you must be willing to learn in this life. But I will advise you to keep peace and love on your top lists. We mustn't agree on some things based on individual differences, but then again, be benevolent not only to others but to yourself.",
    views: [
      view("faith", 815, 756, "A woman in a red headscarf and gold hoop looks down, her violet and red robe marked with white blossoms"),
      view("faith-2", 1080, 1022, "Close view of her face, red headscarf and gold hoop earring"),
      view("faith-3", 1080, 1021, "The canvas before stretching, with paint marks along its lower edge"),
    ],
  },
  {
    slug: "the-psalmist",
    title: "The Psalmist",
    medium: "Acrylic on canvas",
    size: [68, 111],
    year: 2026,
    glow: "#5a57b8",
    ground: "#36356f",
    focus: 45,
    note: "“One thing I ask from the Lord, this only do I seek: that I may dwell in the house of the Lord all the days of my life, to gaze on the beauty of the Lord and to seek him in his temple.” Psalm 27:4",
    views: [
      view("the-psalmist", 876, 1309, "A woman in red plays the cello on a pale sofa, a violet book titled The Psalmist beside her"),
      view("the-psalmist-2", 1080, 1440, "Close view of her face and hand on the neck of the cello"),
      view("the-psalmist-3", 1080, 1440, "Close view of the violet book on the sofa"),
    ],
  },
  {
    slug: "eseoghene",
    title: "Eseoghene (God's gift)",
    medium: "Acrylic on canvas",
    size: [60, 107],
    year: 2026,
    glow: "#7a4dff",
    ground: "#4a29ab",
    focus: 50,
    views: [
      view("eseoghene", 702, 1278, "A standing figure in a dark red cap, grey top and black trousers patterned with red tulips holds a yellow rosary"),
      view("eseoghene-2", 1080, 1440, "Close view of the face and dark red cap"),
      view("eseoghene-3", 1080, 1440, "Close view of the hand, rosary and tulips"),
    ],
  },
  {
    slug: "letter-to-myself",
    title: "Letter to Myself",
    medium: "Acrylic on canvas",
    size: [69, 84],
    year: 2026,
    glow: "#a3921c",
    ground: "#3d3810",
    focus: 62,
    views: [
      view("letter-to-myself", 842, 910, "A person writes in an open book by the light of a glowing yellow lamp"),
      view("letter-to-myself-2", 1080, 1148, "Close view of the lamp and the lit side of the figure"),
      view("letter-to-myself-3", 1080, 1148, "Close view of the hand and pen, with yellow light across the folds"),
      view("letter-to-myself-4", 1080, 1148, "Close view of the open pages"),
    ],
  },
  {
    slug: "regal-stillness-ii",
    title: "Regal Stillness ii",
    medium: "Acrylic on canvas",
    size: [107, 92],
    year: 2026,
    glow: "#a764ea",
    ground: "#673a9b",
    focus: 78,
    views: [
      view("regal-stillness-ii", 835, 719, "A figure in a white top hat and orange jacket sits cross-legged in a blue chair, holding a staff, against lilac"),
      view("regal-stillness-ii-2", 1080, 964, "Close view of the face and white top hat"),
      view("regal-stillness-ii-3", 1080, 965, "The painting seen at an angle"),
      view("regal-stillness-ii-4", 1080, 964, "The painting in progress, half its ground still ochre, with the artist at work in front"),
    ],
  },
  {
    slug: "ochuko",
    title: "Ochuko",
    medium: "Acrylic on paper",
    year: 2026,
    glow: "#6a63c4",
    ground: "#3c3966",
    views: [
      view("ochuko", 881, 1020, "Portrait of a woman with a vast dark afro, pink lips and a red top against violet"),
      view("ochuko-2", 1080, 1080, "Close view of her face, lit warmly"),
      view("ochuko-3", 1080, 1080, "Close view of her face and the edge of the paper"),
    ],
  },
];

export const details = (w: Work) =>
  [w.medium, w.size && `${w.size[0]} × ${w.size[1]} cm`, w.year].filter(Boolean).join(", ");
