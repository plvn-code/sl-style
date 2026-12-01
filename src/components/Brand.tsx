/**
 * The СТИЛЬ logo — their avatar is the word «СТИЛЬ» in a thin geometric grotesk (white on a black circle) and
 * every caption is signed «С Т И Л Ь». Set as live text (Commissioner 200) with wide tracking, takes currentColor.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`} role="img" aria-label="СТИЛЬ">
      СТИЛЬ
    </span>
  );
}

/** the round avatar mark (favicon, footer) */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <span className={`mark ${className}`} role="img" aria-label="СТИЛЬ">
      <span>СТИЛЬ</span>
    </span>
  );
}
