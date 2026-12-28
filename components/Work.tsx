"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { photos, workShots } from "@/lib/content";

export default function Work() {
  const { copy } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const activeShot = workShots[index];

  const show = (next: number) => {
    setIndex((next + workShots.length) % workShots.length);
  };

  const openShot = (shotIndex: number) => {
    setIndex(shotIndex);
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  return (
    <>
      <section id="work" className="dk">
        <h2>{copy.workHeading}</h2>
        <div className="grid">
          {workShots.map((shot, shotIndex) => (
            <button
              className={`ph ${shot.className}`}
              key={shot.photo}
              type="button"
              aria-label={copy.photos[shot.photo]}
              onClick={() => openShot(shotIndex)}
            >
              <Image
                src={photos[shot.photo].src}
                alt={copy.photos[shot.photo]}
                fill
                sizes="(max-width: 760px) 100vw, (max-width: 980px) 50vw, 60vw"
              />
            </button>
          ))}
        </div>
      </section>
      <dialog
        ref={dialogRef}
        aria-label={copy.workViewer}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            close();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") show(index + 1);
          if (event.key === "ArrowLeft") show(index - 1);
        }}
      >
        <div className="ph">
          <Image
            src={photos[activeShot.photo].src}
            alt={copy.photos[activeShot.photo]}
            fill
            sizes="92vw"
          />
        </div>
        <button className="c" type="button" onClick={() => show(index - 1)}>
          {copy.previous}
        </button>
        <button className="c" type="button" onClick={() => show(index + 1)}>
          {copy.next}
        </button>
        <button className="c" type="button" onClick={close}>
          {copy.close}
        </button>
      </dialog>
    </>
  );
}
