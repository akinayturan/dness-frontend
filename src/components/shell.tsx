"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Instagram,
  ArrowUpRight,
  MapPin,
  Sparkles,
} from "lucide-react";
import { useStore } from "./store";

export function Brand() {
  return (
    <span className="brand">
      <span>
        dness<span className="brand-flower">✳</span>
      </span>
      <small>B U T İ K</small>
    </span>
  );
}
export function Header() {
  const { lines, openCart, favorites } = useStore();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const path = usePathname();
  const nav = [
    { href: "/urunler", label: "Tüm ürünler" },
    { href: "/urunler?kategori=Tak%C4%B1", label: "Takı" },
    {
      href: "/urunler?kategori=Sa%C3%A7+Aksesuarlar%C4%B1",
      label: "Saç aksesuarları",
    },
    { href: "/urunler?kategori=Kozmetik", label: "Kozmetik" },
    { href: "/urunler?hediye=1", label: "Hediye seçkisi" },
  ];
  const count = lines.reduce((s, l) => s + l.quantity, 0);
  return (
    <>
      <div className="announcement">
        <span>
          Hayatına küçük bir güzellik kat. <Sparkles size={12} />
        </span>
        <span className="demo-indicator">TEMA ÖNİZLEMESİ</span>
      </div>
      <header className="header">
        <div className="header-inner wrap">
          <button
            className="icon-button mobile-menu-button"
            aria-label={menu ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={menu}
            aria-controls="mobile-nav"
            onClick={() => {
              setMenu(!menu);
              setSearch(false);
            }}
          >
            {menu ? <X /> : <Menu />}
          </button>
          <Link
            href="/"
            aria-label="Dness Butik ana sayfa"
            className="brand-link"
            onClick={() => setMenu(false)}
          >
            <Brand />
          </Link>
          <nav className="desktop-nav" aria-label="Ana menü">
            {nav.map((n) => (
              <Link
                href={n.href}
                key={n.href}
                className={
                  path === "/urunler" && n.label === "Tüm ürünler"
                    ? "active"
                    : ""
                }
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="icon-button"
              aria-label={search ? "Aramayı kapat" : "Ürün ara"}
              aria-expanded={search}
              aria-controls="search-panel"
              onClick={() => {
                setSearch(!search);
                setMenu(false);
              }}
            >
              <Search size={21} />
            </button>
            <Link
              href="/favoriler"
              className="icon-button favorite-nav"
              aria-label={`Favorilerim, ${favorites.length} ürün`}
            >
              <Heart size={21} />
              {favorites.length > 0 && <span className="count-dot" />}
            </Link>
            <button
              className="icon-button bag-button"
              aria-label={`Sepetim, ${count} ürün`}
              onClick={openCart}
            >
              <ShoppingBag size={21} />
              <span className="bag-count">{count}</span>
            </button>
          </div>
        </div>
        {menu && (
          <nav id="mobile-nav" className="mobile-nav" aria-label="Mobil menü">
            {nav.map((n) => (
              <Link href={n.href} key={n.href} onClick={() => setMenu(false)}>
                {n.label}
                <ArrowUpRight size={18} />
              </Link>
            ))}
            <Link href="/hakkimizda" onClick={() => setMenu(false)}>
              Hikâyemiz
            </Link>
            <Link href="/favoriler" onClick={() => setMenu(false)}>
              Favorilerim
              <Heart size={18} />
            </Link>
          </nav>
        )}
        {search && (
          <div className="search-panel wrap" id="search-panel">
            <form action="/urunler" method="get">
              <Search size={20} />
              <input
                name="q"
                aria-label="Ürün adı veya kategori"
                placeholder="Kalbin neyi arıyor?"
                autoFocus
                required
              />
              <button type="submit">
                Ara <ArrowUpRight size={17} />
              </button>
            </form>
          </div>
        )}
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Link href="/" aria-label="Dness Butik ana sayfa">
            <Brand />
          </Link>
          <p>
            Küçük detaylarda saklı,
            <br />
            sana iyi gelen şeyler.
          </p>
          <a
            className="social-link"
            href="https://www.instagram.com/withloveselection/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram hesabımız"
          >
            <Instagram size={20} />
          </a>
        </div>
        <div>
          <h3>Keşfet</h3>
          <Link href="/urunler">Tüm ürünler</Link>
          <Link href="/urunler?kategori=Tak%C4%B1">Takı</Link>
          <Link href="/urunler?kategori=Sa%C3%A7+Aksesuarlar%C4%B1">
            Saç aksesuarları
          </Link>
          <Link href="/favoriler">Favorilerim</Link>
        </div>
        <div>
          <h3>Dness dünyası</h3>
          <Link href="/hakkimizda">Hikâyemiz ve mağazamız</Link>
          <a
            href="https://www.trendyol.com/magaza/dness-butik-m-241206?sst=0&sk=1"
            target="_blank"
            rel="noreferrer"
          >
            Trendyol mağazamız <ArrowUpRight size={13} />
          </a>
          <a
            href="https://www.instagram.com/withloveselection/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram <ArrowUpRight size={13} />
          </a>
        </div>
        <div className="footer-location">
          <MapPin size={21} strokeWidth={1.3} />
          <h3>Bir kahve yakınındayız.</h3>
          <p>
            Lion AVM, Bağlıca
            <br />
            Etimesgut, Ankara
          </p>
          <Link href="/hakkimizda" className="text-link">
            Mağazamızı keşfet <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Dness Butik</span>
        <span>Sevgiyle seçildi. ♡</span>
        <span>Tema önizlemesi · Satışa açık değildir.</span>
      </div>
    </footer>
  );
}
