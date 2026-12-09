"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Lang } from "./types";

const pt = {
  nav: {
    home: "Início",
    hotel: "O Hotel",
    rooms: "Alojamento",
    experiences: "Experiências",
    gallery: "Galeria",
    contact: "Contacto",
  },
  common: {
    book: "Reservar",
    bookNow: "Reservar agora",
    viewDetails: "Ver detalhes",
    from: "a partir de",
    perNight: "por noite",
    close: "Fechar",
    backToTop: "Voltar ao topo",
    adults: "adultos",
    adult: "adulto",
    children: "crianças",
    child: "criança",
    size: "Área",
    guests: "Hóspedes",
    bed: "Cama",
    layout: "Tipologia",
    amenities: "Comodidades do hotel",
    gallery: "Galeria",
    menu: "Menu",
    language: "Idioma",
    toggleTheme: "Alternar tema",
    scroll: "Deslize",
    openMaps: "Abrir no Google Maps",
    call: "Ligar",
    whatsapp: "WhatsApp",
    email: "Email",
    seeGallery: "Ver galeria",
    reserveThis: "Reservar este quarto",
    night: "noite",
    nights: "noites",
    logoAlt: "Hotel Loanda",
  },
  welcome: {
    title: "Bem-vindo ao Hotel Loanda",
    subtitle: "A preparar a sua experiência",
    loading: "A carregar",
  },
  hero: {
    eyebrow: "Luanda · Angola",
    titleA: "A arte de receber",
    titleB: "no coração de Luanda",
    description:
      "No centro histórico de Luanda, o Hotel Loanda une a elegância intemporal ao conforto contemporâneo — a sua casa longe de casa desde 1972.",
    explore: "Descobrir os quartos",
    rail: "Desde 1972",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guestsLabel: "Hóspedes",
    availability: "Ver disponibilidade",
    scroll: "Deslize para descobrir",
    imageAlt: "Fachada do Hotel Loanda ao entardecer",
  },
  about: {
    eyebrow: "O Hotel",
    titleA: "Uma tradição de",
    titleB: "hospitalidade em Luanda",
    p1: "Aberto em 1972 no coração de Luanda, o Hotel Loanda é um dos endereços mais queridos da cidade. A dois passos da Igreja da Sagrada Família, combina a arquitetura de uma época com o conforto de hoje.",
    p2: "Totalmente reestruturado em 2009, o hotel oferece 40 quartos, um restaurante panorâmico, snack bar e uma sala de eventos versátil — tudo pensado para o receber.",
    p3: "Aqui, cada detalhe é cuidado para que a sua estadia seja memorável: da cozinha de excelência ao serviço atento, disponível a qualquer hora.",
    cta: "Descobrir as experiências",
    imageAlt: "Recepção do Hotel Loanda",
    secondaryAlt: "Escultura em madeira no Hotel Loanda",
    caption: "Largo da Sagrada Família",
    statRooms: "Quartos",
    statFounded: "Fundado",
    statReopened: "Reaberto",
    statCategory: "Categoria",
    statCategoryValue: "3 estrelas",
  },
  rooms: {
    eyebrow: "Alojamento",
    titleA: "Quartos",
    titleB: "& Suites",
    subtitle:
      "Quartos e suites pensados para o seu descanso, com o conforto e a atenção ao detalhe que definem o Hotel Loanda.",
    note: "Tarifas válidas até 31 de março de 2026 · IVA de 14% adicional.",
    detailTitle: "Detalhes do quarto",
    rateLabel: "Preço",
    rateNote: "por noite, sujeito a disponibilidade",
    weekdayRates: "Segunda a sexta",
    weekendRates: "Fim de semana",
    individual: "Ocupação individual",
    double: "Ocupação dupla",
    extraBed: "Cama extra",
    vatNote: "Todos os preços estão sujeitos a IVA de 14%",
    validity: "Tabela válida até 31 de março de 2026",
    guarantee: "Taxa de garantia da reserva: 10%",
    galleryLabel: "Galeria do quarto",
  },
  experiences: {
    eyebrow: "Experiências",
    titleA: "Momentos",
    titleB: "a recordar",
    subtitle:
      "Da mesa à celebração, cada experiência no Hotel Loanda é desenhada para ficar na memória.",
    servicesTitle: "Serviços & comodidades",
    servicesSubtitle:
      "Tudo o que precisa para uma estadia tranquila, com o serviço atento da nossa equipa.",
    quote: "Uma tradição de hospitalidade em Luanda.",
    quoteSub: "Largo da Sagrada Família",
  },
  gallery: {
    eyebrow: "Galeria",
    titleA: "Momentos",
    titleB: "captados",
    subtitle:
      "Uma visão do hotel, dos seus espaços e da atmosfera que o torna único.",
    hint: "Clique para ampliar",
  },
  testimonials: {
    eyebrow: "Testemunhos",
    titleA: "O que dizem",
    titleB: "os nossos hóspedes",
    subtitle: "Mensagens de quem já viveu a experiência Loanda.",
    guestLabel: "Hóspede no Instagram",
  },
  contact: {
    eyebrow: "Contacto",
    titleA: "Onde nos",
    titleB: "encontra",
    subtitle:
      "No centro de Luanda, a poucos passos da Igreja da Sagrada Família. Será um prazer recebê-lo.",
    addressLabel: "Morada",
    phoneLabel: "Telefone",
    emailLabel: "Email",
    hoursLabel: "Check-in / Check-out",
    hoursValue: "Check-in 14:00 · Check-out 12:00",
    cta: "Preparar pedido de reserva",
    follow: "Siga-nos",
    mapTitle: "Mapa do Hotel Loanda em Luanda",
  },
  footer: {
    tagline:
      "Uma tradição de hospitalidade no coração de Luanda, desde 1972.",
    explore: "Explorar",
    contactTitle: "Contacto",
    visitTitle: "Visita",
    rights: "Todos os direitos reservados.",
    note: "Preços em kwanzas (AOA), sujeitos a disponibilidade.",
  },
  booking: {
    title: "Reserve a sua estadia",
    subtitle:
      "Preencha os detalhes e prepare o seu pedido. A nossa equipa confirmará a disponibilidade consigo.",
    checkIn: "Check-in",
    checkOut: "Check-out",
    adults: "Adultos",
    children: "Crianças",
    nights: "Noites",
    room: "Categoria de quarto",
    anyRoom: "Qualquer categoria",
    name: "Nome completo",
    namePlaceholder: "O seu nome",
    email: "Email",
    emailPlaceholder: "o.seu@email.com",
    phone: "Telefone",
    phonePlaceholder: "+244 ...",
    message: "Mensagem (opcional)",
    messagePlaceholder: "Pedidos especiais, hora de chegada...",
    submit: "Preparar pedido",
    disclaimer:
      "Este é um pedido de reserva, não uma confirmação. A nossa equipa confirmará a disponibilidade por email ou telefone.",
    successTitle: "Pedido preparado",
    successText:
      "Conclua o envio através do email ou WhatsApp para que a nossa equipa possa confirmar a sua reserva.",
    openEmail: "Abrir email",
    sendWhatsapp: "Enviar por WhatsApp",
    summary: "Resumo do pedido",
    back: "Voltar",
    required: "Obrigatório",
    emailSubject: "Pedido de reserva — Hotel Loanda",
  },
  validation: {
    required: "Este campo é obrigatório.",
    dateOrder: "O check-out deve ser posterior ao check-in.",
    datePast: "A data de check-in não pode estar no passado.",
    name: "Indique o seu nome completo.",
    email: "Indique um email válido.",
    guests: "Selecione pelo menos um adulto.",
  },
  aria: {
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    openBooking: "Abrir reserva",
    closeBooking: "Fechar reserva",
    prev: "Anterior",
    next: "Seguinte",
    closeLightbox: "Fechar imagem",
    openLightbox: "Ampliar imagem",
    language: "Mudar idioma",
    logoHome: "Hotel Loanda — início",
  },
};

