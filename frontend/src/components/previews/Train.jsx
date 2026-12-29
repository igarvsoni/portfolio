import { useState } from "react";
import { TrainFront } from "lucide-react";
const occupied = [1, 4, 8, 14, 19];
export default function Train() {
  const [seat, setSeat] = useState(null);
  const [locked, setLocked] = useState(false);
  return (
    <div className="train panel">
      <div className="barline">
        <TrainFront /> Coach A <span>Simulation</span>
      </div>
      <div className="seats">
        {Array.from({ length: 20 }, (_, i) => {
          const n = i + 1;
          const busy = occupied.includes(n);
          return (
            <button
              key={n}
              disabled={busy || locked}
              aria-label={"Seat " + n + (busy ? ", occupied" : "")}
              aria-pressed={seat === n}
              onClick={() => setSeat(n)}
            >
              {busy ? "×" : seat === n ? "✓" : n}
            </button>
          );
        })}
      </div>
      <div className="ticket">
        <span role="status">
          {locked
            ? "Demo booked · A" + seat
            : seat
              ? "Selected · A" + seat
              : "× Occupied"}
        </span>
        <button
          disabled={!seat}
          onClick={() => {
            if (locked) setSeat(null);
            setLocked(!locked);
          }}
        >
          {locked ? "Reset" : "Confirm seat"}
        </button>
      </div>
    </div>
  );
}
