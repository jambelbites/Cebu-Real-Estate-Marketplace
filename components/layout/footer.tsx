import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link className="brand footer-brand" href="/">
            <span className="brand-mark"><span aria-hidden="true">C</span></span>
            <span>Cebu Real Estate <strong>Marketplace</strong></span>
          </Link>
          <p>Property discovery across Cebu, Philippines.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <a href="/properties">Browse Properties</a>
          <a href="/locations">Browse Locations</a>
          <a href="/properties?purpose=rent">For Rent</a>
        </div>
        <div>
          <h3>Company</h3>
          <a href="/about">About Us</a>
          <a href="/contact">Contact</a>
          <a href="/community-guidelines">Community Guidelines</a>
        </div>
        <div>
          <h3>Legal</h3>
          <a href="/terms">Terms and Conditions</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Cebu Real Estate Marketplace</span>
        <span>Created by Johnvel Dandan</span>
      </div>
    </footer>
  );
}
