import Image from 'next/image';
import React, { useState } from 'react';
import Preloader from './Preloader';
import imageFade from './imageFade.module.css';
import { getVideoAspectRatio } from '../lib/videoAspectRatio';

export default function ProjectMedia(props) {
  const [isContentLoaded, setIsContentLoaded] = useState(false);

  //preloader
  const handleContentLoad = e => {
    setIsContentLoaded(true);
  };

  const handleVideoRef = node => {
    if (node && node.readyState >= 3) {
      setIsContentLoaded(true);
    }
  };

  return (
    <div
      className={`${props.className} relative w-full overflow-hidden`}
      style={props.isVideo ? { aspectRatio: getVideoAspectRatio(props.src) } : undefined}
    >
      <article
        className={`overflow-hidden object-cover w-full h-full ${
          props.isVideo ? 'absolute inset-0 transition-opacity duration-500 ease-out' : ''
        } ${
          isContentLoaded ? (props.isVideo ? 'opacity-100' : imageFade.loaded) : 'opacity-0'
        }`}
      >
        {props.isVideo ? (
          <video
            ref={handleVideoRef}
            className={`object-cover overflow-hidden w-full h-full transition duration-1000 ease-out`}
            playsInline
            loop
            autoPlay
            muted
            src={props.src}
            onCanPlay={handleContentLoad}
          />
        ) : (
          <Image
            alt="project hero"
            className="overflow-hidden"
            layout={props.responsive ? 'responsive' : 'fill'}
            objectFit="cover"
            src={props.src}
            priority
            onLoadingComplete={handleContentLoad}
          />
        )}
      </article>
      <Preloader isContentLoaded={isContentLoaded} />
    </div>
  );
}
