"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SORTS, type Query } from "@/lib/catalog";
import { IconClose } from "@/components/Icons";

export function CatalogTools({ q, sizes, brands }: { q: Query; sizes: string[]; brands: string[] }) {
  const [open, setOpen] = useState(false);
  const [cols, setCols] = useState<1 | 2>(2);
  // the sheet lives in <body>: the sticky bar has backdrop-filter, which would trap position:fixed
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.querySelector("[data-grid]")?.setAttribute("data-cols", String(cols));
  }, [cols]);

  // keep the active chip visible on phones (the chip row scrolls sideways)
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(".chips .is-on");
    const row = el?.parentElement;
    if (el && row) row.scrollLeft = el.offsetLeft - row.offsetLeft - (row.clientWidth - el.offsetWidth) / 2;
  }, [q.c, q.d]);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", open);
    return () => document.documentElement.classList.remove("is-locked");
  }, [open]);

  const link = (patch: Partial<Query>) => {
    const next = { ...q, ...patch };
    const p = new URLSearchParams();
    (Object.keys(next) as (keyof Query)[]).forEach((k) => next[k] && p.set(k, next[k]!));
    const s = p.toString();
    return `/catalog${s ? `?${s}` : ""}`;
  };
  const active = [q.size, q.brand, q.sort].filter(Boolean).length;
  const sortName = SORTS.find((s) => s.id === (q.sort ?? ""))?.name;

  return (
    <div className="tools wrap">
      <button className="tools-btn" onClick={() => setOpen(true)} aria-haspopup="dialog">
        Фільтри{active > 0 && <sup>{active}</sup>}
      </button>
      <span className="tools-sort">{sortName}</span>
      <div className="tools-cols" role="group" aria-label="Вигляд сітки">
        <button className={cols === 1 ? "is-on" : ""} aria-label="Одна колонка" aria-pressed={cols === 1} onClick={() => setCols(1)}>
          <i />
        </button>
        <button className={cols === 2 ? "is-on" : ""} aria-label="Дві колонки" aria-pressed={cols === 2} onClick={() => setCols(2)}>
          <i />
          <i />
        </button>
      </div>

      {mounted &&
        createPortal(
          <div className={`sheet${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
            <button className="sheet-scrim" tabIndex={-1} aria-label="Закрити" onClick={() => setOpen(false)} />
            <div className="sheet-panel" role="dialog" aria-modal="true" aria-label="Фільтри">
              <div className="drawer-head">
                <p className="eyebrow">Фільтри</p>
                <button className="ico" aria-label="Закрити" onClick={() => setOpen(false)}>
                  <IconClose />
                </button>
              </div>
              <div className="sheet-body" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
                <fieldset>
                  <legend>Сортування</legend>
                  <div className="opt-col">
                    {SORTS.map((s) => (
                      <Link key={s.id} href={link({ sort: s.id || undefined })} className={`opt-line${(q.sort ?? "") === s.id ? " is-on" : ""}`}>
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </fieldset>
                {sizes.length > 0 && (
                  <fieldset>
                    <legend>Розмір</legend>
                    <div className="opt-row">
                      {sizes.map((s) => (
                        <Link key={s} href={link({ size: q.size === s ? undefined : s })} className={`opt${q.size === s ? " is-on" : ""}`}>
                          {s}
                        </Link>
                      ))}
                    </div>
                  </fieldset>
                )}
                {brands.length > 0 && (
                  <fieldset>
                    <legend>Бренд</legend>
                    <div className="opt-row">
                      {brands.map((b) => (
                        <Link key={b} href={link({ brand: q.brand === b ? undefined : b })} className={`opt${q.brand === b ? " is-on" : ""}`}>
                          {b}
                        </Link>
                      ))}
                    </div>
                  </fieldset>
                )}
              </div>
              <div className="sheet-foot">
                <Link href={link({ size: undefined, brand: undefined, sort: undefined })} className="btn btn-line" onClick={() => setOpen(false)}>
                  Скинути
                </Link>
                <button className="btn btn-dark" onClick={() => setOpen(false)}>
                  Показати
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
