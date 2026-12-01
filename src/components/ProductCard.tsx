"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { colorsWord, img, type Card } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import { IconHeart } from "./Icons";
import { Price } from "./Price";

const MAX_DOTS = 5;

export function ProductCard({ card, priority = false, sizes = "(max-width: 760px) 50vw, 25vw" }: { card: Card; priority?: boolean; sizes?: string }) {
  const { wishlist, toggleWish, ready } = useStore();
  const [peek, setPeek] = useState<string | null>(null);
  const href = `/product/${card.slug}`;
  const wished = ready && wishlist.includes(card.slug);

  return (
    <article className="card">
      <Link href={href} className="card-media" aria-label={card.name}>
        <Image src={img(card.photos[0])} alt={card.name} fill sizes={sizes} priority={priority} className="card-img" />
        {card.photos[1] && <Image src={img(card.photos[1])} alt="" fill sizes={sizes} className="card-img card-img-2" aria-hidden />}
        {peek && <Image key={peek} src={img(peek)} alt="" fill sizes={sizes} className="card-img card-img-peek" aria-hidden />}
        {(card.isNew || card.old) && (
          <span className="card-tags">{card.isNew ? <span className="tag">New</span> : <span className="tag is-sale">Sale</span>}</span>
        )}
      </Link>
      <button className={`card-wish${wished ? " is-on" : ""}`} aria-label={wished ? "Прибрати з обраного" : "Додати в обране"} aria-pressed={wished} onClick={() => toggleWish(card.slug)}>
        <IconHeart filled={wished} />
      </button>
      <div className="card-body">
        <p className="card-brand">{card.brand ?? "\u00a0"}</p>
        <Link href={href} className="card-name">
          {card.name}
        </Link>
        <Price price={card.price} old={card.old} from={card.from} className="card-price" />
        {card.colors.length > 1 && (
          <span className="card-dots" onPointerLeave={() => setPeek(null)} aria-label={`${card.colors.length} ${colorsWord(card.colors.length)}`}>
            {card.colors.slice(0, MAX_DOTS).map((c) => (
              <i key={c.name} title={c.name} style={{ "--c": c.hex } as React.CSSProperties} onPointerEnter={() => c.photo && setPeek(c.photo)} />
            ))}
          </span>
        )}
      </div>
    </article>
  );
}
