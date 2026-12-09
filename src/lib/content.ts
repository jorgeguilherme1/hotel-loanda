import type { Localized } from "./types";

export const hotel = {
  name: "Hotel Loanda",
  legalName: "Loanda Hotel",
  founded: 1972,
  reopened: 2009,
  rooms: 40,
  category: 3,
  checkIn: "14:00",
  checkOut: "12:00",
  address: "Rua Joaquim Kapango nº 83, Luanda, Angola",
  shortAddress: "Largo da Sagrada Família, Luanda",
  phones: ["+244 926 797 220", "+244 922 907 733"],
  phoneLinks: ["+244926797220", "+244922907733"],
  emails: {
    booking: "booking@loandahotel.ao",
    info: "info@loandahotel.ao",
    reception: "recepcao@loandahotel.ao",
  },
  whatsapp: "244926797220",
  socials: {
    facebook: "https://facebook.com/Loandahotel",
    instagram: "https://www.instagram.com/hotel_loanda",
    x: "https://x.com/HotelLoanda",
    tiktok: "https://www.tiktok.com/@loanda.hotel",
  },
  maps:
    "https://www.google.com/maps/search/?api=1&query=Rua+Joaquim+Kapango+83%2C+Ingombota%2C+Luanda%2C+Angola",
} as const;

export type Room = {
  slug: string;
  name: Localized;
  /** Short line for the room card; the full description is in the detail modal. */
  summary: Localized;
  description: Localized;
  price: number;
  weekdaySingle?: number;
  weekdayDouble?: number;
  weekendSingle?: number;
  weekendDouble?: number;
  extraBed?: number;
  usd?: {
    weekdaySingle?: string;
    weekdayDouble?: string;
    weekendSingle?: string;
    weekendDouble?: string;
    extraBed?: string;
  };
  size: string;
  adults: number;
  children: number;
  bed?: Localized;
  layout?: Localized;
  images: string[];
};

