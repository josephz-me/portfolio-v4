import { useState, useSyncExternalStore } from 'react';
import * as loadingCopy from './loadingCopy';

const emptySubscribe = () => () => {};

export default function Preloader({ dark, hideTextMobile }) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [randomPhrase] = useState(() => loadingCopy.combineCopy());
  const loadingPhrase = isClient ? randomPhrase : 'Loading...';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden rounded-md motion-safe:animate-pulse bg-white/[.03]"
    >
      <p
        className={`caption flex h-full justify-center items-center ${dark ? 'text-white' : 'text-zinc-500'}`}
      >
        <span className={hideTextMobile ? 'hidden md:inline' : ''}>{loadingPhrase}</span>
        <span className="motion-safe:animate-bounce">.</span>
        <span className="motion-safe:animate-bounce [animation-delay:0.1s]">.</span>
        <span className="motion-safe:animate-bounce [animation-delay:0.2s]">.</span>
      </p>
    </div>
  );
}
