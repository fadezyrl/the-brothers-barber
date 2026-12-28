import Image from "next/image";

export default function Logo() {
  return (
    <Image
      className="logo-img"
      src="/assets/logo-brothers.png"
      alt=""
      width={160}
      height={160}
      preload
    />
  );
}
