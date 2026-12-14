import { Palate } from '@/lib/palate';

interface PalateSealProps {
  palate: Palate;
  size?: number;
  className?: string;
}

/** Cypher's own engraved tier seal (Headstart / Coffisticated / Nobility). */
export function PalateSeal({ palate, size = 62, className = '' }: PalateSealProps) {
  return (
    <img
      src={palate.seal}
      width={size}
      height={size}
      alt={`${palate.name} — ${palate.tagline}`}
      className={`block rounded-[3px] ${className}`}
      style={{ width: size, height: size }}
      loading="lazy"
    />
  );
}

/** Small inline palate mention — mini seal + name. */
export function PalateLabel({ palate }: { palate: Palate }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 font-stamp text-[10px] font-semibold uppercase tracking-[0.07em]"
      style={{ color: palate.color }}
    >
      <img src={palate.seal} width={15} height={15} alt="" className="rounded-[1px]" />
      {palate.name}
    </span>
  );
}