export const rooms: Room[] = [
  {
    slug: "single-room",
    name: { pt: "Quarto Individual", en: "Single Room" },
    summary: {
      pt: "Acolhedor e bem equipado, ideal para quem viaja sozinho.",
      en: "Cozy and well equipped, ideal for solo travellers.",
    },
    description: {
      pt: "Um quarto acolhedor e bem equipado, com tudo o que precisa para uma estadia confortável.",
      en: "A cozy and well-appointed room with everything you need for a comfortable stay.",
    },
    price: 89772.08,
    weekdaySingle: 89772.08,
    weekendSingle: 80794.87,
    usd: {
      weekdaySingle: "$92,26",
      weekendSingle: "$83,03",
    },
    size: "10,59 m²",
    adults: 1,
    children: 1,
    bed: { pt: "1 cama individual", en: "1 single bed" },
    images: ["/images/room-single-1.webp", "/images/room-single-2.webp"],
  },
  {
    slug: "twin-room",
    name: { pt: "Quarto Twin", en: "Twin Room" },
    summary: {
      pt: "Espaçoso, com mobiliário moderno e tudo o que precisa para relaxar.",
      en: "Spacious, with modern furnishings and everything you need to unwind.",
    },
    description: {
      pt: "Um quarto espaçoso, com cama queen size, mobiliário moderno e comodidades essenciais para uma estadia relaxante.",
      en: "A spacious room with a queen size bed, modern furnishings and the essentials for a relaxing stay.",
    },
    price: 204300,
    weekdaySingle: 138470,
    weekdayDouble: 204300,
    weekendSingle: 124623,
    weekendDouble: 183870,
    extraBed: 30000,
    usd: {
      weekdaySingle: "$142,31",
      weekdayDouble: "$209,96",
      weekendSingle: "$128,08",
      weekendDouble: "$188,97",
      extraBed: "$30,83",
    },
    size: "18,53 m²",
    adults: 2,
    children: 1,
    bed: { pt: "1 cama queen size", en: "1 queen size bed" },
    images: ["/images/room-twin.webp"],
  },
  {
    slug: "double-room",
    name: { pt: "Quarto Duplo", en: "Double Room" },
    summary: {
      pt: "Confortável, com mobiliário moderno e área de trabalho privativa.",
      en: "Comfortable, with modern furnishings and a private workspace.",
    },
    description: {
      pt: "Um quarto confortável e bem equipado, com duas camas individuais, mobiliário moderno, uma área de trabalho privativa e tudo o que é necessário para uma estadia relaxante.",
      en: "A comfortable and well-appointed room featuring two single beds, modern furnishings, a private workspace and all the essentials for a relaxing stay.",
    },
    price: 177110.45,
    weekdaySingle: 111580.84,
    weekdayDouble: 177110.45,
    weekendSingle: 100422.76,
    weekendDouble: 159399.41,
    extraBed: 30000,
    usd: {
      weekdaySingle: "$114,67",
      weekdayDouble: "$182,02",
      weekendSingle: "$103,21",
      weekendDouble: "$163,82",
      extraBed: "$30,83",
    },
    size: "18,53 m²",
    adults: 2,
    children: 2,
    bed: { pt: "2 camas individuais", en: "2 single beds" },
    images: ["/images/room-double.webp"],
  },
  {
    slug: "suite",
    name: { pt: "Suite", en: "Suite" },
    summary: {
      pt: "O nosso alojamento mais requintado, com espaço e privacidade.",
      en: "Our most refined accommodation, with space and privacy.",
    },
    description: {
      pt: "A opção de alojamento mais requintada do hotel, com um quarto principal, uma elegante sala de estar privada e uma casa de banho confortável.",
      en: "The hotel's finest accommodation, offering a master bedroom, an elegant private living room and a comfortable bathroom.",
    },
    price: 270415.8,
    weekdaySingle: 180277.2,
    weekdayDouble: 270415.8,
    weekendSingle: 162249.48,
    weekendDouble: 243374.22,
    extraBed: 30000,
    usd: {
      weekdaySingle: "$185,27",
      weekdayDouble: "$277,91",
      weekendSingle: "$166,75",
      weekendDouble: "$250,12",
      extraBed: "$30,83",
    },
    size: "18,53 m²",
    adults: 2,
    children: 1,
    bed: { pt: "1 cama king size", en: "1 king size bed" },
    layout: {
      pt: "Quarto principal + sala privada",
      en: "Master bedroom + private living room",
    },
    images: [
      "/images/room-suite-2.webp",
      "/images/room-suite-1.webp",
      "/images/suite-living-1.webp",
      "/images/suite-living-2.webp",
    ],
  },
  {
    slug: "bridal-suite",
    name: { pt: "Suite Nupcial", en: "Bridal Suite" },
    summary: {
      pt: "Pensada para celebrar a dois, com todo o requinte e privacidade.",
      en: "Designed for couples to celebrate, with refinement and privacy.",
    },
    description: {
      pt: "A Suite Nupcial do hotel, com quarto principal, elegante sala de estar privativa e casa de banho confortável.",
      en: "The hotel's bridal suite, with a master bedroom, an elegant private living room and a comfortable bathroom.",
    },
    price: 438584.68,
    weekdayDouble: 438584.68,
    weekendDouble: 438584.68,
    usd: {
      weekdayDouble: "$450,74",
      weekendDouble: "$450,74",
    },
    size: "18,53 m²",
    adults: 2,
    children: 1,
    bed: { pt: "1 cama queen size", en: "1 queen size bed" },
    images: ["/images/room-bridal-decorated.webp"],
  },
];

export type Experience = {
  slug: string;
  index: string;
  kicker: Localized;
  name: Localized;
  title: Localized;
  description: Localized;
  image: string;
  align: "left" | "right";
};

