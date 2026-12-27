import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SearchHero } from "@/components/home/search-hero";
import { PropertyCard } from "@/components/home/property-card";
import { LocationGrid } from "@/components/home/location-grid";
import { PropertyTypes } from "@/components/home/property-types";
import { sampleProperties } from "@/data/sample-properties";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <SearchHero />

        <section className="section-shell" aria-labelledby="featured-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Sample listings preview</p>
              <h2 id="featured-heading">Featured properties</h2>
            </div>
            <a className="text-link" href="/properties">
              View all properties <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="property-grid">
            {sampleProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </section>

        <LocationGrid />
        <PropertyTypes />

        <section className="cta-section" aria-labelledby="cta-heading">
          <div className="cta-panel">
            <div>
              <p className="eyebrow light">Free to list</p>
              <h2 id="cta-heading">Have a Property to Sell or Rent?</h2>
              <p>
                Reach potential buyers and renters across Cebu. Create your free
                account and publish your property listing.
              </p>
            </div>
            <a className="button-light" href="/register">
              Post Your Property for Free
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
