import {
  Building2,
  Building,
  Warehouse,
  House,
  BriefcaseBusiness,
  Map,
  Store,
  Wrench,
  Sprout,
  Layers3,
} from "lucide-react";

const types = [
  ["House and Lot", House],
  ["Condominium", Building2],
  ["Residential Lot", Map],
  ["Apartment", Building],
  ["Townhouse", House],
  ["Commercial Property", Store],
  ["Office Space", BriefcaseBusiness],
  ["Warehouse", Warehouse],
  ["Industrial Property", Wrench],
  ["Farm Lot", Sprout],
  ["Other Properties", Layers3],
] as const;

export function PropertyTypes() {
  return (
    <section className="section-shell" aria-labelledby="types-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Find your property</p>
          <h2 id="types-heading">Browse by property type</h2>
        </div>
      </div>
      <div className="type-grid">
        {types.map(([name, Icon]) => (
          <a
            className="type-card"
            href={`/properties?type=${encodeURIComponent(name)}`}
            key={name}
          >
            <span className="type-icon"><Icon size={22} /></span>
            <span>{name}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
