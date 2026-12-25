export default function ExternalVideo({ url }) {
  return (
    <iframe
      className="col-span-full md:col-start-5 w-full aspect-video"
      title="Project video"
      loading="lazy"
      src={url}
      allowFullScreen
    />
  );
}
