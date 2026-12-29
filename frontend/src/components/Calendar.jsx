// Snapshot of github.com/users/igarvsoni/contributions, through the last full day.
const totals = {
  87: 12,
  89: 1,
  90: 6,
  92: 3,
  107: 4,
  112: 3,
  147: 1,
  150: 1,
  151: 2,
  235: 3,
  244: 2,
  245: 1,
  249: 5,
  250: 1,
  288: 1,
  348: 4,
  350: 1,
  353: 12,
  354: 3,
  358: 1,
  359: 2,
  361: 1,
};
const count = Object.values(totals).reduce((a, b) => a + b, 0);
const days = Array.from({ length: 362 }, (_, index) => {
  const date = new Date(Date.UTC(2026, 0, index + 1));
  const n = totals[index] || 0;
  return (
    <rect
      key={index}
      x={Math.floor((index + 4) / 7) * 16}
      y={date.getUTCDay() * 16}
      width="13"
      height="13"
      rx="3"
      fill={n ? "var(--wine)" : "var(--line)"}
      opacity={n ? Math.min(1, 0.34 + 0.12 * n) : 0.48}
    >
      <title>
        {date.toISOString().slice(0, 10)} · {n}
      </title>
    </rect>
  );
});
export default function Calendar() {
  return (
    <figure className="calendar">
      <figcaption>
        {count} contributions on {Object.keys(totals).length} days · 1 Jan – 28
        Dec 2026 · GitHub snapshot
      </figcaption>
      <svg
        viewBox="0 0 845 112"
        role="img"
        aria-label="Daily contributions. December was the most active month with 24 contributions."
      >
        {days}
      </svg>
    </figure>
  );
}
