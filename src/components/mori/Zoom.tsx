"use client";
import Image from "next/image";
import { useRef } from "react";

type Img = { src: string; width: number; height: number; alt: string };

/**
 * Cropped preview of a tall screenshot that opens the full image in a native modal <dialog>.
 * showModal() gives Escape-to-close, an inert background and focus return;
 * page scroll is locked in CSS (html:has(dialog[open])).
 */
export function Zoom({ image, expand, close }: { image: Img; expand: string; close: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <div className="zoom">
      <button type="button" onClick={() => ref.current?.showModal()}>
        <Image unoptimized {...image} alt={image.alt} />
        <span className="line">{expand}</span>
      </button>
      <dialog ref={ref} aria-label={image.alt} onClick={(e) => e.target === ref.current && ref.current.close()}>
        <button type="button" className="line" onClick={() => ref.current?.close()} autoFocus>
          {close}
        </button>
        <Image unoptimized {...image} alt={image.alt} />
      </dialog>
    </div>
  );
}
