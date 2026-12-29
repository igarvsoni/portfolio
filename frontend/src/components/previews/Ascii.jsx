import { useMemo, useState } from "react";
function sphere(n) {
  const ramp = " .:-=+*#%@";
  const rows = [];
  for (let j = 0; j < n / 2; j++) {
    let line = "";
    for (let i = 0; i < n; i++) {
      const x = (i / n - 0.5) * 2.3,
        y = ((j * 2) / n - 0.5) * 2.3;
      const z = Math.sqrt(1 - x * x - y * y);
      const light = 0.22 + 0.56 * z - 0.38 * x - 0.32 * y;
      line += Number.isNaN(z)
        ? " "
        : ramp[Math.round(Math.min(1, Math.max(0.09, light)) * 9)];
    }
    rows.push(line);
  }
  return rows.join("\n");
}
export default function Ascii() {
  const [density, setDensity] = useState(44);
  const [ascii, setAscii] = useState(true);
  const lines = useMemo(() => sphere(density), [density]);
  return (
    <div className="ascii panel">
      <div className="barline">
        ASCII Camera <span>Generated sphere</span>
      </div>
      <div className="orb" aria-hidden="true">
        <div style={{ opacity: ascii ? 0 : 1 }} />
        <pre
          style={{ opacity: ascii ? 1 : 0, fontSize: 164 / density + "cqi" }}
        >
          {lines}
        </pre>
      </div>
      <div className="viewer-controls">
        <label>
          Density
          <input
            type="range"
            min="20"
            max="72"
            step="4"
            value={density}
            onChange={(e) => {
              setDensity(+e.target.value);
              setAscii(true);
            }}
          />
        </label>
        <button onClick={() => setAscii(!ascii)}>
          {ascii ? "Original" : "To ASCII"}
        </button>
      </div>
    </div>
  );
}
