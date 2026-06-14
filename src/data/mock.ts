export const siteConfig = {
  name: "Valor",
  tagline: "Modern essentials, quietly considered.",
  announcement: "Free shipping on orders over $150 — Spring Collection now live",
};

export const navLinks = [
  { label: "New Arrivals", href: "#new-arrivals" },
  { label: "Adults", href: "#adults" },
  { label: "Kids", href: "#kids" },
];

export const hero = {
  eyebrow: "Spring / Summer 2026",
  title: "The Valor Collection",
  subtitle:
    "Adults and Kids essentials — quietly considered pieces for the season ahead.",
  image: "/images/hero-landscape.jpg",
  imageAlt:
    "Adult model in neutral contemporary streetwear on an urban sidewalk",
  objectPosition: "center",
  cta: { label: "Shop New Arrivals", href: "#new-arrivals" },
  stats: [
    { value: "18", label: "Adult Styles" },
    { value: "15", label: "Kids Styles" },
    { value: "Free", label: "Shipping $150+" },
  ],
};

export const adultsCollection = {
  eyebrow: "Adults Collection",
  products: [
    {
      id: "adults-01",
      name: "Abstract Print Camp Shirt",
      price: 142,
      category: "adults" as const,
      image: "/images/adults/adults-01.jpg",
      imageAlt:
        "Black and white abstract print short-sleeve shirt with wide-leg trousers and platform shoes",
    },
    {
      id: "adults-02",
      name: "Taupe Ribbed Knit Polo",
      price: 78,
      category: "adults" as const,
      image: "/images/adults/adults-02.jpg",
      imageAlt: "Taupe ribbed knit short-sleeve polo with chest pocket on a hanger",
    },
    {
      id: "adults-03",
      name: "Slate Zip-Neck Polo",
      price: 85,
      category: "adults" as const,
      image: "/images/adults/adults-03.jpg",
      imageAlt: "Slate blue textured polo with silver zip neck and chest pocket",
    },
    {
      id: "adults-04",
      name: "Polka Dot Knit Co-ord",
      price: 198,
      category: "adults" as const,
      image: "/images/adults/adults-04.jpg",
      imageAlt:
        "Oversized grey and black polka-dot knit jacket with matching wide-leg trousers",
    },
    {
      id: "adults-05",
      name: "White Line Tracksuit",
      price: 128,
      category: "adults" as const,
      image: "/images/adults/adults-05.jpg",
      imageAlt: "White hoodie and sweatpants set with black side stripes",
    },
    {
      id: "adults-06",
      name: "Piped Street Tracksuit",
      price: 135,
      category: "adults" as const,
      image: "/images/adults/adults-06.jpg",
      imageAlt: "Black zip hoodie and sweatpants with white curved piping",
    },
    {
      id: "adults-07",
      name: "Brown Curved Piped Set",
      price: 145,
      category: "adults" as const,
      image: "/images/adults/adults-07.jpg",
      imageAlt: "Brown hoodie and sweatpants with white curved line details",
    },
    {
      id: "adults-08",
      name: "Red Smile Graphic Tee",
      price: 48,
      category: "adults" as const,
      image: "/images/adults/adults-08.jpg",
      imageAlt: "Red crew-neck tee with white smile and relax graphic text",
    },
    {
      id: "adults-09",
      name: "Stripe Logo Summer Set",
      price: 112,
      category: "adults" as const,
      image: "/images/adults/adults-09.jpg",
      imageAlt: "White tee and monogram shorts set with green and red stripes",
    },
    {
      id: "adults-10",
      name: "Typographic Knit Cardigan",
      price: 95,
      category: "adults" as const,
      image: "/images/adults/adults-10.jpg",
      imageAlt: "Charcoal cardigan with bold black typographic print",
    },
    {
      id: "adults-11",
      name: "Striped Mohair Cardigan",
      price: 168,
      category: "adults" as const,
      image: "/images/adults/adults-11.jpg",
      imageAlt:
        "Multi-stripe fuzzy cardigan with taupe tailored trousers and tan belt",
    },
    {
      id: "adults-12",
      name: "Orange Faux Leather Jacket",
      price: 155,
      category: "adults" as const,
      image: "/images/adults/adults-12.jpg",
      imageAlt: "Bright orange faux-leather trucker jacket with metal snaps",
    },
    {
      id: "adults-13",
      name: "Pink Cargo Street Set",
      price: 185,
      category: "adults" as const,
      image: "/images/adults/adults-13.jpg",
      imageAlt: "Charcoal hoodie and cargo pants with pink pocket accents",
    },
    {
      id: "adults-14",
      name: "Purple & Green Colorblock Set",
      price: 172,
      category: "adults" as const,
      image: "/images/adults/adults-14.jpg",
      imageAlt:
        "Purple knit vest and wide-leg trousers with lime-green polo and tote",
    },
    {
      id: "adults-15",
      name: "Chunky Knit Cardigan",
      price: 98,
      category: "adults" as const,
      image: "/images/adults/adults-15.jpg",
      imageAlt: "Oversized beige chunky knit cardigan on a stone wall",
    },
    {
      id: "adults-16",
      name: "Monogram Utility Jacket Set",
      price: 225,
      category: "adults" as const,
      image: "/images/adults/adults-16.jpg",
      imageAlt:
        "Grey utility jacket and trousers with tan monogram pocket panels",
    },
    {
      id: "adults-17",
      name: "Panel Tunic & Wide Trousers",
      price: 158,
      category: "adults" as const,
      image: "/images/adults/adults-17.jpg",
      imageAlt: "Black tunic with white shoulder panels and wide white trousers",
    },
    {
      id: "adults-18",
      name: "Green Abstract Co-ord Set",
      price: 138,
      category: "adults" as const,
      image: "/images/adults/adults-18.jpg",
      imageAlt:
        "Green abstract print shirt with matching bucket hat and forest green trousers",
    },
  ] satisfies Product[],
};

