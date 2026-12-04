import { Film } from "lucide-react";

interface CorporateVideoCardProps {
  src: string;
  poster?: string;
  title?: string;
  durationLabel?: string;
  preload?: "none" | "metadata";
}

export function CorporateVideoCard({
  src,
  poster,
  title = "İnsan Hak-Der Kurumsal Tanıtım Videosu",
  durationLabel = "02:35",
  preload = "metadata",
}: CorporateVideoCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border-warm bg-white p-2.5 shadow-lg">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#122617]">
        <video
          src={src}
          poster={poster}
          controls
          playsInline
          preload={preload}
          aria-label={title}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex items-center justify-between gap-3 px-2.5 pt-3 pb-1 text-xs text-text-secondary sm:text-sm">
        <span className="inline-flex items-center gap-2 font-semibold text-text-primary">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-brand-green-soft text-brand-green-text">
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>{title}</span>
        </span>
        {durationLabel ? (
          <span className="shrink-0 rounded-md bg-brand-green-soft px-2.5 py-0.5 text-xs font-bold text-brand-green-text tabular-nums">
            {durationLabel}
          </span>
        ) : null}
      </div>
    </div>
  );
}
