"use client";

import Link from "next/link";
import { BagLines, BagTotal } from "@/components/BagDrawer";
import { things } from "@/lib/format";
import { useStore } from "@/lib/store";

export function CartView() {
  const { bag, count, ready } = useStore();
  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">{ready && count > 0 ? things(count) : "СТИЛЬ"}</p>
        <h1 className="h-xl">Кошик</h1>
      </header>
      {ready && bag.length === 0 ? (
        <div className="empty">
          <p className="h-s">Тут поки порожньо</p>
          <p className="muted">Зазирніть у новинки або фінальний розпродаж.</p>
          <Link href="/catalog?c=new" className="btn btn-dark">
            Новинки
          </Link>
        </div>
      ) : (
        <div className="cart">
          <BagLines />
          <aside className="cart-side">
            <BagTotal />
            <Link href="/checkout" className="btn btn-dark btn-block">
              Оформити замовлення
            </Link>
            <Link href="/catalog" className="btn btn-line btn-block">
              Продовжити покупки
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
