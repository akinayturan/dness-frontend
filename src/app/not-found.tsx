import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="wrap empty-state not-found">
      <p className="eyebrow">404 · KÜÇÜK BİR SAPAK</p>
      <h1>
        Aradığın detay
        <br />
        <em>burada değil.</em>
      </h1>
      <p>Koleksiyonumuzda seni bekleyen başka güzellikler var.</p>
      <Link href="/urunler" className="button">
        Koleksiyona dön
      </Link>
    </main>
  );
}
