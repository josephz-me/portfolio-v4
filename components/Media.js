import Image from 'next/image';
import React, { useState, useRef } from 'react';
import Preloader from './Preloader';
import imageFade from './imageFade.module.css';

export default function ProjectMedia(props) {
  const [isContentLoaded, setIsContentLoaded] = useState(false);
  const vidRef = useRef(null);
  const [videoDimensions, setVideoDimensions] = useState({
    width: 0,
    height: 0,
  });

  const handleVideoMetadataLoaded = () => {
    if (vidRef.current) {
      setVideoDimensions({
        width: vidRef.current.videoWidth,
        height: vidRef.current.videoHeight,
      });
    }
  };

  //preloader
  const handleContentLoad = e => {
    setIsContentLoaded(true);
  };

  const handleVideoRef = node => {
    vidRef.current = node;
    if (node && node.readyState >= 3) {
      setIsContentLoaded(true);
    }
  };

  return (
    <div className={`${props.className} relative w-full overflow-hidden`}>
      <article
        className={`overflow-hidden object-cover w-full h-full ${
          props.isVideo ? 'transition-opacity duration-500 ease-out' : ''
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
            onLoadedMetadata={handleVideoMetadataLoaded}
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
