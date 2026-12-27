"use client";

import Image from "next/image";
import { Bath, BedDouble, Heart, MapPin, Maximize2, Ruler } from "lucide-react";
import { useState } from "react";
import type { SampleProperty } from "@/types/property";

export function PropertyCard({ property }: { property: SampleProperty }) {
  const [favorite, setFavorite] = useState(false);

  return (
    <article className="property-card">
      <div className="property-image-wrap">
        <Image
          src={property.image}
          alt={`${property.title} property preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="property-image"
        />
        <span className="purpose-badge">{property.purpose}</span>
        <button
          className={`favorite-button ${favorite ? "saved" : ""}`}
          type="button"
          aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={favorite}
          onClick={() => setFavorite((value) => !value)}
        >
          <Heart size={18} fill={favorite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="property-body">
        <p className="property-price">
          ₱{property.price.toLocaleString("en-PH")}
          {property.purpose === "For Rent" && <span>/month</span>}
        </p>
        <h3>{property.title}</h3>
        <p className="property-location">
          <MapPin size={15} /> {property.location}
        </p>
        <div className="property-meta">
          {property.bedrooms !== undefined && (
            <span><BedDouble size={16} /> {property.bedrooms} beds</span>
          )}
          {property.bathrooms !== undefined && (
            <span><Bath size={16} /> {property.bathrooms} baths</span>
          )}
          {property.lotArea !== undefined && (
            <span><Ruler size={16} /> {property.lotArea} m² lot</span>
          )}
          {property.floorArea !== undefined && (
            <span><Maximize2 size={16} /> {property.floorArea} m² floor</span>
          )}
        </div>
        <div className="property-footer">
          <span>{property.type}</span>
          <a href={`/properties/${property.id}`}>View details</a>
        </div>
      </div>
    </article>
  );
}
