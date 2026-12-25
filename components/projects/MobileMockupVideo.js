import CardVideo from '../CardVideo';
import ProjectBody from './ProjectBody';

export default function MobileMockupVideo({ src, zoomed, children }) {
  return (
    <>
      <div className="overflow-hidden col-start-1 col-end-13 bg-white md:col-start-5">
        <CardVideo
          className={`mx-auto h-auto ${zoomed ? 'md:w-[60%] w-[95%]' : 'md:w-[40%] w-[80%]'}`}
          src={src}
        />
      </div>
      {children && <ProjectBody caption>{children}</ProjectBody>}
    </>
  );
}
