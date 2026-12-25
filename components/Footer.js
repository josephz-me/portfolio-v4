import GridContainer from './GridContainer';
import TextLink from './TextLink';
const GLOBAL_SPACING = 'pb-16 pt-4';
const BREAKPOINT = 'col-start-1 col-end-13';

export default function Footer() {
  return (
    <footer
      className={` flex flex-col items-center body bg-[#1C1C1C] dot-grid z-[1] w-full sticky bottom-0 text-zinc-100`}
    >
      <GridContainer className="px-3 gap-y-8" footerSpacing={GLOBAL_SPACING}>
        <div className={`flex-col space-y-2 ${BREAKPOINT} caption md:col-start-1 md:col-end-6`}>
          <span className="flex flex-row space-x-2 align-middle">
            <p className="self-center w-min px-2 pt-1 pb-[2px] mono lowercase text-yellow-300 border-yellow-300 border border-solid rounded-full">
              v4.3.0
            </p>
            <p className="self-center px-2 pt-1 pb-[2px] mono uppercase text-zinc-600">
              Last updated {process.env.NEXT_PUBLIC_UPDATED_DATE}
            </p>
          </span>
        </div>

        <span className={`flex flex-col space-y-1 ${BREAKPOINT} md:col-start-7 md:col-end-9`}>
          <TextLink inline={false} sameTab link="/reading">
            Reading
          </TextLink>
          <TextLink inline={false} link="https://www.linkedin.com/in/josephhhz/">
            Linkedin
          </TextLink>
          <TextLink inline={false} link="https://www.instagram.com/josephhhz/">
            Instagram
          </TextLink>
          <TextLink inline={false} link="https://twitter.com/josephhhhz">
            Twitter
          </TextLink>
        </span>
        <div className={`flex flex-col space-y-1 ${BREAKPOINT} md:col-start-9`}>
          <p>{`Let's build something together.`}</p>
          <span>
            <TextLink link="mailto:jxsephz@gmail.com">{`jxsephz@gmail.com`}</TextLink>
          </span>
        </div>
      </GridContainer>
    </footer>
  );
}
