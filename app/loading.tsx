import Image from "next/image";

export default function Loading() {
  return (
    <div className="route-loader" role="status" aria-label="Loading Genovity">
      <div className="route-loader-orbit" aria-hidden="true" />
      <div className="route-loader-logo">
        <Image src="/brand/genovity-logo-light.svg" alt="Genovity" width={607} height={180} priority />
      </div>
      <span className="route-loader-status">Genuinely innovative</span>
    </div>
  );
}
