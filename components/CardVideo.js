import { useEffect, useRef, useState } from 'react';
import { getVideoAspectRatio } from '../lib/videoAspectRatio';
import Preloader from './Preloader';

export default function CardVideo({ src, className, controls = false, preview = false }) {
  const ref = useRef(null);
  const [loading, setLoading] = useState(false);
  const poster = src.startsWith('/project-covers/') ? src.replace('.mp4', '.webp') : undefined;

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
        setLoading(false);
        if (preview) return;
        video.controls = true;
      }
      if (video.getAttribute('src') !== src) {
        setLoading(!reducedMotion.matches);
        video.src = src;
      }
      if (!reducedMotion.matches) {
        video.play().catch(error => {
          if (error.name !== 'AbortError') setLoading(false);
          if (!preview && error.name !== 'AbortError') video.controls = true;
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
        className="absolute inset-0 w-full h-full object-cover"
        poster={poster}
        preload="none"
        controls={controls}
        onLoadedData={() => setLoading(false)}
        onError={() => setLoading(false)}
        playsInline
        loop
        muted
      />
      {loading && <Preloader />}
    </div>
  );
}
