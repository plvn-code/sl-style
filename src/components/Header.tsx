"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DEPTS, categoriesOf, img, type Dept } from "@/lib/catalog";
import { site } from "@/lib/site";
import { useStore } from "@/lib/store";
import { IconBag, IconChevron, IconClose, IconDirect, IconHeart, IconInstagram, IconPhone, IconPin, IconSearch } from "./Icons";
import { Wordmark } from "./Brand";

const NOTES = ["Усі речі в наявності · швидка доставка", "Є обмін", `Магазин у Славуті · ${site.hours.toLowerCase()}`, "Фінальний розпродаж до −50%"];
const NAV = [
  { href: "/catalog?d=women", label: "Жінкам" },
  { href: "/catalog?d=men", label: "Чоловікам" },
  { href: "/catalog?c=new", label: "Новинки" },
];
const NAV_R = [
  { href: "/catalog?c=sale", label: "Sale", accent: true },
  { href: "/about", label: "Магазин" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, openBag, wishlist, ready } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [tab, setTab] = useState<Dept>("women");
  const [note, setNote] = useState(0);
  const [q, setQ] = useState("");
  const overHero = pathname === "/";

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 400 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setNote((n) => (n + 1) % NOTES.length), 4200);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => setMenu(false), [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("is-menu", menu);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [menu]);

  const solid = !overHero || scrolled || menu;

  return (
    <>
      <div className="note" aria-live="off">
        {NOTES.map((n, i) => (
          <span key={n} className={i === note ? "is-on" : ""} aria-hidden={i !== note}>
            {n}
          </span>
        ))}
      </div>

      <header className={`hdr${solid ? " is-solid" : ""}${hidden && !menu ? " is-hidden" : ""}`}>
        <div className="hdr-row">
          <div className="hdr-left">
            <button className="burger" aria-label={menu ? "Закрити меню" : "Меню"} aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
              <span />
              <span />
            </button>
            <nav className="hdr-nav" aria-label="Основне меню">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link href="/" className="hdr-logo" aria-label={`${site.name} — на головну`}>
            <Wordmark />
          </Link>

          <div className="hdr-right">
            <nav className="hdr-nav" aria-label="Додатково">
              {NAV_R.map((n) => (
                <Link key={n.href} href={n.href} className={n.accent ? "is-accent" : ""}>
                  {n.label}
                </Link>
              ))}
            </nav>
            <button className="ico hide-s" aria-label="Пошук" onClick={() => setMenu(true)}>
              <IconSearch />
            </button>
            <Link href="/wishlist" className="ico" aria-label="Обране">
              <IconHeart />
              {ready && wishlist.length > 0 && <i className="dot">{wishlist.length}</i>}
            </Link>
            <button className="ico" aria-label={`Кошик: ${count}`} onClick={openBag}>
              <IconBag />
              {ready && count > 0 && <i className="dot">{count}</i>}
            </button>
          </div>
        </div>
      </header>

      <div className={`menu${menu ? " is-open" : ""}`} aria-hidden={!menu} inert={!menu}>
        <button className="menu-scrim" tabIndex={-1} aria-label="Закрити меню" onClick={() => setMenu(false)} />
        <aside
          className="menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Меню"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setMenu(false);
          }}
        >
          <div className="menu-top">
            <button className="ico" aria-label="Закрити меню" onClick={() => setMenu(false)}>
              <IconClose />
            </button>
            <Wordmark className="menu-logo" />
            <span className="ico" aria-hidden />
          </div>

          <form
            className="menu-search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/catalog${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
              setMenu(false);
            }}
          >
            <IconSearch />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Пальто, светр, CLIMBER…" aria-label="Пошук по каталогу" enterKeyHint="search" />
          </form>

          <div className="menu-tabs" role="tablist" aria-label="Відділ">
            {DEPTS.map((d) => (
              <button key={d.id} role="tab" aria-selected={tab === d.id} className={tab === d.id ? "is-on" : ""} onClick={() => setTab(d.id)}>
                {d.name}
              </button>
            ))}
          </div>

          <nav className="menu-links" aria-label="Категорії" key={tab}>
            <Link href={`/catalog?d=${tab}&c=new`} className="menu-link is-text">
              Новинки
              <IconChevron />
            </Link>
            <Link href={`/catalog?d=${tab}&c=sale`} className="menu-link is-text is-sale">
              Sale
              <IconChevron />
            </Link>
            {categoriesOf(tab).map((c, i) => (
              <Link key={c.id} href={`/catalog?d=${tab}&c=${c.id}`} className="menu-link" style={{ "--i": i } as React.CSSProperties}>
                <span className="menu-thumb">
                  <Image src={img(c.cover)} alt="" fill sizes="48px" />
                </span>
                {c.name}
                <IconChevron />
              </Link>
            ))}
            <Link href={`/catalog?d=${tab}`} className="menu-link is-text is-all">
              Усе для {tab === "women" ? "неї" : "нього"}
              <IconChevron />
            </Link>
          </nav>

          <div className="menu-sub">
            <Link href="/about">Магазин у Славуті</Link>
            <Link href="/info/how-to-order">Як замовити</Link>
            <Link href="/info/delivery">Доставка та оплата</Link>
            <Link href="/info/exchange">Обмін</Link>
            <Link href="/info/sizes">Розміри</Link>
            <Link href="/info/contacts">Контакти</Link>
          </div>

          <div className="menu-contact">
            <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-block">
              <IconDirect /> Написати в Direct
            </a>
            <a href={site.phoneHref} className="menu-row">
              <IconPhone /> {site.phone}
            </a>
            <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="menu-row">
              <IconPin /> {site.addressFull} · {site.hours.toLowerCase()}
            </a>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="menu-row">
              <IconInstagram /> @{site.instagram}
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
