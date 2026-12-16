"use client";
import { useRef } from "react";
import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
};

// Miniatura con zoom al tocar, usando <dialog> nativo del navegador: sin
// librerías externas, sin JS adicional cargado por adelantado.
export default function Lightbox({ src, alt, width, height, className }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        className="zoom-trigger"
        onClick={() => ref.current?.showModal()}
        aria-label={`Ampliar imagen: ${alt}`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          style={{ width: "100%", height: "auto" }}
          className={className}
        />
        <span className="zoom-hint" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path
              fill="currentColor"
              d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"
            />
          </svg>
        </span>
      </button>
      <dialog
        ref={ref}
        className="lightbox-dialog"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
        <button type="button" className="lightbox-close" aria-label="Cerrar" onClick={() => ref.current?.close()}>
          ×
        </button>
      </dialog>
    </>
  );
}
