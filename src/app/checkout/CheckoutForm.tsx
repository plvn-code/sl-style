"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { img } from "@/lib/catalog";
import { money, things } from "@/lib/format";
import { site } from "@/lib/site";
import { CONTACT, DELIVERY } from "@/lib/order";
import { useStore, type PlacedOrder } from "@/lib/store";
import { IconCheck, IconCopy, IconDirect, IconPhone } from "@/components/Icons";

export function CheckoutForm() {
  const { bag, count, total, unpriced, ready, contact, saveContact, clearBag, setLastOrder } = useStore();
  const [f, setF] = useState({ name: "", phone: "+380 ", messenger: "", city: "", address: "", comment: "", website: "" });
  const [delivery, setDelivery] = useState(DELIVERY[0].id);
  const [via, setVia] = useState(CONTACT[0].id);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<(PlacedOrder & { text?: string }) | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (contact) setF((v) => ({ ...v, ...contact }));
  }, [contact]);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF((v) => ({ ...v, [k]: e.target.value }));
  const d = DELIVERY.find((x) => x.id === delivery)!;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSending(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { name: f.name, phone: f.phone, messenger: f.messenger, city: d.shop ? "Славута" : f.city, address: d.shop ? "" : f.address, comment: f.comment },
          delivery,
          contact: via,
          website: f.website,
          lines: bag.map((l) => ({ slug: l.slug, part: l.part, size: l.size, color: l.color, qty: l.qty })),
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; id?: string; count?: number; error?: string; direct?: boolean; text?: string } | null;
      if (!res.ok || !data?.ok || !data.id) throw new Error(data?.error || "Не вдалося надіслати замовлення. Спробуйте ще раз.");
      const order = { id: data.id, date: new Date().toISOString(), count: data.count ?? count };
      saveContact({ name: f.name, phone: f.phone, messenger: f.messenger, city: f.city, address: f.address });
      setLastOrder(order);
      clearBag();
      setDone({ ...order, text: data.direct ? data.text : undefined });
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Помилка мережі");
    } finally {
      setSending(false);
    }
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (done) {
    return (
      <div className="thanks wrap">
        <span className="thanks-ico">
          <IconCheck />
        </span>
        <p className="eyebrow">Замовлення {done.id}</p>
        <h1 className="h-xl">{done.text ? "Майже готово" : "Дякуємо!"}</h1>
        {done.text ? (
          <>
            <p className="thanks-text">Скопіюйте замовлення і надішліть нам у Direct — ми підтвердимо наявність і розмір та узгодимо оплату й доставку.</p>
            <pre className="thanks-order">{done.text}</pre>
            <div className="thanks-ctas">
              <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark" onClick={() => copy(done.text!)}>
                <IconDirect /> Надіслати в Direct
              </a>
              <button className="btn btn-line" onClick={() => copy(done.text!)}>
                {copied ? <IconCheck /> : <IconCopy />} {copied ? "Скопійовано" : "Скопіювати"}
              </button>
              <a href={site.phoneHref} className="btn btn-line">
                <IconPhone /> {site.phone}
              </a>
            </div>
          </>
        ) : (
          <>
            <p className="thanks-text">Ми отримали ваше замовлення. Звʼяжемося з вами найближчим часом — підтвердимо наявність і розмір.</p>
            <div className="thanks-ctas">
              <Link href="/catalog" className="btn btn-dark">
                Продовжити покупки
              </Link>
              <a href={site.directUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                <IconDirect /> Написати нам
              </a>
            </div>
          </>
        )}
        <ul className="thanks-steps">
          <li>Підтвердимо наявність і розмір</li>
          <li>Надішлемо деталі оплати</li>
          <li>Швидко відправимо або чекаємо в магазині</li>
        </ul>
      </div>
    );
  }

  if (ready && bag.length === 0) {
    return (
      <div className="empty wrap">
        <p className="h-s">Кошик порожній</p>
        <p className="muted">Додайте речі, щоб оформити замовлення.</p>
        <Link href="/catalog" className="btn btn-dark">
          До каталогу
        </Link>
      </div>
    );
  }

  return (
    <form className="co wrap" onSubmit={submit}>
      <div className="co-main">
        <header className="co-head">
          <p className="eyebrow">Оформлення</p>
          <h1 className="h-xl">Замовлення</h1>
        </header>

        <fieldset className="co-block">
          <legend>Контакти</legend>
          <label className="field">
            <span>Імʼя та прізвище</span>
            <input required minLength={2} autoComplete="name" value={f.name} onChange={set("name")} placeholder="Олена Коваленко" />
          </label>
          <label className="field">
            <span>Телефон</span>
            <input required type="tel" inputMode="tel" autoComplete="tel" pattern="[\d\s\+\(\)\-]{9,20}" value={f.phone} onChange={set("phone")} />
          </label>
          <div className="field">
            <span>Як з вами звʼязатися</span>
            <div className="seg" role="radiogroup" aria-label="Спосіб звʼязку">
              {CONTACT.map((c) => (
                <button type="button" key={c.id} role="radio" aria-checked={via === c.id} className={via === c.id ? "is-on" : ""} onClick={() => setVia(c.id)}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          {via !== "phone" && (
            <label className="field">
              <span>{via === "instagram" ? "Ваш нік в Instagram" : via === "telegram" ? "Нік або номер у Telegram" : "Номер у Viber (якщо інший)"}</span>
              <input autoComplete="off" value={f.messenger} onChange={set("messenger")} placeholder={via === "instagram" || via === "telegram" ? "@username" : "+380 …"} />
            </label>
          )}
        </fieldset>

        <fieldset className="co-block">
          <legend>Отримання</legend>
          <div className="seg seg-col" role="radiogroup" aria-label="Спосіб отримання">
            {DELIVERY.map((x) => (
              <button type="button" key={x.id} role="radio" aria-checked={delivery === x.id} className={delivery === x.id ? "is-on" : ""} onClick={() => setDelivery(x.id)}>
                {x.label}
              </button>
            ))}
          </div>
          <p className="muted small">{d.shop ? `Магазин: ${site.addressFull}. ${site.hours}, ${site.dayOff.toLowerCase()}.` : "Відправка по всій Україні за тарифами перевізника."}</p>
          {!d.shop && (
            <>
              <label className="field">
                <span>Місто</span>
                <input required minLength={2} autoComplete="address-level2" value={f.city} onChange={set("city")} placeholder="Київ" />
              </label>
              <label className="field">
                <span>{d.hint}</span>
                <input required value={f.address} onChange={set("address")} placeholder={d.place} />
              </label>
            </>
          )}
        </fieldset>

        <fieldset className="co-block">
          <legend>Коментар</legend>
          <label className="field">
            <span>Побажання, параметри, зріст — необовʼязково</span>
            <textarea rows={3} value={f.comment} onChange={set("comment")} placeholder="Зазвичай ношу M, зріст 168…" maxLength={600} />
          </label>
          <label className="hp" aria-hidden>
            Website
            <input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} />
          </label>
        </fieldset>
      </div>

      <aside className="co-side">
        <div className="co-sum">
          <p className="eyebrow">Ваше замовлення · {things(count)}</p>
          <ul className="co-lines">
            {bag.map((l) => (
              <li key={l.key}>
                <div className="co-img">
                  <Image src={img(l.photo)} alt="" fill sizes="64px" />
                  {l.qty > 1 && <i>{l.qty}</i>}
                </div>
                <div>
                  <p className="co-name">{l.part ? `${l.part} · ${l.name}` : l.name}</p>
                  <p className="muted small">{[l.color, l.size || "розмір підберемо"].filter(Boolean).join(" · ")}</p>
                </div>
                <span>{l.price === null ? "—" : money(l.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="sum-row">
            <span>Отримання</span>
            <span>{d.shop ? "самовивіз, Славута" : "доставка по Україні"}</span>
          </div>
          <div className="sum-row is-total">
            <span>Разом</span>
            <strong>
              {money(total)}
              {unpriced && " + уточнимо"}
            </strong>
          </div>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="btn btn-dark btn-block" disabled={sending || !ready}>
            {sending ? "Надсилаємо…" : "Підтвердити замовлення"}
          </button>
          <p className="muted small">Онлайн-оплати на сайті немає: менеджер підтвердить наявність і розмір, потім надішле деталі оплати.</p>
        </div>
      </aside>
    </form>
  );
}
