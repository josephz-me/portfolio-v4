import { useEffect, useRef } from 'react';

// Reserve the encoded frame size before the browser has any video metadata.
const dimensions = {
  '/project-covers/apple.mp4': [1944, 1222],
  '/project-covers/brain-nested-query.mp4': [1572, 1570],
  '/project-covers/pixel-push.mp4': [2878, 1750],
  '/project-covers/thinkspace.mp4': [1920, 1080],
  '/work/azuki/cp-slideshow.mp4': [3020, 1726],
  '/work/azuki/cp-badges.mp4': [2724, 1474],
  '/work/azuki/cp-highlights.mp4': [1976, 682],
  '/work/azuki/s2-reveal-animation.mp4': [3024, 1804],
  '/work/brain/followup-queries.mp4': [952, 1556],
  '/work/brain/followup-queries-zoomed.mp4': [1282, 1558],
  '/work/brain/fluid-search.mp4': [1118, 1886],
  '/work/brain/food-preferences.mp4': [1064, 1796],
  '/work/brain/reorder-suggestions.mp4': [1064, 1796],
  '/work/experiments/contextual-media.mp4': [2022, 1314],
  '/work/experiments/sensor-matrix-c.mp4': [1920, 1080],
  '/work/experiments/sensor-chess.mp4': [1920, 1080],
  '/work/metalink/global-navbar.mp4': [2704, 1626],
};

export default function CardVideo({ src, className, controls = false, preview = false }) {
  const ref = useRef(null);
  const [width, height] = dimensions[src] || [16, 9];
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
        if (preview) return;
        video.controls = true;
      }
      if (video.getAttribute('src') !== src) video.src = src;
      if (!reducedMotion.matches) {
        video.play().catch(error => {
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
    <video
      ref={ref}
      aria-hidden={preview || undefined}
      className={className}
      width={width}
      height={height}
      style={{ aspectRatio: `${width} / ${height}` }}
      poster={poster}
      preload="none"
      controls={controls}
      playsInline
      loop
      muted
    />
  );
}
