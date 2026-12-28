import { bookingAppUrl, bookingHref, bookingIsExternal } from "@/lib/content";

export function getBookingLinkProps() {
  if (bookingIsExternal && bookingAppUrl) {
    return {
      href: bookingHref,
      target: "_blank" as const,
      rel: "noopener noreferrer",
    };
  }

  return { href: bookingHref };
}
