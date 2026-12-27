import Link from "next/link";

export default function LocationsPage() {
  return (
    <main className="placeholder-page">
      <p className="eyebrow">Cebu locations</p>
      <h1>Browse locations</h1>
      <p>Location discovery will be connected to Supabase in the next milestone.</p>
      <Link href="/">← Back to home</Link>
    </main>
  );
}
