export const brandName = "The Brothers";

export const establishedYear = "2004";
export const verifiedLocation = "Smederevo, Srbija";

export const navLinks = [
  { href: "#about", key: "about" },
  { href: "#work", key: "work" },
  { href: "#services", key: "services" },
  { href: "#team", key: "team" },
  { href: "#studio", key: "studio" },
  { href: "#edu", key: "edu" },
  { href: "#awards", key: "awards" },
] as const;

export const footerLinks = [
  { href: "#about", key: "about" },
  { href: "#work", key: "work" },
  { href: "#services", key: "services" },
  { href: "#team", key: "team" },
  { href: "#studio", key: "studio" },
  { href: "#edu", key: "edu" },
  { href: "#awards", key: "awards" },
  { href: "#words", key: "words" },
  { href: "#book", key: "book" },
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
  aboutTeam: {
    src: "/assets/images/613038858_17907782151308295_1277767653003624534_n.jpg",
  },
  aboutStage: {
    src: "/assets/images/819002875_18129447877873028_6773661697387534787_n.jpg",
  },
  teamPortrait: { src: "/assets/images/tim.jpg" },
} as const;

export type PhotoKey = keyof typeof photos;

export const heroPhoto = "classicProfile" satisfies PhotoKey;
export const heroVideo = "/assets/videos/hero.mp4";
export const aboutStudioPhoto = "aboutTeam" satisfies PhotoKey;
export const aboutDetailPhoto = "aboutStage" satisfies PhotoKey;
export const educationPhoto = "texturedCrop" satisfies PhotoKey;
export const educationVideo = "/assets/videos/education.mp4";
export const studioInteriorVideo = "/assets/videos/interior.mp4";
export const studioVideo = "/assets/videos/studio.mp4";
export const teamPhoto = "teamPortrait" satisfies PhotoKey;

/** PLACEHOLDER — sample service photos until confirmed service imagery is supplied. */
export const services = [
  { photo: "cropProfile", placeholder: true },
  { photo: "fringeProfile", placeholder: true },
  { photo: "taperProfile", placeholder: true },
] as const satisfies ReadonlyArray<{ photo: PhotoKey; placeholder: true }>;

export const workShots = [
  { className: "w1", photo: "wavyProfile" },
  { className: "w2", photo: "shortFade" },
  { className: "w3", photo: "texturedProfile" },
  { className: "w4", photo: "curlyFade" },
] as const satisfies ReadonlyArray<{ className: string; photo: PhotoKey }>;

/** PLACEHOLDER — unverified names and roles. Replace after client confirmation. */
export const teamMembers = [
  { id: "brotherOne", placeholder: true },
  { id: "brotherTwo", placeholder: true },
] as const;

/**
 * PLACEHOLDER — replace with the live booking application URL when supplied.
 * `null` keeps booking CTAs on the in-page #book section.
 */
export const bookingAppUrl: string | null = null;

export const bookingHref = bookingAppUrl ?? "#book";
export const bookingIsExternal = bookingAppUrl !== null;

export const bookingDetails = [
  { valueKey: "phone", placeholder: true },
  { valueKey: "location", placeholder: false },
  { valueKey: "hours", placeholder: true },
] as const;
