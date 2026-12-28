"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { bookingDetails, instagramUrl } from "@/lib/content";

export default function Book() {
  const { copy } = useLanguage();

  return (
    <section id="book">
      <div className="grid">
        <div>
          <h2>{copy.bookHeading}</h2>
          <p>{copy.bookingCopy}</p>
          <a
            className="btn"
            href={instagramUrl}
            target="_blank"
            rel="noopener"
          >
            {copy.instagramCta}
          </a>
        </div>
        <dl>
          {bookingDetails.map((item, index) => (
            <div key={copy.bookingLabels[index]}>
              <dt>{copy.bookingLabels[index]}</dt>
              <dd>
                {"href" in item ? (
                  <a href={item.href}>{item.value}</a>
                ) : "valueKey" in item ? (
                  copy.bookingHours
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
