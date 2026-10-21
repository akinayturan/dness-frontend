import { Catalog } from "@/components/products";
export const metadata = { title: "Koleksiyon" };
export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const gift = query.hediye === "1";
  return (
    <main id="main" className="wrap catalog-page">
      <div className="page-intro">
        <p className="eyebrow">DNESS SEÇKİSİ</p>
        <h1>
          {gift ? (
            <>
              Küçük bir hediye,
              <br />
              <em>kocaman bir gülümseme.</em>
            </>
          ) : (
            <>
              Senin tarzın,
              <br />
              <em>senin küçük detayların.</em>
            </>
          )}
        </h1>
        <p>Her biri özenle seçildi. Şimdi senin hikâyene karışmayı bekliyor.</p>
      </div>
      <Catalog
        key={`${query.kategori || "Tümü"}:${query.q || ""}:${gift}`}
        initialCategory={
          typeof query.kategori === "string" ? query.kategori : undefined
        }
        query={typeof query.q === "string" ? query.q : ""}
        gift={gift}
      />
    </main>
  );
}
