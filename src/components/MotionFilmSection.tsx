import { useState } from 'react';
import { PlayCircle } from 'lucide-react';
import { VIDEO_CHAPTERS } from '../data/catalog';

export function MotionFilmSection() {
  const [activeChapterId, setActiveChapterId] = useState(VIDEO_CHAPTERS[0].id);
  const [videoError, setVideoError] = useState(false);

  const activeChapter =
    VIDEO_CHAPTERS.find((chapter) => chapter.id === activeChapterId) ?? VIDEO_CHAPTERS[0];

  const handleSelectChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    setVideoError(false);
  };

  return (
    <section id="runway-film" className="py-20 sm:py-24 bg-obsidian text-alabaster">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs text-electric tracking-wide">
                02. Kinetic Drape Study
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight mt-2">
                Engineered for Real Motion.
              </h2>
            </div>

            <p className="text-alabaster/80 text-sm sm:text-base leading-relaxed">
              Static lookbooks cannot capture how four-way articulated seams and ultralight Japanese nylon respond to wind and stride. Watch our Milan and Tokyo studio motion tests featuring the{' '}
              <span className="text-alabaster font-medium">Aero-Sculpt Trench</span> and{' '}
              <span className="text-alabaster font-medium">Merino-Carbon Knit</span>.
            </p>

            <div className="space-y-3 pt-1">
              {VIDEO_CHAPTERS.map((chapter) => {
                const isSelected = chapter.id === activeChapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleSelectChapter(chapter.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-electric ${
                      isSelected
                        ? 'bg-white/10 border-electric/60'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div>
                      <p
                        className={`font-mono text-xs ${
                          isSelected ? 'text-electric' : 'text-alabaster/55'
                        }`}
                      >
                        {chapter.indexLabel}
                      </p>
                      <p className="font-display font-bold text-base mt-0.5 text-alabaster">
                        {chapter.title}
                      </p>
                    </div>
                    <PlayCircle
                      className={`w-5 h-5 shrink-0 ${
                        isSelected ? 'text-electric' : 'text-alabaster/60'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-xl overflow-hidden border border-white/15 bg-charcoal aspect-[16/10]">
              {!videoError ? (
                <video
                  key={activeChapter.src}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  poster={activeChapter.poster}
                  onError={() => setVideoError(true)}
                >
                  <source src={activeChapter.src} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={activeChapter.poster}
                  alt={activeChapter.caption}
                  className="w-full h-full object-cover"
                />
              )}

              <div className="absolute top-4 left-4 pointer-events-none bg-obsidian/80 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/15">
                <span className="font-mono text-xs text-alabaster">{activeChapter.caption}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
