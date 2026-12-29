import { useState } from 'react';
import RemoteImage from './RemoteImage';
import { cn } from '../lib/utils';

export default function BookCover({ queueReveal, ...props }) {
  const [visible, setVisible] = useState(false);
  const reveal = () => queueReveal(() => setVisible(true));

  return (
    <RemoteImage
      {...props}
      className={cn(
        'object-cover object-top transition-opacity duration-100',
        !visible && 'opacity-0'
      )}
      onLoad={reveal}
      onError={reveal}
    />
  );
}
