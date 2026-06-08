type MemorialQuoteProps = {
  quote: string;
  caption?: string;
};

export function MemorialQuote({ quote, caption }: MemorialQuoteProps) {
  return (
    <figure className="border-l-4 border-memorial-gold bg-white/70 px-6 py-6 shadow-sm dark:bg-white/5">
      <blockquote className="font-heading text-2xl leading-9 text-memorial-black dark:text-memorial-ivory">
        &quot;{quote}&quot;
      </blockquote>
      {caption ? <figcaption className="mt-4 text-sm text-memorial-charcoal dark:text-memorial-mist">{caption}</figcaption> : null}
    </figure>
  );
}
