"use client";

import { useRef, useState } from "react";

type DemoClip = {
  id: string;
  pitcher: string;
  tell: string;
  stat: string;
  src: string;
};

const DEMOS: DemoClip[] = [
  {
    id: "gore",
    pitcher: "MacKenzie Gore",
    tell: "Shoulder Width",
    stat: "1.00 AUC at 0.33 s",
    src: "/projects/pickoff-inference/gore.mp4",
  },
  {
    id: "mcclanahan",
    pitcher: "Shane McClanahan",
    tell: "Lead Ankle",
    stat: "1.00 AUC at 0.33 s",
    src: "/projects/pickoff-inference/mcclanahan.mp4",
  },
  {
    id: "detmers",
    pitcher: "Reid Detmers",
    tell: "Lead Foot Angle",
    stat: "0.99 AUC at 0.33 s",
    src: "/projects/pickoff-inference/detmers.mp4",
  },
];

export function DemoSwitcher() {
  const [activeId, setActiveId] = useState<string>(DEMOS[0].id);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const current = DEMOS.find((d) => d.id === activeId) ?? DEMOS[0];

  function handleSelect(nextId: string) {
    if (nextId === activeId) return;
    const prevVideo = videoRefs.current[activeId];
    if (prevVideo && !prevVideo.paused) {
      prevVideo.pause();
    }
    setActiveId(nextId);
  }

  return (
    <figure className="my-12">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 border-b border-rule pb-3">
        <div role="tablist" aria-label="Pitcher demo clips" className="flex flex-wrap gap-x-7 gap-y-2">
          {DEMOS.map((demo) => {
            const selected = demo.id === current.id;
            return (
              <button
                key={demo.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => handleSelect(demo.id)}
                className={`cursor-pointer pb-1 text-left transition-colors duration-300 ${
                  selected
                    ? "border-b border-yale text-ink"
                    : "border-b border-transparent text-ink-muted hover:text-ink"
                }`}
              >
                <span className="text-[14px] font-medium tracking-tight">{demo.pitcher}</span>
                <span className="ml-2 text-[12px] text-ink-faint">{demo.tell}</span>
              </button>
            );
          })}
        </div>
        <span className="text-[12px] text-ink-faint tabular-nums">{current.stat}</span>
      </div>

      <div className="relative aspect-[1280/816] w-full overflow-hidden border border-rule bg-paper-sunk">
        {DEMOS.map((demo) => {
          const selected = demo.id === current.id;
          return (
            <video
              key={demo.id}
              ref={(el) => {
                videoRefs.current[demo.id] = el;
              }}
              src={demo.src}
              controls
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden={!selected}
              tabIndex={selected ? 0 : -1}
              className={`absolute inset-0 block h-full w-full object-contain ${
                selected ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
              }`}
            />
          );
        })}
      </div>
    </figure>
  );
}
