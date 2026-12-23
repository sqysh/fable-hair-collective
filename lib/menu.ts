// The menu, shared by the home page's Chapter I and the Services page

// The salon's GlossGenius services and prices (checked 2026-12-21), with each stylist's copy of
// the same service merged and the time-based variants grouped. Where the stylists charge
// differently, or the price depends on your hair, it's the lowest, as "from"
export const departments: {
  title: string;
  dek: string;
  services: [name: string, price: string][];
}[] = [
  {
    title: "The Cut",
    dek: "For every length and every texture, finished the way you'll actually wear it.",
    services: [
      ["New Client Haircut", "from $126"],
      ["Haircut with Blowdry", "from $101"],
      ["Haircut, no Blowdry", "from $75"],
      ["30-Minute Cut", "$50"],
      ["Bang Trim & Neck Clean-up", "from $25"],
    ],
  },
  {
    title: "Curls",
    dek: "Wavy, curly and coily hair, cut and cared for as it is, with a routine to take home.",
    services: [
      ["Curly Transformation Cut + Style", "$130"],
      ["Curly Maintenance Cut + Style", "$90"],
    ],
  },
  {
    title: "Color",
    dek: "From a soft gloss to a full highlight, planned around your skin tone and your routine.",
    services: [
      ["Lived-in Color", "from $295"],
      ["Full Highlight, Cut + Gloss", "from $345"],
      ["Partial Foil", "from $245"],
      ["Mini Highlight", "from $195"],
      ["All-Over Color", "from $185"],
      ["Root Color & Grey Coverage", "from $95"],
      ["Shine Gloss", "from $150"],
      ["Color All-Inclusive, booked by time", "from $144"],
      ["Creative & Corrective Color", "from $395"],
    ],
  },
  {
    title: "Styling & Care",
    dek: "Blowouts, smoothing and treatments to keep your hair at its best between visits.",
    services: [
      ["Wash & Blowdry", "from $76"],
      ["Blowdry with Iron Work", "$105"],
      ["Smoothing Treatment", "$350"],
      ["Deep Conditioning, Repair or Scalp Detox add-on", "$25"],
    ],
  },
];

// This season's specials on the booking page; set to an empty list when they come down
export const seasonal: {
  name: string;
  services: [name: string, price: string][];
} = {
  name: "Winter menu",
  services: [
    ["Mulled Wine", "from $345"],
    ["Teddy Bear Bronde", "from $345"],
    ["Limitless Copper", "from $345"],
    ["Beat the Winter Blues", "$100"],
  ],
};
