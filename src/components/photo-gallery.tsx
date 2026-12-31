"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Lightbox } from "@/components/lightbox";
import type { Photo } from "@/lib/photos";

const ALL = "All";

type IndexedPhoto = { photo: Photo; index: number };

/**
 * Greedily packs photos into full-width justified horizontal rows targeting a
 * combined aspect ratio around `targetRatio`, preserving every photo's natural
 * aspect ratio without cropping and avoiding a lone orphan on the final row.
 */
function packJustifiedRows(items: IndexedPhoto[], targetRatio = 3.2): IndexedPhoto[][] {
  const rows: IndexedPhoto[][] = [];
  let row: IndexedPhoto[] = [];
  let sum = 0;

  for (const item of items) {
    const r = item.photo.width / item.photo.height;
    row.push(item);
    sum += r;
    if (sum >= targetRatio) {
      rows.push(row);
      row = [];
      sum = 0;
    }
  }
  if (row.length > 0) {
    if (row.length === 1 && rows.length > 0 && rows[rows.length - 1].length <= 3) {
      rows[rows.length - 1].push(row[0]);
    } else {
      rows.push(row);
    }
  }
  return rows;
}

export function PhotoGallery({
  photos,
  collections,
}: {
  photos: Photo[];
  collections: string[];
}) {
  const [filter, setFilter] = useState<string>(ALL);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === ALL ? photos : photos.filter((p) => p.collection === filter)),
    [photos, filter]
  );

  const rows = useMemo(
    () => packJustifiedRows(visible.map((photo, index) => ({ photo, index })), 3.2),
    [visible]
  );

  // A photo's slug in the hash makes any frame in the set linkable. The hash is
  // a browser-owned value, so it is read as a subscription: once on mount, and
  // again whenever someone navigates to another slug. Writing the hash below
  // uses replaceState, which fires no hashchange, so the two never loop.
  useEffect(() => {
    const openFromHash = () => {
      const slug = window.location.hash.slice(1);
      if (!slug) return;
      const i = photos.findIndex((p) => p.slug === slug);
      if (i >= 0) {
        setFilter(ALL);
        setOpenIndex(i);
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [photos]);

  useEffect(() => {
    const url = new URL(window.location.href);
    url.hash = openIndex === null ? "" : visible[openIndex]?.slug ?? "";
    window.history.replaceState(null, "", url.toString().replace(/#$/, ""));
  }, [openIndex, visible]);

  return (
    <>
      {collections.length > 1 && (
        <div className="mx-auto mb-8 max-w-[1800px] px-6 md:mb-10 md:px-10">
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {[ALL, ...collections].map((name) => (
              <button
                key={name}
                onClick={() => setFilter(name)}
                data-active={filter === name}
                className="label link-rule cursor-pointer text-ink-faint transition-colors duration-300 hover:text-ink data-[active=true]:text-ink"
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-1 px-1 md:gap-1.5 md:px-1.5">
        {rows.map((row, rIdx) => (
          <div key={rIdx} className="flex flex-col gap-1 sm:flex-row md:gap-1.5">
            {row.map(({ photo, index }) => {
              const title = photo.title ?? photo.collection;
              const ratio = photo.width / photo.height;
              return (
                <button
                  key={photo.slug}
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  aria-label={`Expand ${title ?? `plate ${index + 1}`}`}
                  style={{
                    flexGrow: ratio,
                    flexBasis: 0,
                    aspectRatio: `${photo.width} / ${photo.height}`,
                  }}
                  className="group relative block w-full cursor-zoom-in overflow-hidden bg-paper-sunk text-left"
                >
                  <Image
                    src={photo.src}
                    alt={title ?? "Photograph by Cutter Renowden"}
                    width={photo.width}
                    height={photo.height}
                    placeholder="blur"
                    blurDataURL={photo.blurDataURL}
                    priority={index < 6}
                    sizes="(max-width: 640px) 100vw, 40vw"
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[var(--ease-gallery)] group-hover:scale-[1.02]"
                  />
                  {(title || photo.location) && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-baseline justify-between gap-4 bg-gradient-to-t from-black/55 via-black/20 to-transparent px-3.5 pt-10 pb-3 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="label truncate text-white/95">{title ?? photo.location}</span>
                      {title && photo.location && (
                        <span className="label shrink-0 text-white/75">{photo.location}</span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          photos={visible}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </>
  );
}
