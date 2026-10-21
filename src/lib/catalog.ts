export type Category =
  "Tümü" | "Takı" | "Saç Aksesuarları" | "Kozmetik" | "Hediyelik";
export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  gallery: string[];
  label?: string;
  description: string;
  source: string;
};

export const categories: Category[] = [
  "Tümü",
  "Takı",
  "Saç Aksesuarları",
  "Kozmetik",
  "Hediyelik",
];
// Prices are presentation data observed on the public storefront, not a live feed.
export const products: Product[] = [
  {
    id: "biber-halka-kupe",
    name: "Kırmızı Biber Halka Küpe",
    category: "Takı",
    price: 390,
    image: "/images/earrings.jpg",
    gallery: ["/images/earrings.jpg"],
    label: "Gözümüz üzerinde",
    description:
      "Altın rengi halka ve kırmızı biber figürü. Günlük kombinine küçük, renkli bir dokunuş.",
    source:
      "https://www.trendyol.com/genel-markalar/kirmizi-aci-biber-figurlu-gold-halka-kupe-p-1205604214",
  },
  {
    id: "su-yolu-bileklik",
    name: "Işıltılı Su Yolu Bileklik",
    category: "Takı",
    price: 190,
    image: "/images/bracelet.jpg",
    gallery: ["/images/bracelet.jpg", "/images/bracelet-detail.jpg"],
    label: "Zamansız seçim",
    description:
      "Altın rengi, taş detaylı esnek su yolu bileklik. Tek başına zarif, diğer takılarınla birlikte sana özel.",
    source:
      "https://www.trendyol.com/genel-markalar/tasli-gold-renkli-esnek-su-yolu-bileklik-p-1214580422",
  },
  {
    id: "deniz-temali-toka",
    name: "Deniz Esintisi Toka Seti",
    category: "Saç Aksesuarları",
    price: 280,
    image: "/images/sea-clips.jpg",
    gallery: ["/images/sea-clips.jpg"],
    label: "Yeni keşif",
    description:
      "Deniz temalı figürlerin bir araya geldiği Kore stil toka seti. Saçlarına tatlı bir yaz hatırası.",
    source:
      "https://www.trendyol.com/genel-markalar/kore-stil-deniz-temali-toka-seti-p-1205600900",
  },
  {
    id: "sedef-toka-seti",
    name: "Sedef Dokunuşu Toka Seti",
    category: "Saç Aksesuarları",
    price: 280,
    image: "/images/shell-clips.jpg",
    gallery: ["/images/shell-clips.jpg"],
    description:
      "Denizden ilham alan detaylar, yumuşak renkler ve birlikte kullanabileceğin küçük dokunuşlar.",
    source:
      "https://www.trendyol.com/genel-markalar/kore-stil-deniz-temali-toka-seti-p-1205600921",
  },
  {
    id: "cicek-toka-seti",
    name: "Küçük Mutluluklar Toka Seti",
    category: "Saç Aksesuarları",
    price: 280,
    image: "/images/flower-clips.jpg",
    gallery: ["/images/flower-clips.jpg"],
    label: "Biraz neşe",
    description:
      "Günün her anına eşlik eden çoklu toka seti. İster birlikte ister tek tek kullan, kendi stilini oluştur.",
    source:
      "https://www.trendyol.com/genel-markalar/kore-model-coklu-toka-seti-p-1205599727",
  },
  {
    id: "pastel-toka-seti",
    name: "Pastel Rüyalar Toka Seti",
    category: "Saç Aksesuarları",
    price: 280,
    image: "/images/pastel-clips.jpg",
    gallery: ["/images/pastel-clips.jpg"],
    description:
      "Yumuşak tonlarda, Kore stil çoklu toka seti. Kendine ya da sevdiğin birine küçük bir mutluluk.",
    source:
      "https://www.trendyol.com/genel-markalar/kore-model-coklu-toka-seti-p-1205599738",
  },
];

export const money = (value: number) =>
  new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(value);
