"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { colorsWord, img, postUrl, type Product } from "@/lib/catalog";
import { money } from "@/lib/format";
import { HELP_SIZE } from "@/lib/order";
import { site } from "@/lib/site";
import { useStore } from "@/lib/store";
import { Price } from "@/components/Price";
import { IconArrow, IconCheck, IconClose, IconDirect, IconHeart, IconInstagram, IconPhone, IconRuler } from "@/components/Icons";

const SET = "Комплект";

export function ProductView({ product: p, crumbs }: { product: Product; crumbs: { href: string; label: string }[] }) {
  const { add, wishlist, toggleWish, ready } = useStore();
  const hasParts = p.parts.length > 0;
  const setPrice = hasParts ? p.parts.reduce((s, x) => s + x.price, 0) : 0;
  const setOld = hasParts && p.parts.every((x) => x.old) ? p.parts.reduce((s, x) => s + (x.old ?? 0), 0) : null;
  const [part, setPart] = useState<string>(hasParts ? SET : "");
  const piece = p.parts.find((x) => x.name === part) ?? null;
  const sizes = piece ? piece.sizes : p.sizes;
  const price = hasParts ? (piece ? piece.price : setPrice) : p.price;
  const old = hasParts ? (piece ? piece.old : setOld) : p.old;

  const [size, setSize] = useState<string | null>(sizes.length === 1 ? sizes[0] : null);
  const [color, setColor] = useState<string>(p.colors.find((c) => c.photos.length)?.name ?? p.colors[0].name);
  const [warn, setWarn] = useState(false);
  const [slide, setSlide] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const [showBar, setShowBar] = useState(false);
  const [added, setAdded] = useState(false);
  const gallery = useRef<HTMLDivElement>(null);
  const buyRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const current = p.colors.find((c) => c.name === color)!;
  const photos = current.photos.length ? current.photos : p.colors.find((c) => c.photos.length)!.photos;
  const wished = ready && wishlist.includes(p.slug);
  const sizeOptions = sizes.length ? [...sizes, HELP_SIZE] : [HELP_SIZE];

  const pickColor = (name: string) => {
    setColor(name);
    setSlide(0);
    gallery.current?.scrollTo({ left: 0, top: 0, behavior: "smooth" });
  };
  const pickPart = (name: string) => {
    setPart(name);
    const next = p.parts.find((x) => x.name === name)?.sizes ?? p.sizes;
    setSize((s) => (s && (next.includes(s) || s === HELP_SIZE) ? s : next.length === 1 ? next[0] : null));
  };

  useEffect(() => {
    const el = buyRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", zoom !== null);
    if (zoom === null) return;
    const el = zoomRef.current;
    if (el) el.scrollLeft = zoom * el.clientWidth;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [zoom]);

  const onScroll = () => {
    const el = gallery.current;
    if (!el) return;
    setSlide(Math.round(el.scrollLeft / el.clientWidth));
  };

  const buy = () => {
    if (!size) {
      setWarn(true);
      document.getElementById("opts")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const realSize = size === HELP_SIZE ? "" : size;
    if (hasParts && !piece) {
      p.parts.forEach((x, i) => add({ slug: p.slug, name: p.name, part: x.name, price: x.price, size: x.sizes.includes(realSize) ? realSize : "", color, photo: photos[0] }, i === p.parts.length - 1));
    } else {
      add({ slug: p.slug, name: p.name, part: piece?.name ?? "", price: price ?? null, size: realSize, color, photo: photos[0] });
    }
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="pdp">
      <div className="pdp-gallery">
        <div key={color} className="pdp-track" ref={gallery} onScroll={onScroll} aria-label={`Фото: ${p.name}`}>
          {photos.map((id, i) => (
            <button key={id} className="pdp-shot" onClick={() => setZoom(i)} aria-label={`Збільшити фото ${i + 1}`}>
              <Image src={img(id)} alt={i === 0 ? p.name : ""} fill priority={i === 0} sizes="(max-width: 960px) 100vw, 30vw" quality={85} className="pdp-img" />
            </button>
          ))}
        </div>
        {photos.length > 1 && (
          <div className="pdp-dots" aria-hidden>
            {photos.map((id, i) => (
              <i key={id} className={i === slide ? "is-on" : ""} />
            ))}
          </div>
        )}
      </div>

      <div className="pdp-info">
        <div className="pdp-sticky">
          <nav className="crumbs" aria-label="Навігація">
            {crumbs.map((c, i) => (
              <span key={c.href}>
                {i > 0 && <i>/</i>}
                <Link href={c.href}>{c.label}</Link>
              </span>
            ))}
          </nav>
          {p.brand && <p className="pdp-brand">{p.brand}</p>}
          <h1 className="pdp-name">{p.name}</h1>
          <Price price={price} old={old} className="pdp-price" />
          {hasParts && !piece && <p className="pdp-note">Ціна за комплект. Кожну річ можна взяти окремо.</p>}

          <div id="opts">
            {hasParts && (
              <div className="pdp-opt">
                <p className="pdp-label">Що берете</p>
                <div className="pdp-parts" role="radiogroup" aria-label="Річ із комплекту">
                  {[{ name: SET, price: setPrice }, ...p.parts].map((x) => (
                    <button key={x.name} role="radio" aria-checked={part === x.name} className={`part${part === x.name ? " is-on" : ""}`} onClick={() => pickPart(x.name)}>
                      <span>{x.name}</span>
                      <span>{money(x.price)}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pdp-opt">
              <p className="pdp-label">
                Колір: <b>{color}</b>
                {p.colors.length > 1 && (
                  <span className="pdp-cnt">
                    {p.colors.length} {colorsWord(p.colors.length)}
                  </span>
                )}
              </p>
              <div className="swatches" role="radiogroup" aria-label="Колір">
                {p.colors.map((c) => (
                  <button key={c.name} role="radio" aria-checked={color === c.name} aria-label={c.name} title={c.name} className={`swatch${color === c.name ? " is-on" : ""}`} onClick={() => pickColor(c.name)} style={{ "--c": c.hex } as React.CSSProperties}>
                    <i />
                  </button>
                ))}
              </div>
              {!current.photos.length && <p className="pdp-note">Фото цього кольору надішлемо в Direct.</p>}
            </div>

            <div className="pdp-opt">
              <p className="pdp-label">
                Розмір {warn && !size && <span className="warn">— оберіть розмір</span>}
                <Link href="/info/sizes" className="pdp-guide">
                  <IconRuler /> Таблиця розмірів
                </Link>
              </p>
              <div className="pdp-sizes" role="radiogroup" aria-label="Розмір">
                {sizeOptions.map((s) => (
                  <button key={s} role="radio" aria-checked={size === s} className={`size${size === s ? " is-on" : ""}${s === HELP_SIZE ? " is-help" : ""}`} onClick={() => (setSize(s), setWarn(false))}>
                    {s}
                  </button>
                ))}
              </div>
              {!sizes.length && <p className="pdp-note">Наявні розміри підкажемо в Direct або за телефоном.</p>}
            </div>
          </div>

          <div className="pdp-buy" ref={buyRef}>
            <button className={`btn btn-dark btn-block${added ? " is-done" : ""}`} onClick={buy}>
              {added ? (
                <>
                  <IconCheck /> Додано в кошик
                </>
              ) : (
                <>Додати в кошик</>
              )}
            </button>
            <button className={`btn btn-line btn-square${wished ? " is-on" : ""}`} aria-label={wished ? "Прибрати з обраного" : "Додати в обране"} aria-pressed={wished} onClick={() => toggleWish(p.slug)}>
              <IconHeart filled={wished} />
            </button>
          </div>
          <div className="pdp-links">
            <a href={site.directUrl} target="_blank" rel="noopener noreferrer">
              <IconDirect /> Забронювати розмір у Direct
            </a>
            <a href={site.phoneHref}>
              <IconPhone /> {site.phone}
            </a>
          </div>

          <ul className="pdp-perks">
            <li>В наявності в магазині</li>
            <li>Швидка доставка по Україні</li>
            <li>Є обмін</li>
          </ul>

          <p className="pdp-lead">{p.lead}</p>

          <div className="acc">
            <details open>
              <summary>Деталі</summary>
              <ul className="acc-list">
                {p.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
                {p.colors.length > 1 && <li>Кольори: {p.colors.map((c) => c.name.toLowerCase()).join(", ")}</li>}
                {hasParts && p.parts.map((x) => <li key={x.name}>{`${x.name}: ${money(x.price)}${x.old ? ` (було ${money(x.old)})` : ""} · ${x.sizes.join(", ")}`}</li>)}
              </ul>
              <a className="acc-link" href={postUrl(p.source)} target="_blank" rel="noopener noreferrer">
                <IconInstagram /> Більше фото та відео в Instagram
              </a>
            </details>
            <details>
              <summary>Доставка та оплата</summary>
              <p>
                Відправляємо швидко по всій Україні або чекаємо на примірку в магазині в Славуті ({site.address}, {site.hours.toLowerCase()}). Після підтвердження наявності менеджер узгодить оплату. <Link href="/info/delivery">Детальніше</Link>
              </p>
            </details>
            <details>
              <summary>Обмін</summary>
              <p>
                Розмір не підійшов — допоможемо обміняти. Напишіть нам у Direct або зателефонуйте. <Link href="/info/exchange">Детальніше</Link>
              </p>
            </details>
          </div>
        </div>
      </div>

      <div className={`buybar${showBar ? " is-on" : ""}`} aria-hidden={!showBar}>
        <div className="buybar-info">
          <span>{p.name}</span>
          <span>{[price !== null ? money(price) : "ціну уточнимо", color, size && size !== HELP_SIZE ? size : null].filter(Boolean).join(" · ")}</span>
        </div>
        <button className="btn btn-dark" onClick={buy} tabIndex={showBar ? 0 : -1}>
          {added ? <IconCheck /> : "В кошик"}
        </button>
      </div>

      {zoom !== null && (
        <div className="zoom" role="dialog" aria-modal="true" aria-label="Перегляд фото">
          <button className="zoom-x ico" aria-label="Закрити" onClick={() => setZoom(null)}>
            <IconClose />
          </button>
          <div className="zoom-track" ref={zoomRef}>
            {photos.map((id) => (
              <div key={id} className="zoom-item">
                <Image src={img(id)} alt="" fill sizes="100vw" quality={90} className="zoom-img-full" />
              </div>
            ))}
          </div>
          <p className="zoom-hint">
            Гортайте <IconArrow />
          </p>
        </div>
      )}
    </div>
  );
}
