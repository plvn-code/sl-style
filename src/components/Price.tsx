import { discount, money, PRICE_ASK } from "@/lib/format";

/** price · crossed-out old price · −50% */
export function Price({ price, old, from = false, className = "" }: { price: number | null; old: number | null; from?: boolean; className?: string }) {
  if (price === null) return <span className={`price is-ask ${className}`}>{PRICE_ASK}</span>;
  return (
    <span className={`price ${old ? "is-sale" : ""} ${className}`}>
      <span className="price-now">
        {from && "від "}
        {money(price)}
      </span>
      {old && (
        <>
          <s className="price-old">{money(old)}</s>
          <span className="price-off">−{discount(price, old)}%</span>
        </>
      )}
    </span>
  );
}
