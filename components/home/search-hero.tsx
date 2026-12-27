"use client";

import { Search, MapPin, House, ChevronDown } from "lucide-react";
import { useState } from "react";

export function SearchHero() {
  const [purpose, setPurpose] = useState("buy");

  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-kicker">Cebu&apos;s property marketplace</p>
        <h1>Find Your Place in Cebu.</h1>
        <p className="hero-copy">
          Discover houses, condominiums, lots, apartments, and commercial
          properties across Cebu.
        </p>

        <form className="search-panel" action="/properties" method="get">
          <input type="hidden" name="purpose" value={purpose} />
          <div className="purpose-tabs" aria-label="Listing purpose">
            <button
              type="button"
              className={purpose === "buy" ? "active" : ""}
              onClick={() => setPurpose("buy")}
            >
              Buy
            </button>
            <button
              type="button"
              className={purpose === "rent" ? "active" : ""}
              onClick={() => setPurpose("rent")}
            >
              Rent
            </button>
          </div>

          <div className="search-fields">
            <label className="search-field keyword-field">
              <Search size={18} />
              <span>
                <b>Keyword</b>
                <input name="q" placeholder="Search property name" />
              </span>
            </label>
            <label className="search-field">
              <MapPin size={18} />
              <span>
                <b>Location</b>
                <select name="location" defaultValue="">
                  <option value="">Anywhere in Cebu</option>
                  <option>Cebu City</option>
                  <option>Mandaue City</option>
                  <option>Lapu-Lapu City</option>
                  <option>Liloan</option>
                  <option>Minglanilla</option>
                </select>
              </span>
              <ChevronDown className="field-chevron" size={14} />
            </label>
            <label className="search-field">
              <House size={18} />
              <span>
                <b>Property type</b>
                <select name="type" defaultValue="">
                  <option value="">All types</option>
                  <option>House and Lot</option>
                  <option>Condominium</option>
                  <option>Residential Lot</option>
                  <option>Apartment</option>
                  <option>Commercial Property</option>
                </select>
              </span>
              <ChevronDown className="field-chevron" size={14} />
            </label>
            <button className="search-button" type="submit">
              <Search size={18} />
              <span>Search</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
