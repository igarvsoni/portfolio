import { useRef, useState } from "react";

const source =
  import.meta.env.VITE_LOCAL_TRACK ||
  import.meta.env.BASE_URL + "audio/morning.mp3";
const title = "Father Stretch My Hands Pt. 1";
export default function Sound() {
  const player = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  async function toggle() {
    const audio = player.current;
    if (!audio.paused) return audio.pause();
    setError(false);
    if (audio.error) audio.load();
    try {
      audio.volume = 0.32;
      await audio.play();
    } catch (reason) {
      if (reason.name !== "AbortError") setError(true);
    }
  }
  return (
    <div className="sound">
      <audio
        ref={player}
        preload="none"
        loop
        src={source}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setError(true);
          setPlaying(false);
        }}
      />
      <button
        type="button"
        onClick={toggle}
        className={playing ? "playing" : ""}
        aria-label={(playing ? "Pause " : "Play music · ") + title}
        title={title}
      >
        <span className="bars" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        {playing ? "Pause" : "Play music"}
      </button>
      {playing && (
        <span className="track" role="status">
          {title}
        </span>
      )}
      {error && (
        <span role="alert">Audio unavailable. Press play to retry.</span>
      )}
    </div>
  );
}