export const experiences: Experience[] = [
  {
    slug: "restaurant",
    index: "01",
    kicker: { pt: "Gastronomia", en: "Dining" },
    name: { pt: "Restaurante 1576", en: "Restaurante 1576" },
    title: {
      pt: "Cozinha de excelência com vista sobre Luanda",
      en: "Fine dining with a view over Luanda",
    },
    description: {
      pt: "No nosso restaurante panorâmico, a gastronomia encontra a paisagem da cidade. Um espaço pensado para refeições memoráveis, do pequeno-almoço ao jantar.",
      en: "In our panoramic restaurant, gastronomy meets the cityscape — a setting designed for memorable meals, from breakfast to dinner.",
    },
    image: "/images/restaurant.webp",
    align: "left",
  },
  {
    slug: "snack-bar",
    index: "02",
    kicker: { pt: "Bar & Petiscos", en: "Bar & Bites" },
    name: { pt: "Snack Bar", en: "Snack Bar" },
    title: {
      pt: "Sabores informais, momentos sem pressa",
      en: "Unhurried moments, casual flavours",
    },
    description: {
      pt: "Petiscos e bebidas num ambiente descontraído, perfeito para um intervalo entre compromissos ou um fim de tarde tranquilo.",
      en: "Snacks and drinks in a relaxed setting — perfect for a break between engagements or a quiet evening.",
    },
    image: "/images/snack-bar.webp",
    align: "right",
  },
  {
    slug: "events",
    index: "03",
    kicker: { pt: "Eventos", en: "Events" },
    name: { pt: "Sala de Eventos", en: "Event Hall" },
    title: {
      pt: "O palco para as suas ocasiões",
      en: "A stage for your occasions",
    },
    description: {
      pt: "Palestras, espetáculos musicais e conferências num espaço versátil, com o apoio atento da nossa equipa.",
      en: "Lectures, live music and conferences in a versatile space, supported by our attentive team.",
    },
    image: "/images/events-room.webp",
    align: "left",
  },
  {
    slug: "heritage",
    index: "04",
    kicker: { pt: "Arte & Património", en: "Art & Heritage" },
    name: { pt: "A herança de Luanda", en: "The heritage of Luanda" },
    title: {
      pt: "A dois passos da história",
      en: "Steps from history",
    },
    description: {
      pt: "Junto à Igreja da Sagrada Família, património histórico e cultural nacional, o hotel respira a herança de Luanda — dentro e fora de portas.",
      en: "Beside the Sagrada Família Church, a national historical and cultural heritage site, the hotel breathes Luanda's heritage — inside and out.",
    },
    image: "/images/sculpture.webp",
    align: "right",
  },
];

export type Service = {
  key: string;
  name: Localized;
  description: Localized;
};

export const services: Service[] = [
  {
    key: "wifi",
    name: { pt: "Wi-Fi gratuito", en: "Free Wi-Fi" },
    description: {
      pt: "Internet de alta velocidade em todo o hotel",
      en: "High-speed internet throughout the property",
    },
  },
  {
    key: "events",
    name: { pt: "Sala de eventos", en: "Event hall" },
    description: {
      pt: "Palestras, espetáculos musicais e conferências",
      en: "Lectures, live music and conferences",
    },
  },
  {
    key: "dining",
    name: { pt: "Alta gastronomia", en: "Fine dining" },
    description: {
      pt: "Cozinha de excelência no nosso restaurante",
      en: "World-class cuisine at our restaurant",
    },
  },
  {
    key: "snack",
    name: { pt: "Snack-bar", en: "Snack bar" },
    description: { pt: "Petiscos e bebidas", en: "Snacks and drinks" },
  },
  {
    key: "valet",
    name: { pt: "Estacionamento com manobrista", en: "Valet parking" },
    description: {
      pt: "Serviço de estacionamento gratuito",
      en: "Complimentary parking service",
    },
  },
  {
    key: "transfer",
    name: { pt: "Transfer do aeroporto", en: "Airport transfer" },
    description: {
      pt: "Serviço de recolha de luxo no aeroporto",
      en: "Luxury airport pickup service",
    },
  },
  {
    key: "concierge",
    name: { pt: "Serviço 24 horas", en: "24/7 service" },
    description: {
      pt: "Serviço de concierge disponível 24 horas por dia",
      en: "Round-the-clock concierge assistance",
    },
  },
];

export type GalleryItem = {
  src: string;
  alt: Localized;
  caption: Localized;
  aspect: string;
};

