export const brandName = "The Brothers";

export const navLinks = [
  { href: "#about", key: "about" },
  { href: "#services", key: "services" },
  { href: "#work", key: "work" },
  { href: "#team", key: "team" },
  { href: "#edu", key: "edu" },
] as const;

export const photos = {
  fadeProfile: { src: "/assets/cut-fade-profile.jpg" },
  cropProfile: { src: "/assets/cut-crop-profile.jpg" },
  texturedProfile: { src: "/assets/cut-textured-profile.jpg" },
  shortFade: { src: "/assets/cut-short-fade.jpg" },
  curlyProfile: { src: "/assets/cut-curly-profile.jpg" },
  taperProfile: { src: "/assets/cut-taper-profile.jpg" },
  texturedCrop: { src: "/assets/cut-textured-crop.jpg" },
  wavyProfile: { src: "/assets/cut-wavy-profile.jpg" },
  classicProfile: { src: "/assets/cut-classic-profile.jpg" },
  fringeProfile: { src: "/assets/cut-fringe-profile.jpg" },
  studioInterior: { src: "/assets/studio-interior.jpg" },
  curlyFade: { src: "/assets/cut-curly-fade.jpg" },
} as const;

export type PhotoKey = keyof typeof photos;

export const heroPhoto = "classicProfile" satisfies PhotoKey;
export const heroVideo = "/assets/videos/hero.mp4";
export const aboutTeamPhoto = "studioInterior" satisfies PhotoKey;
export const aboutDetailPhoto = "fadeProfile" satisfies PhotoKey;
export const teamPhoto = "fringeProfile" satisfies PhotoKey;
export const educationPhoto = "texturedCrop" satisfies PhotoKey;

export const services = [
  { photo: "cropProfile", price: "od 800 RSD" },
  { photo: "texturedProfile", price: "od 400 RSD" },
  { photo: "curlyFade", price: "Cena na upit" },
] as const satisfies ReadonlyArray<{ photo: PhotoKey; price: string }>;

export const workShots = [
  { className: "w1", photo: "wavyProfile" },
  { className: "w2", photo: "fadeProfile" },
  { className: "w3", photo: "shortFade" },
  { className: "w4", photo: "studioInterior" },
] as const satisfies ReadonlyArray<{ className: string; photo: PhotoKey }>;

export const teamMembers = [
  { name: "Žarko Lovčević" },
  { name: "Marko Lovčević" },
  { name: "Mitra" },
] as const;

export const studioShots = [
  "studioInterior",
  "taperProfile",
  "curlyProfile",
] as const satisfies ReadonlyArray<PhotoKey>;

export const bookingDetails = [
  {
    value: "+381 61 2641456",
    href: "tel:+381612641456",
  },
  {
    value: "Mike Vitomirovića 65, Bogatić 15350, Srbija",
  },
  {
    valueKey: "hours",
  },
] as const;

export const instagramUrl =
  "https://www.instagram.com/thebrothers_v_barbershop/";
