import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="placeholder-page">
      <p className="eyebrow">Account access</p>
      <h1>Log in</h1>
      <p>Supabase authentication will be connected in the next milestone.</p>
      <Link href="/">← Back to home</Link>
    </main>
  );
}
