import { useRef, useState } from "react";
import { photos } from "../data/personal";
export default function Gallery() {
  const dialog = useRef(null);
  const [at, setAt] = useState(0);
  if (!photos.length) return null;
  function move(delta) {
    setAt((i) => (i + delta + photos.length) % photos.length);
  }
  return (
    <section className="wrap section" id="photography">
      <h2>
        Through my <em>lens</em>
      </h2>
      <div className="gallery">
        {photos.map(({ src, alt, width, height, caption }, i) => (
          <button
            className="gallery-item"
            key={src}
            onClick={() => {
              setAt(i);
              dialog.current.showModal();
            }}
          >
            <img loading="lazy" {...{ src, alt, width, height }} />
            {caption}
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Photography"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <button onClick={() => dialog.current.close()}>Close</button>
        <img loading="lazy" src={photos[at].src} alt={photos[at].alt} />
        <p aria-live="polite">{photos[at].caption}</p>
        <button onClick={() => move(-1)}>Previous</button>
        <button onClick={() => move(1)}>Next</button>
      </dialog>
    </section>
  );
}
