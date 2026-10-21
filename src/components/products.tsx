"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Heart,
  Plus,
  Minus,
  ArrowUpRight,
  SlidersHorizontal,
  Search,
  ShoppingBag,
} from "lucide-react";
import { categories, products, money, type Product } from "@/lib/catalog";
import { useStore } from "./store";

export function ProductCard({ product: p }: { product: Product }) {
  const { favorites, toggleFavorite, add } = useStore();
  const favorite = favorites.includes(p.id);
  return (
    <article className="product-card">
      <div className="product-photo">
        <Link href={`/urun/${p.id}`} aria-label={`${p.name} ürününü incele`}>
          <Image
            src={p.image}
            alt={p.name}
            fill
            sizes="(max-width: 700px) 50vw, (max-width: 1000px) 33vw, 25vw"
          />
        </Link>
        {p.label && <span className="product-label">{p.label}</span>}
        <button
          className={`favorite-button ${favorite ? "is-favorite" : ""}`}
          aria-label={`${p.name} ${favorite ? "favorilerden çıkar" : "favorilere ekle"}`}
          aria-pressed={favorite}
          onClick={() => toggleFavorite(p.id)}
        >
          <Heart size={18} fill={favorite ? "currentColor" : "none"} />
        </button>
        <button
          className="quick-add"
          aria-label={`${p.name} sepete ekle`}
          onClick={() => add(p.id)}
        >
          <Plus size={16} />
          <span>Sepete ekle</span>
        </button>
      </div>
      <div className="product-info">
        <p>{p.category}</p>
        <Link href={`/urun/${p.id}`}>
          <h3>{p.name}</h3>
        </Link>
        <strong>{money(p.price)}</strong>
      </div>
    </article>
  );
}

export function Catalog({
  initialCategory = "Tümü",
  query = "",
  gift = false,
  favoritesOnly = false,
}: {
  initialCategory?: string;
  query?: string;
  gift?: boolean;
  favoritesOnly?: boolean;
}) {
  const [category, setCategory] = useState(
    categories.find((c) => c === initialCategory) || "Tümü",
  );
  const [search, setSearch] = useState(query);
  const [sort, setSort] = useState("featured");
  const { favorites, ready } = useStore();
  const filtered = products
    .filter(
      (p) =>
        (category === "Tümü" || p.category === category) &&
        (!favoritesOnly || favorites.includes(p.id)) &&
        `${p.name} ${p.category}`
          .toLocaleLowerCase("tr")
          .includes(search.toLocaleLowerCase("tr")),
    )
    .sort((a, b) =>
      sort === "price-asc"
        ? a.price - b.price
        : sort === "price-desc"
          ? b.price - a.price
          : 0,
    );
  return (
    <>
      <div className="catalog-tools">
        <div className="category-tabs" aria-label="Kategori filtresi">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={c === category}
              className={c === category ? "selected" : ""}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="catalog-controls">
          <label className="catalog-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Ürünlerde ara"
              aria-label="Ürünlerde ara"
            />
          </label>
          <label className="sort-select">
            <SlidersHorizontal size={16} />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Ürün sıralaması"
            >
              <option value="featured">Öne çıkanlar</option>
              <option value="price-asc">Fiyat: düşükten yükseğe</option>
              <option value="price-desc">Fiyat: yüksekten düşüğe</option>
            </select>
          </label>
        </div>
      </div>
      <div className="results-heading">
        <p aria-live="polite">
          {favoritesOnly && !ready
            ? "Favorilerin yükleniyor…"
            : `${filtered.length} küçük keşif`}
        </p>
        <span>
          {gift
            ? "Sevdiklerine küçük bir mutluluk."
            : "Özenle seçildi, senin için."}
        </span>
      </div>
      {filtered.length ? (
        <div className="product-grid catalog-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Heart size={35} strokeWidth={1} />
          <h2>
            {favoritesOnly
              ? "Kalbine dokunanları burada sakla."
              : "Burada henüz bir keşif yok."}
          </h2>
          <p>
            {favoritesOnly
              ? "Ürünlerin üzerindeki kalbe dokunarak favorilerine ekleyebilirsin."
              : "Başka bir kategori seçebilir veya aramanı değiştirebilirsin."}
          </p>
          {favoritesOnly ? (
            <Link className="button" href="/urunler">
              Koleksiyonu keşfet <ArrowUpRight size={17} />
            </Link>
          ) : (
            <button
              className="button button-outline"
              onClick={() => {
                setCategory("Tümü");
                setSearch("");
              }}
            >
              Filtreleri temizle
            </button>
          )}
        </div>
      )}
      <p className="catalog-disclaimer">
        Bu koleksiyon tema önizlemesidir. Fiyatlar ve stoklar canlı olarak
        güncellenmez; sipariş alınmaz.
      </p>
    </>
  );
}

