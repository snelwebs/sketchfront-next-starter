/** Small pieces the design variants share. */
import type { Json } from '@/lib/snapshot';
import { image } from '@/lib/content';

/** A photo in the variants' frame (rounded, with a soft accent shape behind it). */
export function PhotoFrame({ item, priority = false }: { item: Json; priority?: boolean }) {
  const src = image(item);
  if (!src) return null;
  return (
    <div className="v-photo-frame">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
    </div>
  );
}

/** A number badge (in place of an icon, which the starter does not draw). */
export function Badge({ n }: { n: number }) {
  return <span className="v-badge" aria-hidden="true">{n}</span>;
}
