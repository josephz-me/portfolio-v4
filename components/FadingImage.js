import Image from 'next/image';
import { useState } from 'react';
import Preloader from './Preloader';
import RemoteImage from './RemoteImage';
import imageFade from './imageFade.module.css';
import { cn } from '../lib/utils';

export default function FadingImage({
  src,
  alt,
  className,
  dark,
  hideTextMobile,
  remote,
  ...props
}) {
  const [loadedSrc, setLoadedSrc] = useState(null);
  const loaded = loadedSrc === src;
  const Picture = remote ? RemoteImage : Image;

  return (
    <>
      {!loaded && <Preloader dark={dark} hideTextMobile={hideTextMobile} />}
      <Picture
        {...props}
        src={src}
        alt={alt}
        className={cn(className, loaded ? imageFade.loaded : 'opacity-0')}
        onLoad={() => setLoadedSrc(src)}
      />
    </>
  );
}
