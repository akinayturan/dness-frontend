import { Catalog } from "@/components/products";
export const metadata = { title: "Favorilerim" };
export default function FavoritesPage() {
  return (
    <main id="main" className="wrap catalog-page">
      <div className="page-intro">
        <p className="eyebrow">KALBİNE DOKUNANLAR</p>
        <h1>
          Bir köşede <em>sakladıkların.</em>
        </h1>
        <p>Sevdiğin küçük detaylar, yeniden keşfetmen için burada.</p>
      </div>
      <Catalog favoritesOnly />
    </main>
  );
}
