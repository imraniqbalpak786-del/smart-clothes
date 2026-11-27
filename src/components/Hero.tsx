import { useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { HERO_MEDIA } from '../data/catalog';

export function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video || videoFailed) return;
    if (video.paused) {
      video.play().catch(() => setVideoFailed(true));
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section className="relative w-full min-h-[82vh] flex items-end bg-obsidian text-alabaster overflow-hidden">
      <img
        src={HERO_MEDIA.poster}
        alt="Smart Clothes Series 04 obsidian technical parka in architectural concrete courtyard"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
      />

      {!videoFailed && (
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover opacity-75"
          autoPlay
          muted
          loop
          playsInline
          poster={HERO_MEDIA.poster}
          onError={() => setVideoFailed(true)}
        >
          {HERO_MEDIA.videoSources.map((src) => (
            <source key={src} src={src} type="video/mp4" />
          ))}
        </video>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-obsidian/20" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-14 pt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-mono text-xs tracking-wider text-alabaster/75">
              Series 04 · Bio-Responsive Apparel · Kinetic Atelier
            </p>

            <h1 className="font-display font-extrabold text-[clamp(2.5rem,4.8vw,4.5rem)] tracking-tight leading-[0.98] max-w-3xl">
              Garments That Think &amp; Adapt.
            </h1>

            <p className="max-w-xl text-alabaster/80 text-base sm:text-lg leading-relaxed">
              Architectural silhouettes engineered with phase-change micro-fibers, hydrophobic nano-weaves, and zero-seam kinetic tailoring for shifting climates.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#collection"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-alabaster text-obsidian font-semibold text-sm hover:bg-electric hover:text-obsidian transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-electric"
              >
                <span>Explore Collection</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#fabric-tech"
                className="inline-flex items-center px-6 py-3.5 rounded-lg bg-white/10 backdrop-blur-md border border-white/25 text-alabaster font-medium text-sm hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-electric"
              >
                Inspect Smart Weave
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 bg-obsidian/80 backdrop-blur-xl border border-white/15 p-5 rounded-xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs text-alabaster/70">Lookbook Film 01</span>
              {!videoFailed && (
                <button
                  type="button"
                  onClick={togglePlayback}
                  className="inline-flex items-center gap-1.5 text-xs font-mono bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Pause Film' : 'Play Film'}</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="font-mono text-[11px] text-alabaster/60">Thermal Shift</p>
                <p className="font-mono tabular-nums font-bold text-base text-electric mt-0.5">
                  ±6.5°C
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-alabaster/60">Hydro Rating</p>
                <p className="font-mono tabular-nums font-bold text-base text-alabaster mt-0.5">
                  20,000mm
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-alabaster/60">Garment Wt</p>
                <p className="font-mono tabular-nums font-bold text-base text-alabaster mt-0.5">
                  310g
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
