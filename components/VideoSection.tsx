"use client";

import { useState, useRef, useEffect } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Sparkles,
  Film,
  Compass,
  Sun,
  Waves,
} from "lucide-react";

interface SceneMarker {
  time: number;
  label: string;
  sub: string;
  icon: React.ReactNode;
}

const sceneMarkers: SceneMarker[] = [
  {
    time: 0,
    label: "The Architecture",
    sub: "Earthen Plaster & Light",
    icon: <Compass size={14} className="gold-icon" />,
  },
  {
    time: 10,
    label: "Sanctuary Suites",
    sub: "Private Pools & Flora",
    icon: <Waves size={14} className="gold-icon" />,
  },
  {
    time: 20,
    label: "Slow Living",
    sub: "Sunset & Gastronomy",
    icon: <Sun size={14} className="gold-icon" />,
  },
];

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);

  const hideControlsTimer = useRef<NodeJS.Timeout | null>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const curr = videoRef.current.currentTime;
    const dur = videoRef.current.duration || 1;
    setCurrentTime(curr);
    setProgress((curr / dur) * 100);

    // Update active scene highlight
    if (curr >= 20) setActiveSceneIdx(2);
    else if (curr >= 10) setActiveSceneIdx(1);
    else setActiveSceneIdx(0);
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const targetPercent = parseFloat(e.target.value);
    const newTime = (targetPercent / 100) * (videoRef.current.duration || 1);
    videoRef.current.currentTime = newTime;
    setProgress(targetPercent);
  };

  const jumpToScene = (time: number, idx: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = time;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    }
    setActiveSceneIdx(idx);
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
    if (isPlaying) {
      hideControlsTimer.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }
  };

  useEffect(() => {
    return () => {
      if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
    };
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <section className="video-section">
      <div className="video-section__inner">
        {/* Section Header */}
        <div className="video-section__header">
          <span className="video-section__tag">
            <Sparkles size={13} className="sparkle-icon" />
            CINEMATIC JOURNEY
          </span>
          <h2 className="video-section__title">The Spirit of Casa Cook</h2>
          <p className="video-section__subtitle">
            Step inside our sanctuaries. Experience the warm rhythm of barefoot
            luxury, organic architecture, and unhurried Mediterranean horizons.
          </p>
        </div>

        {/* Video Player Container */}
        <div
          ref={containerRef}
          className={`video-player-frame ${isPlaying ? "is-playing" : "is-paused"}`}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => isPlaying && setShowControls(false)}
        >
          <video
            ref={videoRef}
            className="video-element"
            src="/videos/casa-cook-family-ad.mp4"
            poster="/about_hero.png"
            playsInline
            loop
            muted={isMuted}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onClick={togglePlay}
          />

          {/* Big Center Play Button (When Paused) */}
          {!isPlaying && (
            <button
              onClick={togglePlay}
              className="video-play-center-btn"
              aria-label="Play Video"
            >
              <div className="play-pulse-ring" />
              <div className="play-pulse-ring-outer" />
              <div className="play-icon-circle">
                <Play size={28} className="play-arrow" />
              </div>
              <span className="play-btn-label"></span>
            </button>
          )}

          {/* Video Badges */}
          <div
            className={`video-corner-badge top-left ${!showControls && isPlaying ? "hidden-control" : ""}`}
          >
            <Film size={12} className="gold-icon" />
            <span>4K CINEMATIC RETREAT</span>
          </div>

          <div
            className={`video-corner-badge top-right ${!showControls && isPlaying ? "hidden-control" : ""}`}
          >
            <span>RHODES • EL GOUNA • IBIZA • CHANIA</span>
          </div>

          {/* Bottom Custom Controls Bar */}
          <div
            className={`video-controls-bar ${showControls ? "visible" : "hidden"}`}
          >
            {/* Progress Slider */}
            <div className="video-progress-container">
              <input
                type="range"
                min="0"
                max="100"
                step="0.1"
                value={progress}
                onChange={handleSeek}
                className="video-progress-slider"
                aria-label="Seek Video Time"
              />
              <div
                className="video-progress-filled"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Controls Row */}
            <div className="video-controls-row">
              <div className="video-controls-left">
                <button
                  onClick={togglePlay}
                  className="control-icon-btn"
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                </button>

                <button
                  onClick={toggleMute}
                  className="control-icon-btn"
                  aria-label={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>

                <div className="video-time-display">
                  <span>{formatTime(currentTime)}</span>
                  <span className="time-sep">/</span>
                  <span>{formatTime(duration || 30)}</span>
                </div>
              </div>

              <div className="video-controls-right">
                <button
                  onClick={toggleFullscreen}
                  className="control-icon-btn"
                  aria-label={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                >
                  {isFullscreen ? (
                    <Minimize size={18} />
                  ) : (
                    <Maximize size={18} />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Scene Navigation Chapters Bar */}
        <div className="video-chapters-bar">
          {sceneMarkers.map((marker, idx) => (
            <button
              key={idx}
              onClick={() => jumpToScene(marker.time, idx)}
              className={`video-chapter-btn ${activeSceneIdx === idx ? "active" : ""}`}
            >
              <div className="chapter-icon-box">{marker.icon}</div>
              <div className="chapter-text-box">
                <span className="chapter-title">{marker.label}</span>
                <span className="chapter-sub">{marker.sub}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
