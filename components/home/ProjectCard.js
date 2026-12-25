import Link from 'next/link';
import Media from '../Media';
import Image from 'next/image';

export default function ProjectCard({ isVideo = false, ...props }) {
  return (
    <Link
      target={props.isExternal ? '_blank' : ''}
      className="relative block w-full select-none group"
      prefetch={false}
      href={props.link}
    >
      <div className="relative game-border group-hover:opacity-80">
        <Media isVideo={isVideo} src={props.content} preload={props.preload} />

        {props.notionLabel && (
          <div className="border border-black/20 border-solid w-fit flex items-center gap-2 absolute bottom-4 inset-x-0 mx-auto px-3 py-1 bg-white text-black rounded-full">
            <p className="body uppercase tracking-normal text-xs">Acquired by Notion</p>

            <Image src="/notion-logo.svg" alt="" width={14} height={14} />
          </div>
        )}
      </div>

      <div className="mt-3">
        <h1 className={`body text-zinc-50`}>{props.title}</h1>
        <p className="caption text-zinc-500">{props.description}</p>
        {props.locked && (
          <p className="caption absolute text-neutral-100 rounded-md right-4 top-4 px-2 z-10 py-1 bg-gray-800 shadow-xl">
            LOCKED
          </p>
        )}
      </div>
    </Link>
  );
}
