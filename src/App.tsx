import { useEffect, useState, useRef } from "react";
import "./app.css";

// ─────────────────────────────────────────────
//  PUT YOUR FILES IN THE /public FOLDER:
//
//  📷 Photo  →  public/me.jpg
//  🎵 Song   →  public/song.mp3
//
//  Then change the filenames below if needed:
// ─────────────────────────────────────────────
const MY_PHOTO = "/me.jpg";       // ← your photo filename in public/
const MY_SONG  = "/song.mp3";     // ← your song filename in public/
const SONG_NAME = "welcome and goodbye"; // ← song display name

const thoughts = [
  "mayar...",
  "i keep thinking about you.",
  "i can't get it out of my head.",
  "do you think about me too?",
  "i miss you so much it hurts.",
  "هموتت جفافي العاطفي مخليني مش قادر اعيش",
  "بحبك ميار😙"
];

export default function App() {
  const [currentThought, setCurrentThought] = useState(0);
  const [visible, setVisible] = useState(true);
  const [musicNote, setMusicNote] = useState(false);

  // player state
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress]   = useState(0);
  const [duration, setDuration]   = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // cycle thoughts
  useEffect(() => {
    const iv = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrentThought((p) => (p + 1) % thoughts.length);
        setVisible(true);
      }, 600);
    }, 3200);
    return () => clearInterval(iv);
  }, []);

  // music note pop
  useEffect(() => {
    const iv = setInterval(() => {
      setMusicNote(true);
      setTimeout(() => setMusicNote(false), 1200);
    }, 4000);
    return () => clearInterval(iv);
  }, []);

  // audio events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      setProgress(audio.duration ? (audio.currentTime / audio.duration) * 100 : 0);
    };
    const onLoaded = () => setDuration(audio.duration);
    const onEnded  = () => setIsPlaying(false);
    audio.addEventListener("timeupdate",     onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("ended",          onEnded);
    return () => {
      audio.removeEventListener("timeupdate",     onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("ended",          onEnded);
    };
  }, []);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) { audio.pause(); setIsPlaying(false); }
    else           { audio.play();  setIsPlaying(true);  }
  }

  function handleSeek(e: React.ChangeEvent<HTMLInputElement>) {
    const audio = audioRef.current;
    if (!audio) return;
    const val = Number(e.target.value);
    audio.currentTime = (val / 100) * audio.duration;
    setProgress(val);
  }

  function formatTime(s: number) {
    if (!s || isNaN(s)) return "0:00";
    const m   = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  }

  return (
    <div className="page">
      <div className="grain" />
      <span className={`music-float ${musicNote ? "pop" : ""}`}>♪</span>

      {/* ── song bar top ── */}
      <div className="song-bar">
        <span className="song-dot" />
        <span className="song-text">
          {SONG_NAME}
        </span>
      </div>

      {/* ── main scene ── */}
      <div className="scene">

        {/* thought bubble */}
        <div className="thought-wrap">
          <div className={`thought-bubble ${visible ? "show" : "hide"}`}>
            <span className="thought-text">{thoughts[currentThought]}</span>
          </div>
          <div className="dots">
            <span className="dot big" />
            <span className="dot mid" />
            <span className="dot small" />
          </div>
        </div>

        {/* ── PHOTO — just put me.jpg in public/ ── */}
        <div className="photo-zone">
          <div className="photo-frame">
            <img
              src={MY_PHOTO}
              alt="me thinking of mayar"
              className="photo"
              draggable={false}
            />
          </div>
        </div>

        {/* ── MUSIC PLAYER — just put song.mp3 in public/ ── */}
        <div className="music-zone">
          <audio ref={audioRef} src={MY_SONG} preload="metadata" />
          <div className="player">
            <div className="player-info">
              <span className="player-note">♪</span>
              <span className="player-name">{SONG_NAME}</span>
            </div>
            <div className="player-controls">
              <button className="play-btn" onClick={togglePlay}>
                {isPlaying ? "⏸" : "▶"}
              </button>
              <div className="progress-wrap">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={progress}
                  onChange={handleSeek}
                  className="progress-bar"
                />
                <div className="time-row">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ── lyric strip ── */}
      <div className="lyric-strip">
        "from Seif to his Mayar"
      </div>
    </div>
  );
}
