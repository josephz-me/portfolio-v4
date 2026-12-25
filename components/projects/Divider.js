export default function Divider(props) {
  return (
    <hr
      className={`${
        props.full ? '' : 'md:col-start-5'
      } col-start-1 col-end-13 border-t border-white/[.15] border-solid`}
    />
  );
}
