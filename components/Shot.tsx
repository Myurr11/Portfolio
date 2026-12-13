"use client";
import { useRef } from "react";

export default function Shot({ src, alt }: { src?: string | Blob; alt?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const url = typeof src === "string" ? src : undefined;
  return (
    <figure>
      <button type="button" className="thumb" onClick={() => dialog.current?.showModal()} aria-label={`Enlarge: ${alt ?? "screenshot"}`}>
        <img src={url} alt={alt ?? ""} loading="lazy" />
      </button>
      <figcaption>{alt}</figcaption>
      <dialog ref={dialog} className="lightbox" onClick={() => dialog.current?.close()}>
        <img src={url} alt={alt ?? ""} />
        <p>{alt} · click anywhere to close</p>
      </dialog>
    </figure>
  );
}