export const gallery: GalleryItem[] = [
  {
    src: "/images/exterior-full.webp",
    alt: {
      pt: "Fachada do Hotel Loanda em Luanda",
      en: "Facade of Hotel Loanda in Luanda",
    },
    caption: { pt: "A fachada", en: "The facade" },
    aspect: "aspect-[4/5]",
  },
  {
    src: "/images/reception.webp",
    alt: {
      pt: "Recepção do Hotel Loanda",
      en: "Reception at Hotel Loanda",
    },
    caption: { pt: "Recepção", en: "Reception" },
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/restaurant.webp",
    alt: {
      pt: "Restaurante panorâmico do Hotel Loanda",
      en: "Panoramic restaurant at Hotel Loanda",
    },
    caption: { pt: "Restaurante 1576", en: "Restaurante 1576" },
    aspect: "aspect-[3/2]",
  },
  {
    src: "/images/room-suite-2.webp",
    alt: { pt: "Suite do Hotel Loanda", en: "Suite at Hotel Loanda" },
    caption: { pt: "Suite", en: "Suite" },
    aspect: "aspect-[4/5]",
  },
  {
    src: "/images/snack-bar.webp",
    alt: {
      pt: "Snack Bar do Hotel Loanda",
      en: "Snack Bar at Hotel Loanda",
    },
    caption: { pt: "Snack Bar", en: "Snack Bar" },
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/lounge.webp",
    alt: {
      pt: "Lounge de espera do Hotel Loanda",
      en: "Waiting lounge at Hotel Loanda",
    },
    caption: { pt: "Lounge de espera", en: "Waiting lounge" },
    aspect: "aspect-[3/2]",
  },
  {
    src: "/images/sculpture.webp",
    alt: {
      pt: "Escultura em madeira no Hotel Loanda",
      en: "Wooden sculpture at Hotel Loanda",
    },
    caption: { pt: "Arte & património", en: "Art & heritage" },
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/room-bridal-decorated.webp",
    alt: {
      pt: "Suite Nupcial do Hotel Loanda decorada com rosas e velas",
      en: "Bridal Suite at Hotel Loanda decorated with roses and candles",
    },
    caption: { pt: "Suite Nupcial", en: "Bridal Suite" },
    aspect: "aspect-[4/5]",
  },
  {
    src: "/images/suite-living-1.webp",
    alt: {
      pt: "Sala privada da Suite do Hotel Loanda",
      en: "Private living room of the Suite at Hotel Loanda",
    },
    caption: { pt: "Sala privada", en: "Private living room" },
    aspect: "aspect-[3/2]",
  },
  {
    src: "/images/room-double.webp",
    alt: {
      pt: "Quarto Duplo do Hotel Loanda",
      en: "Double Room at Hotel Loanda",
    },
    caption: { pt: "Quarto Duplo", en: "Double Room" },
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/hero-exterior.webp",
    alt: {
      pt: "Entrada principal do Hotel Loanda",
      en: "Main entrance of Hotel Loanda",
    },
    caption: { pt: "Entrada principal", en: "Main entrance" },
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/room-single-2.webp",
    alt: {
      pt: "Quarto Individual do Hotel Loanda",
      en: "Single Room at Hotel Loanda",
    },
    caption: { pt: "Quarto Individual", en: "Single Room" },
    aspect: "aspect-[4/5]",
  },
];

export type Testimonial = {
  handle: string;
  quote: Localized;
};

export const testimonials: Testimonial[] = [
  {
    handle: "lubanzadiamatoss",
    quote: {
      pt: "Foi maravilhoso, obrigada pela experiência.",
      en: "It was wonderful — thank you for the experience.",
    },
  },
  {
    handle: "silvionascimento0",
    quote: { pt: "❤️🔥🔥", en: "❤️🔥🔥" },
  },
  {
    handle: "joseesreis",
    quote: {
      pt: "Excelente, repito Excelente 👏🔥",
      en: "Excellent — I'll say it again, excellent 👏🔥",
    },
  },
];
