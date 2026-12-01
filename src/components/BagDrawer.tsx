"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { img } from "@/lib/catalog";
import { money, things } from "@/lib/format";
import { useStore } from "@/lib/store";
import { IconClose, IconMinus, IconPlus } from "./Icons";

export function BagLines() {
  const { bag, setQty, remove, closeBag } = useStore();
  return (
    <ul className="lines">
      {bag.map((l) => (
        <li key={l.key} className="line">
          <Link href={`/product/${l.slug}`} className="line-img" onClick={closeBag}>
            <Image src={img(l.photo)} alt={l.name} fill sizes="96px" />
          </Link>
          <div className="line-body">
            <div className="line-top">
              <Link href={`/product/${l.slug}`} className="line-name" onClick={closeBag}>
                {l.part ? `${l.part} · ${l.name}` : l.name}
              </Link>
              <button className="line-x" aria-label={`Видалити ${l.name}`} onClick={() => remove(l.key)}>
                <IconClose />
              </button>
            </div>
            <p className="line-opt">{[l.color, l.size ? `розмір ${l.size}` : "розмір підберемо"].filter(Boolean).join(" · ")}</p>
            <div className="line-bottom">
              <div className="qty" role="group" aria-label="Кількість">
                <button aria-label="Менше" onClick={() => setQty(l.key, l.qty - 1)}>
                  <IconMinus />
                </button>
                <span aria-live="polite">{l.qty}</span>
                <button aria-label="Більше" onClick={() => setQty(l.key, l.qty + 1)} disabled={l.qty >= 9}>
                  <IconPlus />
                </button>
              </div>
              <span className="line-price">{l.price === null ? "ціну уточнимо" : money(l.price * l.qty)}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function BagTotal() {
  const { count, total, unpriced } = useStore();
  return (
    <div className="sum">
      <div className="sum-row">
        <span>{things(count)}</span>
        <span>{money(total)}</span>
      </div>
      <div className="sum-row is-total">
        <span>Разом</span>
        <strong>
          {money(total)}
          {unpriced && " + уточнимо"}
        </strong>
      </div>
      <p className="muted small">Доставка — за тарифами перевізника. Менеджер підтвердить наявність і розмір перед оплатою.</p>
    </div>
  );
}

export function BagDrawer() {
  const { bag, bagOpen, closeBag, count } = useStore();

  useEffect(() => {
    if (!bagOpen) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && closeBag();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [bagOpen, closeBag]);

  return (
    <div className={`drawer${bagOpen ? " is-open" : ""}`} aria-hidden={!bagOpen} inert={!bagOpen}>
      <button className="drawer-scrim" aria-label="Закрити кошик" onClick={closeBag} tabIndex={-1} />
      <aside className="drawer-panel" role="dialog" aria-modal="true" aria-label="Кошик">
        <div className="drawer-head">
          <p className="eyebrow">Кошик{count > 0 && ` · ${things(count)}`}</p>
          <button className="ico" aria-label="Закрити" onClick={closeBag}>
            <IconClose />
          </button>
        </div>
        {bag.length === 0 ? (
          <div className="drawer-empty">
            <p className="h-s">Кошик порожній</p>
            <p className="muted">Почніть з новинок або фінального розпродажу.</p>
            <Link href="/catalog?c=new" className="btn btn-dark" onClick={closeBag}>
              Новинки
            </Link>
            <Link href="/catalog?c=sale" className="btn btn-line" onClick={closeBag}>
              Sale до −50%
            </Link>
          </div>
        ) : (
          <>
            <div className="drawer-body">
              <BagLines />
            </div>
            <div className="drawer-foot">
              <BagTotal />
              <Link href="/checkout" className="btn btn-dark btn-block" onClick={closeBag}>
                Оформити замовлення
              </Link>
              <Link href="/cart" className="btn btn-line btn-block" onClick={closeBag}>
                Переглянути кошик
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
