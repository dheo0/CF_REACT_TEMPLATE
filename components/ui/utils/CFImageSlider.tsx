"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface SlideItem {
  src: string;
  alt: string;
  caption?: string;
}

interface CFImageSliderProps {
  images: SlideItem[];
  autoPlay?: boolean;
  interval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  showControls?: boolean;
  height?: string;
}

export function CFImageSlider({
  images,
  autoPlay = false,
  interval = 3000,
  showDots = true,
  showArrows = true,
  showControls = false,
  height = "320px",
}: CFImageSliderProps) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const touchStartX = useRef<number | null>(null);

  const prev = useCallback(() => {
    setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
  }, [images.length]);

  const next = useCallback(() => {
    setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));
  }, [images.length]);

  // 자동 재생 — playing 상태로 제어
  useEffect(() => {
    if (!playing || images.length <= 1) return;
    const timer = setInterval(next, interval);
    return () => clearInterval(timer);
  }, [playing, interval, next, images.length]);

  // 키보드 탐색
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [prev, next]);

  // 스와이프 탐색
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    touchStartX.current = null;
  };

  if (images.length === 0) return null;

  return (
    <div
      className="relative overflow-hidden rounded-xl bg-gray-100 select-none"
      style={{ height }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 슬라이드 트랙 */}
      <div
        className="flex h-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map(({ src, alt, caption }, i) => (
          <div key={i} className="relative w-full h-full flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} className="w-full h-full object-cover" />
            {caption && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent text-white text-sm px-5 py-4">
                {caption}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 이전/다음 화살표 */}
      {showArrows && images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-black/30 text-white text-xl hover:bg-black/50 transition-colors backdrop-blur-sm"
          >
            ‹
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-black/30 text-white text-xl hover:bg-black/50 transition-colors backdrop-blur-sm"
          >
            ›
          </button>
        </>
      )}

      {/* 상단 우측: 인덱스 + 재생/정지 버튼 */}
      <div className="absolute top-3 right-3 flex items-center gap-1.5">
        {showControls && images.length > 1 && (
          <button
            onClick={() => setPlaying((p) => !p)}
            className="w-7 h-7 flex items-center justify-center rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors backdrop-blur-sm"
            aria-label={playing ? "정지" : "재생"}
          >
            {playing ? (
              // 정지 아이콘 (두 줄)
              <span className="flex gap-0.5">
                <span className="w-[3px] h-3 bg-white rounded-sm" />
                <span className="w-[3px] h-3 bg-white rounded-sm" />
              </span>
            ) : (
              // 재생 아이콘 (삼각형)
              <span
                className="block border-t-[5px] border-b-[5px] border-l-[8px] border-t-transparent border-b-transparent border-l-white ml-0.5"
              />
            )}
          </button>
        )}
        <div className="bg-black/30 text-white text-xs px-2.5 py-1 rounded-full backdrop-blur-sm tabular-nums">
          {current + 1} / {images.length}
        </div>
      </div>

      {/* 점 인디케이터 */}
      {showDots && images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${
                i === current ? "w-5 h-2 bg-white" : "w-2 h-2 bg-white/50 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
