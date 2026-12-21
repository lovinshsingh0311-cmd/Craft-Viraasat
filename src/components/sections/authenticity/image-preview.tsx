import { ImageFrame } from "@/components/common/image-frame";

export function ImagePreview({ src, name }: { src: string; name: string }) {
  return <figure><ImageFrame src={src} alt="Your selected craft photograph" ratio="landscape" className="rounded-sm" /><figcaption className="type-caption mt-3 truncate text-muted-foreground">{name}</figcaption></figure>;
}
