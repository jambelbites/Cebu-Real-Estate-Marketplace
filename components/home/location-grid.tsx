import Image from "next/image";

const locations = [
  ["Cebu City", "/images/locations/cebucity.jpeg"],
  ["Mandaue City", "/images/locations/mandauecity.jpeg"],
  ["Lapu-Lapu City", "/images/locations/lapulapucity.jpeg"],
  ["Talisay City", "/images/locations/talisaycity.jpeg"],
  ["Consolacion City", "/images/locations/consolacioncity.jpeg"],
  ["Minglanilla", "/images/locations/minglanillacity.jpeg"],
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
