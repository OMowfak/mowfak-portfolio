import Image from "next/image";
import { src } from "@/lib/image";

type Props = {
  url: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Fill the parent box (parent must be positioned). */
  fill?: boolean;
  width?: number;
  height?: number;
  photo?: boolean;
};

export function Img({ url, alt, className = "", sizes, priority, fill = true, width, height, photo = true }: Props) {
  const cls = `${photo ? "photo " : ""}${className}`;
  if (fill) {
    return (
      <Image
        src={src(url)}
        alt={alt}
        fill
        sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
        priority={priority}
        className={`object-cover ${cls}`}
      />
    );
  }
  return (
    <Image
      src={src(url)}
      alt={alt}
      width={width ?? 1600}
      height={height ?? 1000}
      sizes={sizes ?? "(min-width: 1024px) 33vw, 100vw"}
      priority={priority}
      className={`h-auto w-full ${cls}`}
    />
  );
}
