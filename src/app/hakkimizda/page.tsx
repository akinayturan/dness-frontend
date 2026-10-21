import Image from "next/image";
import { Instagram, ArrowUpRight, MapPin } from "lucide-react";
export const metadata = { title: "Hikâyemiz ve mağazamız" };
export default function About() {
  return (
    <main id="main" className="wrap about-page">
      <div className="page-intro">
        <p className="eyebrow">MERHABA, BİZ DNESS.</p>
        <h1>
          Güzel şeyler,
          <br />
          <em>sevgiyle başlar.</em>
        </h1>
        <p>
          Takı, aksesuar, hediyelik ve günlük hayatına renk katan küçük
          keşifler.
        </p>
      </div>
      <div className="about-grid">
        <div className="about-photo">
          <Image
            src="/images/hero.jpg"
            alt="Dness Butik aksesuar koleksiyonu"
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
          />
        </div>
        <div>
          <h2>
            Küçük detaylara
            <br />
            <em>inanıyoruz.</em>
          </h2>
          <p>
            Kendini iyi hissettiren bir aksesuarın, sevgiyle seçilen küçük bir
            hediyenin yeri başka. Dness Butik’te bu küçük mutlulukları bir araya
            getiriyoruz.
          </p>
          <p>
            Ürünlerimizi online keşfedebilir, mağazamızda yakından
            tanıyabilirsin.
          </p>
          <div className="store-address">
            <MapPin size={24} />
            <div>
              <h3>Mağazamıza bekleriz.</h3>
              <p>
                Lion AVM, Bağlıca
                <br />
                Etimesgut Blv. 75/3, 06930
                <br />
                Etimesgut / Ankara
              </p>
            </div>
          </div>
          <a
            href="https://www.instagram.com/withloveselection/"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            <Instagram size={18} /> @withloveselection{" "}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </main>
  );
}
