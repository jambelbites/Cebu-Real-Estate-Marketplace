"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, Menu, Plus, X } from "lucide-react";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="topbar">
      <div className="nav-shell">
        <Link className="brand" href="/" aria-label="Cebu Real Estate Marketplace home">
          <span className="brand-mark"><Building2 size={21} /></span>
          <span>Cebu Real Estate <strong>Marketplace</strong></span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="/properties?purpose=buy">Buy</a>
          <a href="/properties?purpose=rent">Rent</a>
          <a href="/locations">Locations</a>
          <a href="/properties?type=House and Lot">Property Types</a>
        </nav>

        <div className="desktop-actions">
          <a className="login-link" href="/login">Log In</a>
          <a className="register-link" href="/register">Register</a>
          <a className="post-button" href="/register">
            <Plus size={16} /> Post a Property
          </a>
        </div>

        <button
          className="menu-button"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <a href="/properties?purpose=buy">Buy</a>
          <a href="/properties?purpose=rent">Rent</a>
          <a href="/locations">Locations</a>
          <a href="/properties">Property Types</a>
          <div className="mobile-actions">
            <a href="/login">Log In</a>
            <a href="/register">Register</a>
            <a className="post-button" href="/register">
              <Plus size={16} /> Post a Property
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