export const kidsCollection = {
  eyebrow: "Kids Collection",
  products: [
    {
      id: "kids-01",
      name: "Relaxed Sand Co-ord Set",
      price: 58,
      category: "kids" as const,
      image: "/images/kids/kids-01.jpg",
      imageAlt:
        "Beige oversized kids tee and wide-leg sweatpants with yellow logo detail",
    },
    {
      id: "kids-02",
      name: "White Eyelet Lace Set",
      price: 74,
      category: "kids" as const,
      image: "/images/kids/kids-02.jpg",
      imageAlt:
        "White eyelet lace short-sleeve shirt and matching trousers with white sneakers",
    },
    {
      id: "kids-03",
      name: "Terracotta Safari Set",
      price: 69,
      category: "kids" as const,
      image: "/images/kids/kids-03.jpg",
      imageAlt:
        "Terracotta button-down shirt and matching trousers with pleated chest pockets",
    },
    {
      id: "kids-04",
      name: "Navy Senator Set",
      price: 72,
      category: "kids" as const,
      image: "/images/kids/kids-04.jpg",
      imageAlt:
        "Navy zip-front shirt, tailored trousers, and loafers flat lay on mustard background",
    },
    {
      id: "kids-05",
      name: "Sand Color-Block Zip Polo",
      price: 48,
      category: "kids" as const,
      image: "/images/kids/kids-05.jpg",
      imageAlt:
        "Tan and white color-block half-zip polo on a wooden hanger",
    },
    {
      id: "kids-06",
      name: "Black & Mustard Co-ord Shorts",
      price: 54,
      category: "kids" as const,
      image: "/images/kids/kids-06.jpg",
      imageAlt:
        "Black quarter-zip polo with mustard shoulder stripes and matching side-stripe shorts",
    },
    {
      id: "kids-07",
      name: "Heritage Striped Knit Set",
      price: 78,
      category: "kids" as const,
      image: "/images/kids/kids-07.jpg",
      imageAlt:
        "Cream knit polo and shorts with navy and red racing stripes",
    },
    {
      id: "kids-08",
      name: "Emerald Peak Trainers",
      price: 85,
      category: "kids" as const,
      image: "/images/kids/kids-08.jpg",
      imageAlt:
        "Emerald green chunky sneakers with thick white rope laces",
    },
    {
      id: "kids-09",
      name: "Patent Lug-Sole Oxfords",
      price: 72,
      category: "kids" as const,
      image: "/images/kids/kids-09.jpg",
      imageAlt:
        "Black patent leather oxfords with turquoise piping and chunky lug sole",
    },
    {
      id: "kids-10",
      name: "Active Play Sport Mules",
      price: 68,
      category: "kids" as const,
      image: "/images/kids/kids-10.jpg",
      imageAlt:
        "Green and orange slip-on mesh sport mules with rope laces",
    },
    {
      id: "kids-11",
      name: "Tan Ribbed Cardigan Look",
      price: 82,
      category: "kids" as const,
      image: "/images/kids/kids-11.jpg",
      imageAlt:
        "Oversized tan ribbed cardigan layered over black tee with dark denim",
    },
    {
      id: "kids-12",
      name: "Heritage Varsity Cardigan",
      price: 88,
      category: "kids" as const,
      image: "/images/kids/kids-12.jpg",
      imageAlt:
        "Forest green varsity cardigan with tweed trousers on a vintage leather trunk",
    },
    {
      id: "kids-13",
      name: "Famous 32 Streetwear Set",
      price: 76,
      category: "kids" as const,
      image: "/images/kids/kids-13.jpg",
      imageAlt:
        "Green Famous 32 jersey with denim cargo shorts, beanie, and wheat boots",
    },
    {
      id: "kids-14",
      name: "Graphic Tee & Faded Shorts",
      price: 62,
      category: "kids" as const,
      image: "/images/kids/kids-14.jpg",
      imageAlt:
        "White graphic tee with yellow-fade denim shorts and lime chunky sneakers",
    },
    {
      id: "kids-15",
      name: "Fly High Jersey Set",
      price: 79,
      category: "kids" as const,
      image: "/images/kids/kids-15.jpg",
      imageAlt:
        "Green and white Fly High 24 jersey with distressed denim shorts",
    },
  ] satisfies Product[],
};

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  imageAlt: string;
  category: "adults" | "kids";
};

