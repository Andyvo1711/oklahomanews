import Image from "next/image";

interface ArticleImageProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  sizes?: string;
  preload?: boolean;
}

/**
 * Fixed-aspect-ratio image wrapper using next/image with object-cover.
 * Stick to landscape ratios: most covers are landscape and many are group
 * shots. The crop is weighted toward the top so faces survive in the few
 * portrait covers.
 */
export function ArticleImage({
  src,
  alt,
  aspectClassName = "aspect-[3/2]",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  preload = false,
}: ArticleImageProps) {
  return (
    <div className={`relative ${aspectClassName} overflow-hidden bg-cloud-gray`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover object-[50%_25%] transition-transform duration-500 group-hover:scale-[1.03]"
        preload={preload}
      />
    </div>
  );
}
