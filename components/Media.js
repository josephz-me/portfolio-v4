import FadingImage from './FadingImage';
import CardVideo from './CardVideo';

const cardSizes =
  '(min-width: 1800px) 584px, (min-width: 768px) calc((100vw - 48px) / 3), calc(100vw - 24px)';
const heroSizes = '(min-width: 1800px) 1776px, calc(100vw - 24px)';

export default function Media({ src, isVideo, hero = false, preload = false, alt = '' }) {
  const className = hero ? 'object-cover w-full h-full' : 'w-full h-auto';

  return isVideo ? (
    <CardVideo src={src} preview={!hero} className={className} />
  ) : (
    <FadingImage
      src={src}
      alt={alt}
      fill={hero}
      sizes={hero ? heroSizes : cardSizes}
      className={className}
      preload={hero || preload}
    />
  );
}
