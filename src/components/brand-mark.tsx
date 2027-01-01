import Image from "next/image";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <Image
      aria-hidden="true"
      alt=""
      className={className}
      height={1024}
      src="/profolio-symbol.png"
      width={1024}
    />
  );
}
