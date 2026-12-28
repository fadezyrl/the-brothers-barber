"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { getBookingLinkProps } from "@/lib/booking";
import { bookingDetails } from "@/lib/content";

const bookingValues = {
  phone: "bookingPhone",
  location: "bookingLocation",
  hours: "bookingHours",
} as const;

export default function Book() {
  const { copy } = useLanguage();
  const bookingLink = getBookingLinkProps();

  return (
    <section id="book">
      <div className="grid">
        <div>
          <h2>{copy.bookHeading}</h2>
          <p>{copy.bookingCopy}</p>
          <a className="btn" {...bookingLink}>
            {copy.bookingCta}
          </a>
        </div>
        <dl>
          {bookingDetails.map((item, index) => (
            <div key={item.valueKey}>
              <dt>{copy.bookingLabels[index]}</dt>
              <dd>{copy[bookingValues[item.valueKey]]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
