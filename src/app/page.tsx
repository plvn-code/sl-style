import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Rail } from "@/components/Rail";
import { IconArrow, IconPhone, IconPin } from "@/components/Icons";
import { DEPTS, edImg, findCategory, img, newIn, onSale, toCard, type CatId, type Dept } from "@/lib/catalog";
import { site } from "@/lib/site";

const TILES: { dept: Dept; cat: CatId; title?: string }[] = [
  { dept: "women", cat: "outer", title: "Пальта та куртки" },
  { dept: "women", cat: "sets" },
  { dept: "women", cat: "knit" },
  { dept: "women", cat: "dresses" },
  { dept: "men", cat: "outer" },
  { dept: "men", cat: "knit" },
  { dept: "men", cat: "bottoms" },
  { dept: "men", cat: "shoes" },
];

export default function Home() {
  const fresh = newIn().map(toCard);
  const sale = onSale().map(toCard);

  return (
    <>
      <Hero />

      <section className="depts wrap" aria-label="Відділи">
        {DEPTS.map((d, i) => (
          <Link key={d.id} href={`/catalog?d=${d.id}`} className="dept" data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
            <span className="dept-media">
              <Image src={edImg(d.cover)} alt={d.name} fill sizes="(max-width: 760px) 50vw, 48vw" className="zoom-img" />
            </span>
            <span className="dept-name">{d.name}</span>
            <span className="dept-lead">{d.lead}</span>
          </Link>
        ))}
      </section>

      <section className="sec" aria-labelledby="new-h">
        <header className="lux-head wrap" data-reveal>
          <p className="eyebrow">Щойно в магазині</p>
          <h2 id="new-h" className="h-l">
            Новинки
          </h2>
          <Link href="/catalog?c=new" className="lux-link">
            Усі новинки
          </Link>
        </header>
        <Rail cards={fresh} label="Новинки" />
      </section>

      <section className="edit" aria-labelledby="climber-h">
        <div className="edit-media">
          <div className="edit-shot">
            <Image src={edImg("DeywG5rt9ba_0")} alt="Вовняний бомбер CLIMBER B.C." fill sizes="(max-width: 760px) 100vw, 50vw" className="zoom-img" />
          </div>
          <div className="edit-shot hide-s">
            <Image src={edImg("DfAmB_7tUKD_0")} alt="" fill sizes="25vw" className="zoom-img" />
          </div>
        </div>
        <div className="edit-copy" data-reveal>
          <p className="eyebrow">Чоловікам</p>
          <h2 id="climber-h" className="h-l">
            CLIMBER B.C.
          </h2>
          <p className="edit-lead">Нова колекція осінь — зима: вовняні бомбери з пуховим жилетом, двосторонні пуховики, теплі джинси та светри з вовною. Розміри S–3XL.</p>
          <Link href="/catalog?d=men" className="btn btn-line">
            Дивитись колекцію
          </Link>
        </div>
      </section>

      <section className="sec" aria-labelledby="sale-h">
        <header className="lux-head wrap" data-reveal>
          <p className="eyebrow">Фінальний розпродаж</p>
          <h2 id="sale-h" className="h-l">
            −50% і більше
          </h2>
          <Link href="/catalog?c=sale&sort=sale" className="lux-link">
            Усі знижки
          </Link>
        </header>
        <Rail cards={sale} label="Розпродаж" />
      </section>

      <section className="sec" aria-labelledby="cat-h">
        <header className="lux-head wrap" data-reveal>
          <p className="eyebrow">Каталог</p>
          <h2 id="cat-h" className="h-l">
            Обрати категорію
          </h2>
        </header>
        <div className="tiles wrap">
          {TILES.map((t, i) => {
            const c = findCategory(t.dept, t.cat)!;
            return (
              <Link key={`${t.dept}-${t.cat}`} href={`/catalog?d=${t.dept}&c=${t.cat}`} className="tile" data-reveal style={{ "--d": `${(i % 4) * 70}ms` } as React.CSSProperties}>
                <span className="tile-media">
                  <Image src={img(c.cover)} alt="" fill sizes="(max-width: 760px) 50vw, 25vw" className="zoom-img" />
                </span>
                <span className="tile-dept">{t.dept === "women" ? "Жінкам" : "Чоловікам"}</span>
                <span className="tile-name">{t.title ?? c.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="statement" aria-label="Про СТИЛЬ">
        <div className="wrap" data-reveal>
          <p className="eyebrow">{site.signature}</p>
          <p className="statement-h">Стильні образи на кожен день — у преміальній якості</p>
          <p className="statement-row">
            <span>Усе в наявності</span>
            <span>Швидка доставка</span>
            <span>Є обмін</span>
            <span>Примірка в магазині</span>
          </p>
        </div>
      </section>

      <section className="shop" aria-labelledby="shop-h">
        <div className="shop-media">
          <Image src={edImg("DfFiOsYDdbX_3")} alt="Полиці магазину СТИЛЬ" fill sizes="(max-width: 760px) 100vw, 50vw" className="zoom-img" />
        </div>
        <div className="shop-copy" data-reveal>
          <p className="eyebrow">Магазин</p>
          <h2 id="shop-h" className="h-l">
            Чекаємо на примірку
          </h2>
          <dl className="shop-facts">
            <div>
              <dt>Адреса</dt>
              <dd>{site.addressFull}</dd>
            </div>
            <div>
              <dt>Графік</dt>
              <dd>
                {site.hours}
                <br />
                {site.dayOff}
              </dd>
            </div>
            <div>
              <dt>Телефон</dt>
              <dd>
                <a href={site.phoneHref}>{site.phone}</a>
              </dd>
            </div>
          </dl>
          <div className="shop-ctas">
            <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
              <IconPin /> Прокласти маршрут
            </a>
            <a href={site.phoneHref} className="btn btn-line">
              <IconPhone /> Зателефонувати
            </a>
          </div>
          <Link href="/about" className="lux-link">
            Про магазин <IconArrow />
          </Link>
        </div>
      </section>
    </>
  );
}
