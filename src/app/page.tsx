import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Heart,
  Gift,
  Flower2,
  Instagram,
} from "lucide-react";
import { ProductCard } from "@/components/products";
import { products } from "@/lib/catalog";

export default function Home() {
  return (
    <main id="main">
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow">
            <span /> ÖZENLE SEÇİLDİ, SEVGİYLE SUNULDU
          </p>
          <h1>
            Küçük detaylar,
            <br />
            <em>kocaman</em>
            <br />
            mutluluklar<span className="title-dot">.</span>
          </h1>
          <p className="hero-description">
            Bazen bir çift küpe, bazen saçındaki küçük bir toka.
            <br className="desktop-break" /> Kendini iyi hissettiren o detay,
            burada seni bekliyor.
          </p>
          <Link href="/urunler" className="button">
            Koleksiyonu keşfet <ArrowUpRight size={18} />
          </Link>
          <div className="hero-note">
            <span className="hand-heart">♡</span> Kendine küçük bir iyilik yap.
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-image">
            <Image
              src="/images/hero.jpg"
              alt="Dness Butik koleksiyonundan altın rengi takılar ve inci detaylı saç aksesuarları"
              fill
              sizes="(max-width: 700px) 100vw, 55vw"
              priority
            />
            <span className="photo-caption">HER GÜNE BİRAZ IŞILTI</span>
          </div>
          <div className="round-stamp">
            <Sparkles size={25} />
            <span>
              KÜÇÜK ŞEYLERİ
              <br />
              SEVİYORUZ
            </span>
          </div>
          <div className="hero-tag">
            <span>Senin gibi,</span>
            <em>kendine özel.</em>
            <span className="tag-star">✳</span>
          </div>
        </div>
        <a href="#kesfet" className="scroll-note">
          <ArrowDown size={15} /> Biraz aşağıda, çok güzel şeyler var
        </a>
      </section>
      <div className="marquee" aria-label="Dness koleksiyonları">
        <span>İçinden geldiği gibi</span>
        <Flower2 />
        <span>Biraz renk, biraz ışıltı</span>
        <Flower2 />
        <span>Her detayda sen</span>
        <Flower2 />
        <span>Sevgiyle, Dness</span>
        <Flower2 />
      </div>
      <section className="wrap section" id="kesfet">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SENİN KÜÇÜK DÜNYAN</p>
            <h2>
              Bugün neye <em>kalbin kaydı?</em>
            </h2>
          </div>
          <p>Stilini tamamlayan küçük keşifler.</p>
        </div>
        <div className="category-grid">
          <Link
            href="/urunler?kategori=Tak%C4%B1"
            className="category-card category-jewelry"
          >
            <Image
              src="/images/bracelet-detail.jpg"
              alt="Altın rengi taşlı bileklik"
              fill
              sizes="(max-width: 700px) 50vw, 35vw"
            />
            <div>
              <span>Bir parça ışıltı</span>
              <h3>
                Takı <ArrowUpRight />
              </h3>
            </div>
          </Link>
          <Link
            href="/urunler?kategori=Sa%C3%A7+Aksesuarlar%C4%B1"
            className="category-card category-hair"
          >
            <Image
              src="/images/sea-clips.jpg"
              alt="Deniz figürlü saç aksesuarları"
              fill
              sizes="(max-width: 700px) 50vw, 35vw"
            />
            <div>
              <span>Saçlarına küçük bir dokunuş</span>
              <h3>
                Saç aksesuarları <ArrowUpRight />
              </h3>
            </div>
          </Link>
          <Link
            href="/urunler?hediye=1"
            className="category-card category-gift"
          >
            <div className="gift-art">
              <Gift strokeWidth={0.8} />
              <span className="gift-spark">✳</span>
            </div>
            <div>
              <span>Birini gülümset</span>
              <h3>
                Hediye seçkisi <ArrowUpRight />
              </h3>
            </div>
          </Link>
        </div>
      </section>
      <section className="wrap section product-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">TANIŞTIRMAYI ÇOK İSTEDİK</p>
            <h2>
              Seçtik, sevdik, <em>seninle paylaştık.</em>
            </h2>
          </div>
          <Link href="/urunler" className="text-link">
            Tüm ürünleri gör <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
      <section className="story wrap">
        <div className="story-photo">
          <Image
            src="/images/story.jpg"
            alt="Dness Butik’in inci, sedef ve altın tonlarındaki aksesuar seçkisi"
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
          />
        </div>
        <div className="story-copy">
          <Heart size={30} strokeWidth={1} />
          <p className="eyebrow">BİZİM HİKÂYEMİZ, SENİN DETAYLARIN</p>
          <h2>
            Güzel şeyler,
            <br />
            <em>sevgiyle başlar.</em>
          </h2>
          <p>
            Dness, hayatın içindeki küçük güzelliklere bir davet. Bazen kendine
            aldığın bir hediye, bazen sevdiklerinle paylaştığın bir mutluluk.
          </p>
          <p>
            Biz bu küçük detayları seçmeyi seviyoruz.
            <br />
            Senin onlarla kendi hikâyeni yazmanı daha çok.
          </p>
          <Link href="/hakkimizda" className="text-link">
            Dness’i tanı <ArrowUpRight size={17} />
          </Link>
          <span className="signature">Sevgiyle, Dness</span>
        </div>
      </section>
      <section className="instagram-section wrap">
        <div>
          <Instagram size={23} />
          <p className="eyebrow">İLHAM AKIŞINA KATIL</p>
          <h2>
            Biraz daha <em>yakın olalım.</em>
          </h2>
          <p>Yeni keşifler, küçük detaylar ve mağazamızdan anlar.</p>
        </div>
        <a
          href="https://www.instagram.com/withloveselection/"
          target="_blank"
          rel="noreferrer"
          className="button button-outline"
        >
          @withloveselection <ArrowUpRight size={17} />
        </a>
      </section>
    </main>
  );
}
