import { bookingDetails, instagramUrl } from "@/lib/content";

export default function Book() {
  return (
    <section id="book">
      <div className="grid">
        <div>
          <h2>Take a seat.</h2>
          <p>
            Booking connects to WhatsApp or your booking system once confirmed.
          </p>
          <a
            className="btn"
            href={instagramUrl}
            target="_blank"
            rel="noopener"
          >
            Visit us on Instagram
          </a>
        </div>
        <dl>
          {bookingDetails.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
