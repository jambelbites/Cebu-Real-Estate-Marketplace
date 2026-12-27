import Image from "next/image";

const locations = [
  ["Cebu City", "https://images.unsplash.com/photo-1581260466152-d2c5c8c5fd0b?auto=format&fit=crop&w=700&q=82"],
  ["Mandaue City", "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=82"],
  ["Lapu-Lapu City", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=700&q=82"],
  ["Talisay City", "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=700&q=82"],
  ["Liloan", "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=700&q=82"],
  ["Minglanilla", "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=700&q=82"],
];

export function LocationGrid() {
  return (
    <section className="section-shell location-section" aria-labelledby="location-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Explore Cebu</p>
          <h2 id="location-heading">Browse by location</h2>
        </div>
        <a className="text-link" href="/locations">View all locations <span>→</span></a>
      </div>
      <div className="location-grid">
        {locations.map(([name, image]) => (
          <a className="location-card" href={`/properties?location=${encodeURIComponent(name)}`} key={name}>
            <Image
              src={image}
              alt={`Properties around ${name}`}
              fill
              sizes="(max-width: 720px) 50vw, 33vw"
            />
            <span className="location-overlay" />
            <span className="location-name">
              <b>{name}</b>
              <small>View properties</small>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
