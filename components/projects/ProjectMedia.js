import CardVideo from '../CardVideo';
import FadingImage from '../FadingImage';
import { useRouter } from 'next/router';
import ProjectBody from './ProjectBody';
import { cn } from '../../lib/utils';

const bgColors = {
  plane: ['bg-gray-200'],
  skiff: ['bg-gray-200', 'bg-[#4F4C59]'],
  azuki: ['bg-[#EBEBE6]', 'bg-gray-800'],
  metalink: ['bg-gray-700'],
  experiments: ['bg-white/[.15]'],
};

export default function ProjectMedia(props) {
  const colors = bgColors[useRouter().pathname.slice(1)];
  const { pAll, pt, pr, pb, pl, large, src } = props;
  const corners = cn(
    pAll && 'rounded md:rounded-md',
    pt && pl && 'rounded-tl md:rounded-tl-lg',
    pt && pr && 'rounded-tr md:rounded-tr-lg',
    pb && pl && 'rounded-bl md:rounded-bl-lg',
    pb && pr && 'rounded-br-md md:rounded-br-lg'
  );

  return (
    <>
      <div
        id={props.id}
        className={cn(
          'relative overflow-hidden col-start-1 col-end-13',
          colors?.[props.dark ? 1 : 0],
          !large && 'md:col-start-5',
          (pl || pr || pt || pb || pAll) && 'border-solid border-neutral-800 border',
          pAll && 'p-4 md:p-10',
          pl && 'pl-4 md:pl-10',
          pr && 'pr-4 md:pr-10',
          pb && 'pb-4 md:pb-10',
          pt && 'pt-4 md:pt-10'
        )}
      >
        {props.isVideo ? (
          <CardVideo
            className={cn('w-full h-auto', corners)}
            src={src}
            controls={props.hasControl}
          />
        ) : (
          <FadingImage
            dark={props.dark}
            src={src}
            alt={props.alt || ''}
            className={cn('w-full h-auto', corners, !props.noShadow && 'shadow-2xl')}
            sizes={
              large
                ? '(min-width: 1800px) 1776px, 100vw'
                : '(min-width: 1800px) 1180px, (min-width: 768px) 66vw, calc(100vw - 24px)'
            }
          />
        )}
      </div>
      {props.children && <ProjectBody caption>{props.children}</ProjectBody>}
    </>
  );
}