export const newArrivals: Product[] = [
  {
    id: "adult-1",
    name: "Cable Knit & Ribbed Trouser Set",
    price: 148,
    category: "adults",
    image: "/images/new-arrivals/adult-1.jpg?v=valor",
    imageAlt:
      "Forest green cable-knit sweater with orange ribbed wide-leg trousers and crossbody bag",
  },
  {
    id: "adult-2",
    name: "Oversized Logo Polo",
    price: 68,
    category: "adults",
    image: "/images/new-arrivals/adult-2.jpg?v=valor",
    imageAlt:
      "Chocolate brown oversized polo with white logo embroidery and pinstripe trousers",
  },
  {
    id: "adult-3",
    name: "Striped Street Polo & Jorts",
    price: 92,
    category: "adults",
    image: "/images/new-arrivals/adult-3.jpg?v=valor",
    imageAlt:
      "Green and navy striped long-sleeve polo with wide-leg denim jorts and green sneakers",
  },
  {
    id: "adult-4",
    name: "Cyan Graphic Two-Piece Set",
    price: 165,
    category: "adults",
    image: "/images/new-arrivals/adult-4.jpg?v=valor",
    imageAlt:
      "Sky-blue tunic and matching trousers with face graphic and gold zip ankle detail",
  },
  {
    id: "kids-1",
    name: "Relaxed Sand Co-ord Set",
    price: 58,
    category: "kids",
    image: "/images/kids/kids-01.jpg",
    imageAlt:
      "Beige oversized kids tee and wide-leg sweatpants with yellow logo detail",
  },
  {
    id: "kids-2",
    name: "White Eyelet Lace Set",
    price: 74,
    category: "kids",
    image: "/images/kids/kids-02.jpg",
    imageAlt:
      "White eyelet lace short-sleeve shirt and matching trousers with white sneakers",
  },
  {
    id: "kids-3",
    name: "Terracotta Safari Set",
    price: 69,
    category: "kids",
    image: "/images/kids/kids-03.jpg",
    imageAlt:
      "Terracotta button-down shirt and matching trousers with pleated chest pockets",
  },
  {
    id: "kids-4",
    name: "Navy Senator Set",
    price: 72,
    category: "kids",
    image: "/images/kids/kids-04.jpg",
    imageAlt:
      "Navy zip-front shirt, tailored trousers, and loafers flat lay on mustard background",
  },
];

export const footerLinks = {
  shop: [
    { label: "New Arrivals", href: "#new-arrivals" },
    { label: "Adults", href: "#adults" },
    { label: "Kids", href: "#kids" },
  ],
  company: [
    { label: "About Valor", href: "#" },
    { label: "Sustainability", href: "#" },
    { label: "Contact", href: "#" },
  ],
  legal: [
    { label: "Shipping", href: "#" },
    { label: "Returns", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Account", href: "/account" },
  ],
};
