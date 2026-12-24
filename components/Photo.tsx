import Image from "next/image";

type PhotoProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
};

export default function Photo({
  src,
  alt,
  className,
  sizes = "100vw",
  preload = false,
}: PhotoProps) {
  return (
    <div className={className ? `ph ${className}` : "ph"}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} />
    </div>
  );
}
