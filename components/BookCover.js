import { useState } from 'react';
import RemoteImage from './RemoteImage';
import imageFade from './imageFade.module.css';
import { cn } from '../lib/utils';

export default function BookCover({ queueReveal, ...props }) {
  const [visible, setVisible] = useState(false);
  const reveal = () => queueReveal(() => setVisible(true));

  return (
    <RemoteImage
      {...props}
      className={cn('object-cover object-top', visible ? imageFade.loaded : 'opacity-0')}
      style={{ animationDuration: '200ms' }}
      onLoad={reveal}
      onError={reveal}
    />
  );
}
