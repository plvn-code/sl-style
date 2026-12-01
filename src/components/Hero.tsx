"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { edImg } from "@/lib/catalog";

/** Three stories: the women's studio shoot, CLIMBER B.C. campaign, the final sale.
 *  Desktop: a triptych per slide; phones: the first frame full-screen. */
const SLIDES = [
  { frames: ["DelSULCDQTd_0", "DeCCGkgDaIh_1", "DeWY6B5DQKM_0"], kicker: "Жінкам", title: "Осінь — зима", href: "/catalog?d=women", cta: "Дивитись колекцію" },
  { frames: ["DgYCIWRDckm_0", "DfNF5LbNTkY_0", "DewD5EYtRvy_0"], kicker: "Чоловікам · CLIMBER B.C.", title: "Нова колекція", href: "/catalog?d=men", cta: "Дивитись колекцію" },
  { frames: ["DeBzS0xDRq5_0", "DffUJhsjToh_3", "DgS947XtNPG_0"], kicker: "Фінальний розпродаж", title: "До −50%", href: "/catalog?c=sale", cta: "Обрати зі знижкою" },
] as const;
const MS = 6500;

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % SLIDES.length), MS);
    return () => window.clearTimeout(t);
  }, [i, paused]);

  // swipe on phones
  const [x0, setX0] = useState<number | null>(null);
  const go = (d: number) => setI((v) => (v + d + SLIDES.length) % SLIDES.length);

  return (
    <section
      className="hero"
      aria-label="СТИЛЬ — жіночий і чоловічий одяг"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onTouchStart={(e) => setX0(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        setX0(null);
      }}
    >
      <div className="hero-stage">
        {SLIDES.map((s, k) => (
          <div key={k} className={`hero-slide${k === i ? " is-on" : ""}`} aria-hidden={k !== i}>
            {s.frames.map((f, n) => (
              <div key={f} className="hero-frame">
                <Image
                  src={edImg(f)}
                  alt={n === 0 ? `${s.kicker}: ${s.title}` : ""}
                  fill
                  priority={k === 0 && n === 0}
                  loading={k === 0 ? "eager" : undefined}
                  sizes={n === 0 ? "(max-width: 760px) 100vw, 34vw" : "(max-width: 760px) 1px, 34vw"}
                  quality={85}
                  className="hero-img"
                />
              </div>
            ))}
          </div>
        ))}
        <div className="hero-shade" />
      </div>

      <div className="hero-copy">
        <h1 className="sr-only">СТИЛЬ — жіночий одяг і чоловічий одяг CLIMBER B.C. Магазин у Славуті, доставка по Україні</h1>

        <div className="hero-bar">
          <div key={i} className="hero-text">
            <p className="hero-kicker">{SLIDES[i].kicker}</p>
            <p className="hero-title">{SLIDES[i].title}</p>
            <Link href={SLIDES[i].href} className="hero-cta">
              {SLIDES[i].cta}
            </Link>
          </div>
          <div className="hero-dots" role="tablist" aria-label="Слайди">
            {SLIDES.map((s, k) => (
              <button key={k} role="tab" aria-selected={k === i} aria-label={`${s.kicker}: ${s.title}`} className={k === i ? "is-on" : ""} onClick={() => setI(k)} style={{ "--ms": `${MS}ms` } as React.CSSProperties}>
                <i key={k === i ? `on-${i}` : "off"} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
