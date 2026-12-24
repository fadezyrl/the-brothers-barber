export const navLinks = [
  { href: "#about", label: "The Brotherhood" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "The Work" },
  { href: "#team", label: "Team" },
  { href: "#edu", label: "Education" },
] as const;

export const photos = {
  fadeProfile: {
    src: "/assets/cut-fade-profile.jpg",
    alt: "Profile of a textured crop with a high fade",
  },
  cropProfile: {
    src: "/assets/cut-crop-profile.jpg",
    alt: "Profile of a short textured crop in the studio",
  },
  texturedProfile: {
    src: "/assets/cut-textured-profile.jpg",
    alt: "Profile of a textured cut with a beard and high fade",
  },
  shortFade: {
    src: "/assets/cut-short-fade.jpg",
    alt: "Short fade with the studio chairs behind",
  },
  curlyProfile: {
    src: "/assets/cut-curly-profile.jpg",
    alt: "Profile of a curly crop with a faded side",
  },
  taperProfile: {
    src: "/assets/cut-taper-profile.jpg",
    alt: "Profile of a tapered crop in the chair",
  },
  texturedCrop: {
    src: "/assets/cut-textured-crop.jpg",
    alt: "Textured crop seen from behind in the studio",
  },
  wavyProfile: {
    src: "/assets/cut-wavy-profile.jpg",
    alt: "Profile of a wavy textured cut with a low fade",
  },
  classicProfile: {
    src: "/assets/cut-classic-profile.jpg",
    alt: "Clean profile of a short crop against a plain wall",
  },
  fringeProfile: {
    src: "/assets/cut-fringe-profile.jpg",
    alt: "Profile of a textured fringe with a high fade",
  },
  studioInterior: {
    src: "/assets/studio-interior.jpg",
    alt: "Studio interior with hexagon ceiling lights and styling chairs",
  },
  curlyFade: {
    src: "/assets/cut-curly-fade.jpg",
    alt: "Curly textured top with a faded side",
  },
} as const;

export const heroCopy = {
  lines: ["The", "Brotherhood", "of Barbering"],
  lede: "A barber collective built on craft, character and shared learning.",
  photo: photos.classicProfile,
} as const;

export const aboutCopy = {
  teamPhoto: photos.studioInterior,
  heading: "One chair each. One standard.",
  lead: "The story of how The Brothers came together, told in their own words.",
  needed: "Needed: founding story, philosophy and what “brothers” means to the team.",
  detailPhoto: photos.fadeProfile,
} as const;

export const services = [
  {
    photo: photos.cropProfile,
    name: "Service name to confirm",
    price: "Price to confirm",
  },
  {
    photo: photos.texturedProfile,
    name: "Service name to confirm",
    price: "Price to confirm",
  },
  {
    photo: photos.curlyFade,
    name: "Service name to confirm",
    price: "Price to confirm",
  },
] as const;

export const workShots = [
  { className: "w1", ...photos.wavyProfile },
  { className: "w2", ...photos.fadeProfile },
  { className: "w3", ...photos.shortFade },
  { className: "w4", ...photos.studioInterior },
] as const;

export const teamMembers = [
  { name: "Barber name", role: "Role to confirm" },
  { name: "Barber name", role: "Role to confirm" },
  { name: "Barber name", role: "Role to confirm" },
] as const;

export const teamPhoto = photos.fringeProfile;

export const educationPhoto = photos.texturedCrop;

export const educationItems = [
  { title: "Workshops", detail: "Format and frequency to be verified" },
  { title: "Demonstrations", detail: "Events and topics to be verified" },
  { title: "Training", detail: "Who it is for and how to enquire" },
] as const;

export const studioShots = [
  photos.studioInterior,
  photos.taperProfile,
  photos.curlyProfile,
] as const;

export const tools = [
  "Clipper model to confirm",
  "Trimmer model to confirm",
  "Shears to confirm",
  "Styling product to confirm",
] as const;

export const bookingDetails = [
  { label: "Phone and WhatsApp", value: "Number to confirm" },
  { label: "Location", value: "Address to confirm" },
  { label: "Opening hours", value: "Hours to confirm" },
] as const;

export const instagramUrl =
  "https://www.instagram.com/thebrothers_v_barbershop/";
