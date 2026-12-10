import { useState, type ComponentPropsWithoutRef } from 'react';
import { ImageOff } from 'lucide-react';

type Props = Omit<ComponentPropsWithoutRef<'img'>, 'onError'> & { sourceUrl?: string };

export function ArchiveImage({ src, alt, sourceUrl, ...props }: Props) {
  const [failedSrc, setFailedSrc] = useState<string>();
  if (!src || failedSrc === src) {
    return (
      <span className="flex min-h-12 flex-wrap items-center justify-center gap-1.5 p-2 text-center text-xs text-[#D8B779]" role="status">
        <ImageOff className="h-4 w-4" aria-hidden="true" />
        <span>Không tải được ảnh: {alt}</span>
        {sourceUrl && <a className="underline" href={sourceUrl} target="_blank" rel="noreferrer">Xem nguồn gốc</a>}
      </span>
    );
  }
  return <img {...props} src={src} alt={alt} onError={() => setFailedSrc(src)} />;
}
