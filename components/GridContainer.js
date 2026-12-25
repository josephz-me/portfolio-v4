import { twMerge } from 'tailwind-merge';

export default function GridContainer(props) {
  return (
    <section
      className={twMerge(
        'w-full z-10 grid grid-cols-12 grid-gap relative max-w-8xl',
        props.footerSpacing,
        props.className
      )}
    >
      {props.children}
    </section>
  );
}
