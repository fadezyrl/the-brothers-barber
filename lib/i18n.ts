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
    services: "Services",
    work: "The Work",
    team: "Team",
    edu: "Education",
  },
  hero: {
    lines: ["The", "Brotherhood", "of Barbering"],
    lede: "A barber collective built on craft, character and shared learning.",
    video: "Barbers at work in the studio",
  },
  about: {
    heading: "One chair each. One standard.",
    lead: "Three barbers, one studio, and a shared rule: every cut leaves the chair finished.",
    story:
      "The Brothers started as friends trading techniques after hours, then built a shop where craft, conversation, and teaching sit in the same room. We cut with patience, keep the same standard at every chair, and treat the shop like a place people want to come back to.",
  },
  servicesHeading: "Signature services",
  services: ["Classic cut", "Beard sculpt", "Cut and beard"],
  workHeading: "The work",
  workViewer: "Haircut viewer",
  previous: "Previous",
  next: "Next",
  close: "Close",
  teamHeading: "Meet the Brothers",
  teamRoles: ["Lead barber", "Fade specialist", "Beard and finish"],
  eduHeading: "Beyond the chair",
  education: [
    {
      title: "Workshops",
      detail: "Monthly Saturday sessions, six seats, tools provided in the studio.",
    },
    {
      title: "Demonstrations",
      detail: "Live fade and beard demos on the first Friday of each month.",
    },
    {
      title: "Training",
      detail:
        "For junior barbers. Enquire on Instagram or WhatsApp to join the next intake.",
    },
  ],
  studioHeading: "Inside the studio",
  toolsHeading: "On the bench",
  tools: [
    "Wahl Magic Clip clipper",
    "BaBylissPRO FX trimmer",
    "Yasaka 6-inch shears",
    "Matte clay and sea-salt spray",
  ],
  testimonialsLabel: "Client reviews",
  testimonials: [
    {
      quote:
        "Professional service, friendly staff. Quick and easy hair trimming. I recommend to check out this barber shop.",
      source: "Aleksandar Marković",
    },
    {
      quote: "The best salon in Mačva! All recommendations!",
      source: "Predrag Gavric",
    },
    {
      quote:
        "A few days ago I was in the salon, everything is top of the line, and I would give the biggest compliment to the hairdresser Mitra because the guy absolutely kills it with his cuts.",
      source: "Slobodan Savić",
    },
  ],
  bookHeading: "Take a seat.",
  bookingCopy:
    "Message us on WhatsApp or Instagram to book a chair. Walk-ins welcome when a seat is free.",
  instagramCta: "Visit us on Instagram",
  bookingLabels: ["Phone and WhatsApp", "Location", "Opening hours"],
  bookingHours: "Mon–Sat, 7 am–10 pm. Sunday closed.",
  footerWork: "The Work",
  footerEdu: "Education",
  footerBook: "Booking",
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
  },
} as const;

const sr = {
  menu: "Meni",
  language: "Jezik",
  bookAppointment: "Zakaži termin",
  nav: {
    about: "Bratstvo",
    services: "Usluge",
    work: "Radovi",
    team: "Tim",
    edu: "Edukacija",
  },
  hero: {
    lines: ["Bratstvo", "berberskog", "zanata"],
    lede: "Berberski kolektiv zasnovan na zanatu, karakteru i zajedničkom učenju.",
    video: "Berberi na radu u studiju",
  },
  about: {
    heading: "Jedna stolica. Jedan standard.",
    lead: "Tri berbera, jedan studio i jedno pravilo: svako šišanje izlazi iz stolice završeno.",
    story:
      "Braća su počela kao prijatelji koji su posle posla razmenjivali tehnike, a zatim napravili salon gde zanat, razgovor i učenje stoje u istoj prostoriji. Šišamo strpljivo, držimo isti standard na svakoj stolici i salon vodimo kao mesto na koje ljudi žele da se vrate.",
  },
  servicesHeading: "Naše usluge",
  services: ["Klasično šišanje", "Oblikovanje brade", "Šišanje i brada"],
  workHeading: "Radovi",
  workViewer: "Pregled frizura",
  previous: "Prethodna",
  next: "Sledeća",
  close: "Zatvori",
  teamHeading: "Upoznajte braću",
  teamRoles: ["Glavni berber", "Berber", "Berber"],
  eduHeading: "Više od stolice",
  education: [
    {
      title: "Radionice",
      detail:
        "Mesečne subotnje sesije, šest mesta, alat obezbeđen u studiju.",
    },
    {
      title: "Demonstracije",
      detail: "Fade i brada uživo, prvog petka u mesecu.",
    },
    {
      title: "Obuka",
      detail:
        "Za mlađe berbere. Javite se na Instagram ili WhatsApp za sledeći upis.",
    },
  ],
  studioHeading: "Unutar studija",
  toolsHeading: "Na pultu",
  tools: [
    "Wahl Magic Clip mašinica",
    "BaBylissPRO FX trimer",
    "Yasaka makaze od 6 inča",
    "Mat glina i sprej sa morskom soli",
  ],
  testimonialsLabel: "Utisci klijenata",
  testimonials: [
    {
      quote:
        "Profesionalna usluga, ljubazno osoblje. Brzo i lako šišanje. Preporučujem da posetite ovu berbernicu.",
      source: "Aleksandar Marković",
    },
    {
      quote: "Najbolji salon u Mačvi! Sve preporuke!",
      source: "Predrag Gavric",
    },
    {
      quote:
        "Pre nekoliko dana bio sam u salonu, sve je vrhunsko, a najveću pohvalu dao bih frizeru Mitri jer momak ubija kako šiša.",
      source: "Slobodan Savić",
    },
  ],
  bookHeading: "Sedite.",
  bookingCopy:
    "Pišite nam na WhatsApp ili Instagram da zakažete stolicu. Bez zakazivanja, ako je mesto slobodno.",
  instagramCta: "Posetite nas na Instagramu",
  bookingLabels: ["Telefon i WhatsApp", "Lokacija", "Radno vreme"],
  bookingHours: "Pon–sub, 7–22. Nedelja zatvoreno.",
  footerWork: "Radovi",
  footerEdu: "Edukacija",
  footerBook: "Zakazivanje",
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
  },
} as const;

export const dictionaries = { sr, en };

export type Copy = (typeof dictionaries)[Locale];
