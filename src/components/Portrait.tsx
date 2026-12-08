import Image from "next/image";

export default function Portrait() {
  return <div className="portrait-art">
    <Image
      src="/images/kainat-portrait.jpg"
      alt="Black-and-white portrait of Kainat Adeel"
      fill
      priority
      sizes="(max-width: 650px) 82vw, 365px"
      className="portrait-photo"
    />
  </div>;
}
