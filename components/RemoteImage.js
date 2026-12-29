import Image from 'next/image';
import { useState } from 'react';

export default function RemoteImage({ src, alt, onError, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);

  return (
    <Image
      {...props}
      fill
      src={src}
      alt={alt}
      unoptimized={failedSrc === src}
      onError={event => {
        if (failedSrc === src) onError?.(event);
        else setFailedSrc(src);
      }}
    />
  );
}
