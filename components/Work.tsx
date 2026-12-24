"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { workShots } from "@/lib/content";

export default function Work() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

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
        <h2>The work</h2>
        <div className="grid">
          {workShots.map((shot, shotIndex) => (
            <button
              className={`ph ${shot.className}`}
              key={shot.src}
              type="button"
              aria-label={shot.alt}
              onClick={() => openShot(shotIndex)}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 760px) 100vw, (max-width: 980px) 50vw, 60vw"
              />
            </button>
          ))}
        </div>
      </section>
      <dialog
        ref={dialogRef}
        aria-label="Haircut viewer"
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
            src={workShots[index].src}
            alt={workShots[index].alt}
            fill
            sizes="92vw"
          />
        </div>
        <button className="c" type="button" onClick={() => show(index - 1)}>
          Previous
        </button>
        <button className="c" type="button" onClick={() => show(index + 1)}>
          Next
        </button>
        <button className="c" type="button" onClick={close}>
          Close
        </button>
      </dialog>
    </>
  );
}
