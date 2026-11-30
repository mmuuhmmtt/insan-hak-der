import { Film } from "lucide-react";

interface CorporateVideoCardProps {
  src: string;
  poster?: string;
  title?: string;
  durationLabel?: string;
}

export function CorporateVideoCard({
  src,
  poster,
  title = "İnsan Hak-Der Kurumsal Tanıtım Videosu",
  durationLabel = "02:35",
}: CorporateVideoCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border-warm bg-white p-2.5 shadow-sm">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#122617]">
        <video
          src={src}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          aria-label={title}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex items-center justify-between gap-3 px-2 pt-2.5 pb-1 text-xs text-text-secondary">
        <span className="inline-flex items-center gap-1.5 font-semibold text-text-primary">
          <Film className="h-3.5 w-3.5 text-brand-green-accent" aria-hidden="true" />
          <span>{title}</span>
        </span>
        {durationLabel ? (
          <span className="rounded-md bg-brand-green-soft px-2 py-0.5 font-semibold text-brand-green-text tabular-nums">
            {durationLabel}
          </span>
        ) : null}
      </div>
    </div>
  );
}
