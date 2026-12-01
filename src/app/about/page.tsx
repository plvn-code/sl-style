import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/components/Brand";
import { IconDirect, IconPhone, IconPin } from "@/components/Icons";
import { edImg, img } from "@/lib/catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Магазин у Славуті",
  description: "СТИЛЬ — жіночий одяг і чоловічий одяг CLIMBER B.C. Магазин у Славуті, вул. Соборності, 26. Щодня 11:00–16:00, понеділок — вихідний. Швидка доставка по Україні, є обмін.",
};

const MOSAIC = ["DelSULCDQTd_1", "DffU2qHjevH_4", "DeCCGkgDaIh_0", "Deyplo5jajj_1", "DeWY6B5DQKM_1", "DgGRuKHjR5T_0"];

/** Copy is assembled from the shop's own words (bio and captions). No invented history, founding year or headcount. */
export default function AboutPage() {
  return (
    <div className="about">
      <section className="about-hero">
        <div className="about-hero-media">
          <Image src={edImg("DfFiOsYDdbX_3")} alt="" fill priority sizes="100vw" quality={85} className="about-img" />
        </div>
        <div className="about-hero-copy wrap">
          <h1 className="about-mast">
            <Wordmark />
          </h1>
          <p className="about-sub">Славута · вул. Соборності, 26</p>
        </div>
      </section>

      <section className="about-intro wrap" data-reveal>
        <p className="eyebrow">{site.signature}</p>
        <p className="statement-h">Стильні образи на кожен день. Преміальна якість. Усе — в наявності.</p>
        <p className="about-text">
          СТИЛЬ — магазин жіночого одягу та чоловічого одягу CLIMBER B.C. у Славуті. Пальта і пуховики, трикотаж з вовни мериноса та кашеміру, костюми, джинси та взуття. Ми дбаємо про ваш стиль і комфорт: допоможемо підібрати розмір, забронюємо річ і швидко відправимо по Україні. Є обмін.
        </p>
      </section>

      <section className="about-mosaic wrap" aria-label="Образи СТИЛЬ">
        {MOSAIC.map((id, i) => (
          <div key={id} className="about-tile" data-reveal style={{ "--d": `${(i % 3) * 80}ms` } as React.CSSProperties}>
            <Image src={img(id)} alt="" fill sizes="(max-width: 760px) 50vw, 33vw" className="zoom-img" />
          </div>
        ))}
      </section>

      <section className="about-visit wrap" data-reveal>
        <div className="about-col">
          <p className="eyebrow">Адреса</p>
          <p className="about-big">{site.addressFull}</p>
          <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="lux-link">
            <IconPin /> Відкрити на мапі
          </a>
        </div>
        <div className="about-col">
          <p className="eyebrow">Графік</p>
          <p className="about-big">
            {site.hours}
            <br />
            {site.dayOff}
          </p>
        </div>
        <div className="about-col">
          <p className="eyebrow">Звʼязок</p>
          <p className="about-big">
            <a href={site.phoneHref}>{site.phone}</a>
          </p>
          <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="lux-link">
            <IconDirect /> Усі питання — в Direct
          </a>
        </div>
      </section>

      <section className="about-ctas wrap">
        <Link href="/catalog?d=women" className="btn btn-dark">
          Жінкам
        </Link>
        <Link href="/catalog?d=men" className="btn btn-line">
          Чоловікам
        </Link>
        <a href={site.phoneHref} className="btn btn-line">
          <IconPhone /> Зателефонувати
        </a>
      </section>
    </div>
  );
}
