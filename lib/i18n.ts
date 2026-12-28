export const locales = ["sr", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "sr";

export const localeStorageKey = "brothers-locale";

export function isLocale(value: string | null): value is Locale {
  return value === "sr" || value === "en";
}

const en = {
  menu: "Menu",
  language: "Language",
  bookAppointment: "Book appointment",
  nav: {
    about: "The Brotherhood",
    work: "The Work",
    services: "Services",
    team: "Team",
    studio: "Studio",
    edu: "Education",
    awards: "Awards",
    words: "Reviews",
    book: "Booking",
  },
  hero: {
    lines: ["The", "Brotherhood", "of Barbering"],
    year: "Since 2004",
    lede: "Professional barbering and brotherhood. Two brothers, one studio in Smederevo.",
    video: "Barbers at work in the studio",
  },
  about: {
    heading: "Two brothers. One studio.",
    lead: "The Brothers is owned by two brothers and has worked as a professional barbershop since 2004.",
    story:
      "The shop is built on barbering craft, a shared standard at every chair, and the brotherhood that holds the studio together. The work is precise cutting, fades, beard work and finishing.",
  },
  servicesHeading: "Services",
  services: [
    {
      name: "Classic cut",
      duration: "45 min",
      price: "from 800 RSD · placeholder",
    },
    {
      name: "Beard sculpt",
      duration: "30 min",
      price: "from 400 RSD · placeholder",
    },
    {
      name: "Cut and beard",
      duration: "60 min",
      price: "Price on request · placeholder",
    },
  ],
  workHeading: "The work",
  workViewer: "Haircut viewer",
  previous: "Previous",
  next: "Next",
  close: "Close",
  teamHeading: "The team",
  teamMembers: [
    { name: "Brother 1", role: "Owner · placeholder name" },
    { name: "Brother 2", role: "Owner · placeholder name" },
  ],
  eduHeading: "Education",
  educationVideo: "Education and workshop session in the studio",
  education: [
    {
      title: "Look & Learn",
      detail:
        "Observation sessions around live barbering work. Schedule and registration details will be added after confirmation.",
    },
    {
      title: "Practical workshops",
      detail:
        "Hands-on barber workshops in the studio. Dates, prices and available seats are not published yet.",
    },
    {
      title: "Barber Flow Maribor",
      detail:
        "Community gathering with the barber scene, including Barber Flow Maribor. Event dates and participation details remain placeholder until confirmed.",
    },
  ],
  studioHeading: "Studio",
  studioInteriorVideo: "Studio interior",
  studioVideo: "The studio",
  awardsHeading: "Awards & Recognition",
  awards: [
    {
      title: "Placeholder award",
      detail:
        "This line is temporary. No competition result, year or title is presented as a confirmed achievement.",
    },
    {
      title: "Placeholder recognition",
      detail:
        "Professional recognition will be listed here after the client confirms the actual awards.",
    },
  ],
  testimonialsLabel: "Client reviews",
  testimonials: [
    {
      quote:
        "Placeholder review. A verified client quote will replace this text.",
      source: "Placeholder review · 01",
      placeholder: true,
    },
    {
      quote:
        "Placeholder review. This carousel keeps its layout until real reviews are supplied.",
      source: "Placeholder review · 02",
      placeholder: true,
    },
    {
      quote:
        "Placeholder review. No rating or review count is shown as business fact.",
      source: "Placeholder review · 03",
      placeholder: true,
    },
  ],
  bookHeading: "Take a seat.",
  bookingCopy:
    "Online booking will open in the salon application once the live URL is supplied. Until then, this button stays on this booking section.",
  bookingCta: "Book appointment — temporary link",
  bookingLabels: ["Phone", "Location", "Opening hours"],
  bookingPhone: "Phone — placeholder",
  bookingLocation: "Smederevo, Serbia",
  bookingHours: "Opening hours — placeholder",
  photos: {
    fadeProfile: "Profile of a textured crop with a high fade",
    cropProfile: "Profile of a short textured crop in the studio",
    texturedProfile: "Profile of a textured cut with a beard and high fade",
    shortFade: "Short fade with the studio chairs behind",
    curlyProfile: "Profile of a curly crop with a faded side",
    taperProfile: "Profile of a tapered crop in the chair",
    texturedCrop: "Textured crop seen from behind in the studio",
    wavyProfile: "Profile of a wavy textured cut with a low fade",
    classicProfile: "Clean profile of a short crop against a plain wall",
    fringeProfile: "Profile of a textured fringe with a high fade",
    studioInterior:
      "Studio interior with hexagon ceiling lights and styling chairs",
    curlyFade: "Curly textured top with a faded side",
    aboutTeam:
      "Three barbers standing in the studio, two holding certificates",
    aboutStage: "Three barbers seated on stage at a Barber Flow event",
    teamPortrait:
      "Barber on stage holding a comb during a live demonstration",
  },
} as const;

const sr = {
  menu: "Meni",
  language: "Jezik",
  bookAppointment: "Zakaži termin",
  nav: {
    about: "Bratstvo",
    work: "Radovi",
    services: "Usluge",
    team: "Tim",
    studio: "Studio",
    edu: "Edukacija",
    awards: "Nagrade",
    words: "Utisci",
    book: "Zakazivanje",
  },
  hero: {
    lines: ["Bratstvo", "berberskog", "zanata"],
    year: "Od 2004.",
    lede: "Profesionalno berberstvo i bratstvo. Dva brata, jedan studio u Smederevu.",
    video: "Berberi na radu u studiju",
  },
  about: {
    heading: "Dva brata. Jedan studio.",
    lead: "The Brothers vode dva brata, kao profesionalna berbernica, od 2004. godine.",
    story:
      "Salon stoji na berberskom zanatu, istom standardu na svakoj stolici i bratstvu koje drži studio. Rad je precizno šišanje, fade, brada i završnica.",
  },
  servicesHeading: "Usluge",
  services: [
    {
      name: "Klasično šišanje",
      duration: "45 min",
      price: "od 800 RSD · privremeno",
    },
    {
      name: "Oblikovanje brade",
      duration: "30 min",
      price: "od 400 RSD · privremeno",
    },
    {
      name: "Šišanje i brada",
      duration: "60 min",
      price: "Cena na upit · privremeno",
    },
  ],
  workHeading: "Radovi",
  workViewer: "Pregled frizura",
  previous: "Prethodna",
  next: "Sledeća",
  close: "Zatvori",
  teamHeading: "Tim",
  teamMembers: [
    { name: "Brat 1", role: "Vlasnik · privremeno ime" },
    { name: "Brat 2", role: "Vlasnik · privremeno ime" },
  ],
  eduHeading: "Edukacija",
  educationVideo: "Edukacija i radionica u studiju",
  education: [
    {
      title: "Look & Learn",
      detail:
        "Sesije posmatranja uz uživo berberski rad. Raspored i prijava biće dodati nakon potvrde.",
    },
    {
      title: "Praktične radionice",
      detail:
        "Praktične berberske radionice u studiju. Datumi, cene i slobodna mesta još nisu objavljeni.",
    },
    {
      title: "Barber Flow Maribor",
      detail:
        "Susreti sa berberskom zajednicom, uključujući Barber Flow Maribor. Datumi i detalji učešća ostaju privremeni dok se ne potvrde.",
    },
  ],
  studioHeading: "Studio",
  studioInteriorVideo: "Enterijer studija",
  studioVideo: "Studio",
  awardsHeading: "Nagrade i priznanja",
  awards: [
    {
      title: "Privremena nagrada",
      detail:
        "Ovaj red je privremen. Nijedan rezultat takmičenja, godina ili naslov nije prikazan kao potvrđeno dostignuće.",
    },
    {
      title: "Privremeno priznanje",
      detail:
        "Profesionalna priznanja biće navedena ovde nakon što klijent potvrdi stvarne nagrade.",
    },
  ],
  testimonialsLabel: "Utisci klijenata",
  testimonials: [
    {
      quote:
        "Privremeni utisak. Potvrđeni citat klijenta zameniće ovaj tekst.",
      source: "Privremeni utisak · 01",
      placeholder: true,
    },
    {
      quote:
        "Privremeni utisak. Karusel zadržava raspored dok se ne dostave prave recenzije.",
      source: "Privremeni utisak · 02",
      placeholder: true,
    },
    {
      quote:
        "Privremeni utisak. Ocena i broj recenzija nisu prikazani kao poslovna činjenica.",
      source: "Privremeni utisak · 03",
      placeholder: true,
    },
  ],
  bookHeading: "Sedite.",
  bookingCopy:
    "Online zakazivanje vodiće aplikacija salona kada stigne pravi URL. Dok tada, ovo dugme ostaje na ovoj sekciji za zakazivanje.",
  bookingCta: "Zakaži termin — privremeni link",
  bookingLabels: ["Telefon", "Lokacija", "Radno vreme"],
  bookingPhone: "Telefon — privremeni podatak",
  bookingLocation: "Smederevo, Srbija",
  bookingHours: "Radno vreme — privremeni podatak",
  photos: {
    fadeProfile: "Profil teksturisanog crop-a sa visokim fade-om",
    cropProfile: "Profil kratkog teksturisanog crop-a u studiju",
    texturedProfile: "Profil teksturisanog šišanja sa bradom i visokim fade-om",
    shortFade: "Kratki fade, stolice studija u pozadini",
    curlyProfile: "Profil kovrdžavog crop-a sa fade stranom",
    taperProfile: "Profil suženog crop-a u stolici",
    texturedCrop: "Teksturisani crop snimljen otpozadi u studiju",
    wavyProfile: "Profil talasastog teksturisanog šišanja sa niskim fade-om",
    classicProfile: "Čist profil kratkog crop-a ispred ravnog zida",
    fringeProfile: "Profil teksturisanih šiški sa visokim fade-om",
    studioInterior:
      "Enterijer studija sa heksagonalnim svetlima i stolicama za stilizovanje",
    curlyFade: "Kovrdžavi teksturisani vrh sa fade stranom",
    aboutTeam:
      "Tri berbera u studiju, dvojica drže sertifikate",
    aboutStage: "Tri berbera sede na bini na Barber Flow događaju",
    teamPortrait: "Berber na bini drži češalj tokom live demonstracije",
  },
} as const;

export const dictionaries = { sr, en };

export type Copy = (typeof dictionaries)[Locale];
