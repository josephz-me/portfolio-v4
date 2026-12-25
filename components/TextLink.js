import Link from 'next/link';
export default function TextLink(props) {
  const Anchor = props.link?.startsWith('/') ? Link : 'a';
  const content = (
    <>
      <Anchor
        className="cursor-pointer border-dotted hover:bg-yellow-300/10 px-[2px] hover:text-yellow-300 pt-[2px] dotted-underline"
        target={props.sameTab ? '' : '_blank'}
        rel="noreferrer"
        href={props.link}
      >
        {props.children}
      </Anchor>
      <sup
        className={`${
          props.super ? 'font-mono' : 'font-sans'
        } leading-[0] text-[10px] font-light text-yellow-300`}
      >
        {props.super ? props.super : '↗'}
      </sup>
    </>
  );

  if (props.inline === false) {
    return <p>{content}</p>;
  }
  return content;
}
