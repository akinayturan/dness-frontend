"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  useCallback,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Plus, Minus, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { products, money } from "@/lib/catalog";

type Line = { id: string; quantity: number };
type Store = {
  lines: Line[];
  favorites: string[];
  add: (id: string, quantity?: number) => void;
  change: (id: string, quantity: number) => void;
  toggleFavorite: (id: string) => void;
  openCart: () => void;
  ready: boolean;
};
const Context = createContext<Store | null>(null);
export function useStore() {
  const value = useContext(Context);
  if (!value) throw new Error("StoreProvider is required");
  return value;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(
        localStorage.getItem("dness-store-v1") || "{}",
      );
      if (saved && typeof saved === "object") {
        const data = saved as { lines?: unknown; favorites?: unknown };
        if (Array.isArray(data.lines))
          setLines(
            data.lines.filter(
              (v): v is Line =>
                !!v &&
                typeof v === "object" &&
                typeof v.id === "string" &&
                products.some((p) => p.id === v.id) &&
                Number.isInteger(v.quantity) &&
                v.quantity > 0 &&
                v.quantity <= 20,
            ),
          );
        if (Array.isArray(data.favorites))
          setFavorites(
            data.favorites.filter(
              (v): v is string =>
                typeof v === "string" && products.some((p) => p.id === v),
            ),
          );
      }
    } catch {
      /* An unavailable browser store does not prevent browsing. */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem(
          "dness-store-v1",
          JSON.stringify({ lines, favorites }),
        );
      } catch {
        /* Keep this session usable when storage is disabled. */
      }
    }
  }, [lines, favorites, ready]);
  useEffect(() => {
    if (cartOpen) {
      dialog.current?.showModal();
      document.body.style.overflow = "hidden";
    } else {
      dialog.current?.close();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen]);
  const change = useCallback(
    (id: string, quantity: number) =>
      setLines((current) =>
        quantity <= 0
          ? current.filter((l) => l.id !== id)
          : current.map((l) =>
              l.id === id ? { ...l, quantity: Math.min(20, quantity) } : l,
            ),
      ),
    [],
  );
  const add = useCallback((id: string, quantity = 1) => {
    if (!products.some((p) => p.id === id)) return;
    setLines((current) =>
      current.some((l) => l.id === id)
        ? current.map((l) =>
            l.id === id
              ? { ...l, quantity: Math.min(20, l.quantity + quantity) }
              : l,
          )
        : [...current, { id, quantity: Math.min(20, quantity) }],
    );
    setCartOpen(true);
  }, []);
  const total = lines.reduce(
    (sum, l) =>
      sum + (products.find((p) => p.id === l.id)?.price || 0) * l.quantity,
    0,
  );
  return (
    <Context.Provider
      value={{
        lines,
        favorites,
        add,
        change,
        toggleFavorite: (id) =>
          setFavorites((current) =>
            current.includes(id)
              ? current.filter((x) => x !== id)
              : [...current, id],
          ),
        openCart: () => setCartOpen(true),
        ready,
      }}
    >
      {children}
      <dialog
        className="cart-dialog"
        ref={dialog}
        aria-labelledby="cart-title"
        onCancel={() => setCartOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setCartOpen(false);
        }}
      >
        <div className="cart-panel">
          <div className="cart-heading">
            <div>
              <p className="eyebrow">KÜÇÜK MUTLULUKLARIN</p>
              <h2 id="cart-title">
                Sepetim{" "}
                <span>({lines.reduce((s, l) => s + l.quantity, 0)})</span>
              </h2>
            </div>
            <button
              className="icon-button"
              aria-label="Sepeti kapat"
              onClick={() => setCartOpen(false)}
            >
              <X />
            </button>
          </div>
          {lines.length ? (
            <>
              <div className="cart-lines">
                {lines.map((l) => {
                  const p = products.find((p) => p.id === l.id)!;
                  return (
                    <article key={l.id} className="cart-line">
                      <Link
                        href={`/urun/${p.id}`}
                        onClick={() => setCartOpen(false)}
                      >
                        <Image
                          src={p.image}
                          alt={p.name}
                          width={88}
                          height={110}
                        />
                      </Link>
                      <div>
                        <Link
                          href={`/urun/${p.id}`}
                          onClick={() => setCartOpen(false)}
                        >
                          {p.name}
                        </Link>
                        <p>{money(p.price)}</p>
                        <div className="quantity">
                          <button
                            aria-label={`${p.name} adedini azalt`}
                            onClick={() => change(l.id, l.quantity - 1)}
                          >
                            <Minus size={14} />
                          </button>
                          <span>{l.quantity}</span>
                          <button
                            disabled={l.quantity >= 20}
                            aria-label={`${p.name} adedini artır`}
                            onClick={() => change(l.id, l.quantity + 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      <button
                        className="icon-button remove-line"
                        aria-label={`${p.name} sepetten çıkar`}
                        onClick={() => change(l.id, 0)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </article>
                  );
                })}
              </div>
              <div className="cart-summary">
                <div>
                  <span>Ürünler toplamı</span>
                  <strong>{money(total)}</strong>
                </div>
                <p className="preview-note">
                  Tema önizlemesi. Ödeme ve sipariş oluşturma henüz açık değil.
                  Fiyatlar ve stoklar canlı veri değildir.
                </p>
                <button className="button checkout-disabled" disabled>
                  Ödeme yakında <ArrowRight size={17} />
                </button>
                <button
                  className="text-link continue-shopping"
                  onClick={() => setCartOpen(false)}
                >
                  Keşfetmeye devam et
                </button>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <ShoppingBag size={42} strokeWidth={1} />
              <h3>Biraz mutluluğa yer var.</h3>
              <p>Sevdiğin detayları keşfet, sepetine ekle.</p>
              <Link
                href="/urunler"
                className="button"
                onClick={() => setCartOpen(false)}
              >
                Koleksiyonu keşfet <ArrowRight size={17} />
              </Link>
            </div>
          )}
        </div>
      </dialog>
    </Context.Provider>
  );
}