const en: typeof pt = {
  nav: {
    home: "Home",
    hotel: "The Hotel",
    rooms: "Accommodation",
    experiences: "Experiences",
    gallery: "Gallery",
    contact: "Contact",
  },
  common: {
    book: "Reserve",
    bookNow: "Book now",
    viewDetails: "View details",
    from: "from",
    perNight: "per night",
    close: "Close",
    backToTop: "Back to top",
    adults: "adults",
    adult: "adult",
    children: "children",
    child: "child",
    size: "Size",
    guests: "Guests",
    bed: "Bed",
    layout: "Layout",
    amenities: "Hotel amenities",
    gallery: "Gallery",
    menu: "Menu",
    language: "Language",
    toggleTheme: "Toggle theme",
    scroll: "Scroll",
    openMaps: "Open in Google Maps",
    call: "Call",
    whatsapp: "WhatsApp",
    email: "Email",
    seeGallery: "View gallery",
    reserveThis: "Reserve this room",
    night: "night",
    nights: "nights",
    logoAlt: "Hotel Loanda",
  },
  welcome: {
    title: "Welcome to Hotel Loanda",
    subtitle: "Preparing your experience",
    loading: "Loading",
  },
  hero: {
    eyebrow: "Luanda · Angola",
    titleA: "The art of hospitality",
    titleB: "in the heart of Luanda",
    description:
      "In the historic centre of Luanda, Hotel Loanda pairs timeless elegance with contemporary comfort — your home away from home since 1972.",
    explore: "Explore the rooms",
    rail: "Since 1972",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guestsLabel: "Guests",
    availability: "Check availability",
    scroll: "Scroll to discover",
    imageAlt: "Hotel Loanda facade at dusk",
  },
  about: {
    eyebrow: "The Hotel",
    titleA: "A tradition of",
    titleB: "hospitality in Luanda",
    p1: "Opened in 1972 in the heart of Luanda, Hotel Loanda is one of the city's most beloved addresses. Steps from the Sagrada Família Church, it pairs the architecture of an era with the comfort of today.",
    p2: "Fully restructured in 2009, the hotel offers 40 rooms, a panoramic restaurant, a snack bar and a versatile event hall — all designed to welcome you.",
    p3: "Here, every detail is considered so that your stay is memorable: from fine dining to attentive service, available at any hour.",
    cta: "Discover the experiences",
    imageAlt: "Reception at Hotel Loanda",
    secondaryAlt: "Wooden sculpture at Hotel Loanda",
    caption: "Largo da Sagrada Família",
    statRooms: "Rooms",
    statFounded: "Founded",
    statReopened: "Reopened",
    statCategory: "Category",
    statCategoryValue: "3-star",
  },
  rooms: {
    eyebrow: "Accommodation",
    titleA: "Rooms",
    titleB: "& Suites",
    subtitle:
      "Rooms and suites designed for your rest, with the comfort and attention to detail that define Hotel Loanda.",
    note: "Rates valid until March 31, 2026 · 14% VAT additional.",
    detailTitle: "Room details",
    rateLabel: "Rate",
    rateNote: "per night, subject to availability",
    weekdayRates: "Monday to Friday",
    weekendRates: "Weekend",
    individual: "Single occupancy",
    double: "Double occupancy",
    extraBed: "Extra bed",
    vatNote: "All prices are subject to 14% VAT",
    validity: "Rates valid until March 31, 2026",
    guarantee: "Reservation guarantee fee: 10%",
    galleryLabel: "Room gallery",
  },
  experiences: {
    eyebrow: "Experiences",
    titleA: "Moments",
    titleB: "to remember",
    subtitle:
      "From the table to the celebration, every experience at Hotel Loanda is designed to linger in the memory.",
    servicesTitle: "Services & amenities",
    servicesSubtitle:
      "Everything you need for a restful stay, with the attentive service of our team.",
    quote: "A tradition of hospitality in Luanda.",
    quoteSub: "Largo da Sagrada Família",
  },
  gallery: {
    eyebrow: "Gallery",
    titleA: "Captured",
    titleB: "moments",
    subtitle:
      "A glimpse of the hotel, its spaces and the atmosphere that makes it unique.",
    hint: "Click to enlarge",
  },
  testimonials: {
    eyebrow: "Testimonials",
    titleA: "What our",
    titleB: "guests say",
    subtitle: "Words from those who have lived the Loanda experience.",
    guestLabel: "Guest on Instagram",
  },
  contact: {
    eyebrow: "Contact",
    titleA: "Where to",
    titleB: "find us",
    subtitle:
      "In the centre of Luanda, a few steps from the Sagrada Família Church. It will be a pleasure to welcome you.",
    addressLabel: "Address",
    phoneLabel: "Phone",
    emailLabel: "Email",
    hoursLabel: "Check-in / Check-out",
    hoursValue: "Check-in 14:00 · Check-out 12:00",
    cta: "Prepare a reservation request",
    follow: "Follow us",
    mapTitle: "Map of Hotel Loanda in Luanda",
  },
  footer: {
    tagline:
      "A tradition of hospitality in the heart of Luanda, since 1972.",
    explore: "Explore",
    contactTitle: "Contact",
    visitTitle: "Visit",
    rights: "All rights reserved.",
    note: "Rates in Angolan kwanza (AOA), subject to availability.",
  },
  booking: {
    title: "Reserve your stay",
    subtitle:
      "Fill in the details and prepare your request. Our team will confirm availability with you.",
    checkIn: "Check-in",
    checkOut: "Check-out",
    adults: "Adults",
    children: "Children",
    nights: "Nights",
    room: "Room category",
    anyRoom: "Any category",
    name: "Full name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@email.com",
    phone: "Phone",
    phonePlaceholder: "+244 ...",
    message: "Message (optional)",
    messagePlaceholder: "Special requests, arrival time...",
    submit: "Prepare request",
    disclaimer:
      "This is a reservation request, not a confirmation. Our team will confirm availability by email or phone.",
    successTitle: "Request prepared",
    successText:
      "Complete the submission by email or WhatsApp so our team can confirm your reservation.",
    openEmail: "Open email",
    sendWhatsapp: "Send via WhatsApp",
    summary: "Request summary",
    back: "Back",
    required: "Required",
    emailSubject: "Reservation request — Hotel Loanda",
  },
  validation: {
    required: "This field is required.",
    dateOrder: "Check-out must be after check-in.",
    datePast: "Check-in cannot be in the past.",
    name: "Please enter your full name.",
    email: "Please enter a valid email.",
    guests: "Please select at least one adult.",
  },
  aria: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    openBooking: "Open booking",
    closeBooking: "Close booking",
    prev: "Previous",
    next: "Next",
    closeLightbox: "Close image",
    openLightbox: "Enlarge image",
    language: "Change language",
    logoHome: "Hotel Loanda — home",
  },
};

export const dictionaries = { pt, en };
export type Dictionary = typeof pt;

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "loanda-lang";

let activeLang: Lang = "pt";
const listeners = new Set<() => void>();

function subscribeToLang(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getLangSnapshot(): Lang {
  return activeLang;
}

function getLangServerSnapshot(): Lang {
  return "pt";
}

function applyLang(next: Lang) {
  activeLang = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, next);
  }
  listeners.forEach((listener) => listener());
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeToLang,
    getLangSnapshot,
    getLangServerSnapshot,
  );

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if ((stored === "pt" || stored === "en") && stored !== activeLang) {
      applyLang(stored);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-AO" : "en";
  }, [lang]);

  const setLang = useCallback((next: Lang) => applyLang(next), []);
  const toggle = useCallback(
    () => applyLang(activeLang === "pt" ? "en" : "pt"),
    [],
  );

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, toggle, t: dictionaries[lang] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLang must be used within a LanguageProvider");
  }
  return context;
}