export function ProductDetail({ product: p }: { product: Product }) {
  const [image, setImage] = useState(p.gallery[0]);
  const [quantity, setQuantity] = useState(1);
  const { add, toggleFavorite, favorites } = useStore();
  const favorite = favorites.includes(p.id);
  return (
    <div className="detail-grid">
      <div>
        <div className="detail-image">
          <Image
            src={image}
            alt={p.name}
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
            priority
          />
        </div>
        {p.gallery.length > 1 && (
          <div className="thumbnails">
            {p.gallery.map((src, i) => (
              <button
                key={src}
                className={image === src ? "selected" : ""}
                onClick={() => setImage(src)}
                aria-label={`${p.name}, görsel ${i + 1}`}
                aria-pressed={image === src}
              >
                <Image src={src} alt="" width={70} height={85} />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="detail-copy">
        <p className="eyebrow">{p.category.toLocaleUpperCase("tr")}</p>
        <h1>{p.name}</h1>
        <p className="detail-price">{money(p.price)}</p>
        <p className="detail-description">{p.description}</p>
        <div className="detail-options">
          <span>Görseldeki model</span>
          <span className="model-chip">Standart</span>
        </div>
        <div className="detail-actions">
          <div className="quantity">
            <button
              aria-label="Adedi azalt"
              disabled={quantity === 1}
              onClick={() => setQuantity((v) => v - 1)}
            >
              <Minus size={16} />
            </button>
            <span>{quantity}</span>
            <button
              aria-label="Adedi artır"
              disabled={quantity === 20}
              onClick={() => setQuantity((v) => v + 1)}
            >
              <Plus size={16} />
            </button>
          </div>
          <button className="button" onClick={() => add(p.id, quantity)}>
            <ShoppingBag size={18} /> Sepete ekle
          </button>
          <button
            className={`detail-favorite icon-button ${favorite ? "is-favorite" : ""}`}
            aria-pressed={favorite}
            aria-label={favorite ? "Favorilerden çıkar" : "Favorilere ekle"}
            onClick={() => toggleFavorite(p.id)}
          >
            <Heart size={21} fill={favorite ? "currentColor" : "none"} />
          </button>
        </div>
        <p className="preview-note">
          Tema önizlemesi · Henüz ödeme ve sipariş alınmıyor.
        </p>
        <div className="detail-accordion">
          <details open>
            <summary>Ürün hakkında</summary>
            <p>
              {p.description} Malzeme, ölçü ve bakım bilgileri ürün yönetimi
              bağlandığında tamamlanacaktır.
            </p>
          </details>
          <details>
            <summary>Teslimat ve iade</summary>
            <p>
              Satış başlamadan önce kargo ücretleri, teslimat ve iade koşulları
              burada paylaşılacaktır.
            </p>
          </details>
        </div>
        <a
          href={p.source}
          target="_blank"
          rel="noreferrer"
          className="text-link source-link"
        >
          Trendyol’da incele <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  );
}
