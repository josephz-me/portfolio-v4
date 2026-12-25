import Media from '../Media';

export default function ProjectHero({ content, isVideo }) {
  return (
    <div className="relative col-span-full mb-2 md:mb-6 h-[60vw] md:h-[min(50vw,900px)] overflow-hidden select-none">
      <Media hero isVideo={isVideo} src={content} />
    </div>
  );
}
