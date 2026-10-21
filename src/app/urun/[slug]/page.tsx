import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetail, ProductCard } from "@/components/products";
import { products } from "@/lib/catalog";
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.id }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = products.find((p) => p.id === slug);
  return { title: p?.name || "Ürün bulunamadı", description: p?.description };
}
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = products.find((p) => p.id === slug);
  if (!p) notFound();
  return (
    <main id="main" className="wrap detail-page">
      <nav className="breadcrumbs" aria-label="Sayfa yolu">
        <Link href="/">Ana sayfa</Link>
        <span>/</span>
        <Link href="/urunler">Koleksiyon</Link>
        <span>/</span>
        <span>{p.name}</span>
      </nav>
      <ProductDetail product={p} />
      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">BUNLARI DA SEVEBİLİRSİN</p>
            <h2>
              Birlikte <em>daha güzel.</em>
            </h2>
          </div>
        </div>
        <div className="product-grid">
          {products
            .filter((x) => x.id !== p.id)
            .slice(0, 4)
            .map((p) => (
              <ProductCard product={p} key={p.id} />
            ))}
        </div>
      </section>
    </main>
  );
}
