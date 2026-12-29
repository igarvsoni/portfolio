import { useRef, useState, useEffect } from "react";

// Each row of the atlas contains a synthetic T1ce, FLAIR and label plane in RGB.
export default function MRI() {
  const canvas = useRef(null);
  const [atlas, setAtlas] = useState(null);
  const [slice, setSlice] = useState(5);
  const [split, setSplit] = useState(50);
  const [mask, setMask] = useState(true);
  useEffect(() => {
    const img = new Image();
    img.onload = () => setAtlas(img);
    img.onerror = () => setAtlas(false);
    img.src = import.meta.env.BASE_URL + "images/phantom.webp";
    return () => {
      img.onload = img.onerror = null;
    };
  }, []);
  useEffect(() => {
    if (!atlas) return;
    const ctx = canvas.current.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(atlas, 0, slice * 216, 184, 216, 0, 0, 184, 216);
    const frame = ctx.getImageData(0, 0, 184, 216);
    const d = frame.data;
    for (let i = 0; i < d.length; i += 4) {
      const left = (i / 4) % 184 < split * 1.84;
      const value = d[left ? i : i + 1];
      const ink = mask && d[i + 2] > 0;
      d[i] = ink ? 245 : value;
      d[i + 1] = ink ? 116 + value * 0.24 : value;
      d[i + 2] = ink ? 81 : value;
    }
    ctx.putImageData(frame, 0, 0);
  }, [atlas, slice, split, mask]);
  return (
    <div className="viewer panel">
      <div className="barline">
        Synthetic MRI <span>Axial · {64 + slice * 4}</span>
      </div>
      <div className="scan">
        <canvas
          ref={canvas}
          width="184"
          height="216"
          role="img"
          aria-label={
            "Synthetic brain slice " +
            (64 + slice * 4) +
            " comparing T1ce and FLAIR"
          }
        />
        <i style={{ left: split + "%" }} />
        {atlas === false && (
          <span role="alert">Preview unavailable. Open the demo below.</span>
        )}
      </div>
      <label>
        T1ce{" "}
        <input
          type="range"
          value={split}
          aria-label="T1ce and FLAIR comparison"
          onChange={(e) => setSplit(+e.target.value)}
        />{" "}
        FLAIR
      </label>
      <div className="viewer-controls">
        <label>
          Slice
          <input
            type="range"
            min="0"
            max="10"
            aria-valuetext={String(64 + slice * 4)}
            value={slice}
            onChange={(e) => setSlice(+e.target.value)}
          />
        </label>
        <button aria-pressed={mask} onClick={() => setMask(!mask)}>
          Mask {mask ? "on" : "off"}
        </button>
      </div>
    </div>
  );
}
