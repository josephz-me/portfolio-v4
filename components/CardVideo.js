import { useEffect, useRef, useState } from 'react';
import { getVideoAspectRatio } from '../lib/videoAspectRatio';
import Preloader from './Preloader';
import imageFade from './imageFade.module.css';

export default function CardVideo({ src, className, controls = false, preview = false }) {
  const ref = useRef(null);
  const [readySrc, setReadySrc] = useState(null);
  const ready = readySrc === src;
  const poster = src.startsWith('/project-covers/') ? src.replace('.mp4', '.webp') : undefined;

  useEffect(() => {
    if (!poster) return;
    const image = new Image();
    image.onload = () => setReadySrc(src);
    image.src = poster;
    return () => {
      image.onload = null;
    };
  }, [src, poster]);

  useEffect(() => {
    const video = ref.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;

    function updatePlayback() {
      if (!visible || document.hidden) {
        video.pause();
        return;
      }
      if (reducedMotion.matches) {
        video.pause();
        if (preview) return;
        setReadySrc(src);
        video.controls = true;
      }
      if (video.getAttribute('src') !== src) {
        video.src = src;
      }
      if (!reducedMotion.matches) {
        video.play().catch(error => {
          if (error.name === 'AbortError') return;
          setReadySrc(src);
          if (!preview) video.controls = true;
        });
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(video);
    document.addEventListener('visibilitychange', updatePlayback);
    reducedMotion.addEventListener('change', updatePlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updatePlayback);
      reducedMotion.removeEventListener('change', updatePlayback);
      video.pause();
    };
  }, [src, preview]);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: getVideoAspectRatio(src) }}
    >
      <video
        ref={ref}
        aria-hidden={preview || undefined}
        className={`absolute inset-0 w-full h-full object-cover ${ready ? imageFade.loaded : 'opacity-0'}`}
        poster={poster}
        preload="none"
        controls={controls}
        onLoadedData={() => setReadySrc(src)}
        onError={() => setReadySrc(src)}
        playsInline
        loop
        muted
      />
      {!ready && <Preloader />}
    </div>
  );
}
