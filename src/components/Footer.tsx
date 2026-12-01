import Link from "next/link";
import { DEPTS, categoriesOf } from "@/lib/catalog";
import { site } from "@/lib/site";
import { Wordmark } from "./Brand";
import { IconDirect, IconInstagram, IconPhone, IconPin } from "./Icons";

export function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr-cta wrap">
        <p className="eyebrow">Особиста консультація</p>
        <p className="ftr-cta-h">Підберемо розмір і образ</p>
        <p className="muted">Надішліть скрін речі або свої параметри — відповімо в Direct або за телефоном.</p>
        <div className="ftr-cta-row">
          <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
            <IconDirect /> Написати в Direct
          </a>
          <a href={site.phoneHref} className="btn btn-line">
            <IconPhone /> {site.phone}
          </a>
        </div>
      </div>

      <div className="ftr-grid wrap">
        {DEPTS.map((d) => (
          <nav key={d.id} className="ftr-col" aria-label={d.name}>
            <p className="ftr-h">{d.name}</p>
            <Link href={`/catalog?d=${d.id}&c=new`}>Новинки</Link>
            {categoriesOf(d.id).map((c) => (
              <Link key={c.id} href={`/catalog?d=${d.id}&c=${c.id}`}>
                {c.name}
              </Link>
            ))}
            <Link href={`/catalog?d=${d.id}&c=sale`}>Sale</Link>
          </nav>
        ))}
        <nav className="ftr-col" aria-label="Покупцям">
          <p className="ftr-h">Покупцям</p>
          <Link href="/info/how-to-order">Як замовити</Link>
          <Link href="/info/delivery">Доставка та оплата</Link>
          <Link href="/info/exchange">Обмін</Link>
          <Link href="/info/sizes">Розміри</Link>
          <Link href="/wishlist">Обране</Link>
        </nav>
        <div className="ftr-col">
          <p className="ftr-h">Магазин</p>
          <a href={site.mapUrl} target="_blank" rel="noopener noreferrer">
            <IconPin /> {site.addressFull}
          </a>
          <span>
            {site.hours}
            <br />
            {site.dayOff}
          </span>
          <a href={site.phoneHref}>
            <IconPhone /> {site.phone}
          </a>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
            <IconInstagram /> @{site.instagram}
          </a>
        </div>
      </div>

      <div className="ftr-end">
        <Wordmark className="ftr-logo" />
        <p className="ftr-sign">{site.signature}</p>
        <p className="ftr-copy">© {new Date().getFullYear()} СТИЛЬ · Славута</p>
      </div>
    </footer>
  );
}
