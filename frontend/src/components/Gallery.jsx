import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { photos } from "../data/personal";

export default function Gallery() {
  const dialog = useRef(null);
  const start = useRef(null);
  const dragged = useRef(false);
  const [index, setIndex] = useState(0);
  if (!photos.length) return null;
  const photo = photos[index];

  function move(delta) {
    setIndex((i) => (i + delta + photos.length) % photos.length);
  }
  function keys(e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    move(e.key === "ArrowRight" ? 1 : -1);
  }
  const swipe = {
    onPointerDown(e) {
      if (!e.isPrimary || e.button !== 0) return;
      start.current = [e.clientX, e.clientY];
      dragged.current = false;
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerCancel() {
      start.current = null;
    },
    onPointerUp(e) {
      if (!e.isPrimary || !start.current) return;
      const [x, y] = start.current;
      start.current = null;
      const dx = e.clientX - x;
      if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(e.clientY - y)) {
        dragged.current = true;
        move(dx < 0 ? 1 : -1);
      }
    },
  };
  function slides() {
    return (
      <span
        className="film"
        style={{ transform: "translateX(-" + index * 100 + "%)" }}
      >
        {photos.map(({ src, alt, width, height }, i) => (
          <img
            key={src}
            src={src}
            width={width}
            height={height}
            alt={alt}
            draggable="false"
            aria-hidden={i !== index}
            loading="lazy"
            decoding="async"
          />
        ))}
      </span>
    );
  }
  function controls() {
    return (
      <div className="photo-nav">
        <button aria-label="Previous photo" onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        <span role="status" aria-atomic="true">
          {photo.caption}
          <small>
            {index + 1} / {photos.length}
          </small>
        </span>
        <button aria-label="Next photo" onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </div>
    );
  }
  return (
    <section
      id="photography"
      className="photo-book"
      style={{ "--photo-ratio": photo.width / photo.height }}
      aria-label="Photography by Garv Soni"
      aria-roledescription="carousel"
      onKeyDown={keys}
    >
      <div className="photo-print">
        <button
          className="photo-view"
          aria-label={"Enlarge photo: " + photo.alt}
          {...swipe}
          onClick={(e) => {
            if (!dragged.current || e.detail === 0) dialog.current.showModal();
          }}
        >
          {slides()}
          <Expand aria-hidden="true" />
        </button>
        {controls()}
      </div>
      <dialog
        className="photo-dialog"
        ref={dialog}
        aria-label="Enlarged photography"
      >
        <button
          aria-label="Close photo"
          className="photo-close"
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        <div className="photo-view" {...swipe}>
          {slides()}
        </div>
        {controls()}
      </dialog>
    </section>
  );
}
