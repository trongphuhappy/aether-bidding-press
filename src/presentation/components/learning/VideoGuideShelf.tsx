import React from 'react';
import { ExternalLink, Play, Globe } from 'lucide-react';
import type { VideoResource } from '@domain/entities/Book';

interface VideoGuideShelfProps {
  videos: VideoResource[];
  plateImageUrl: string;
}

export const VideoGuideShelf: React.FC<VideoGuideShelfProps> = ({ videos, plateImageUrl }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {videos.map((video, idx) => (
        <article
          key={video.id}
          className="group rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] overflow-hidden flex flex-col justify-between transition hover:bg-[var(--sp-card-hover)]"
        >
          <div>
            {/* Editorial Video Preview Banner */}
            <a
              href={video.url}
              target="_blank"
              rel="noreferrer"
              className="relative block h-44 overflow-hidden border-b border-[var(--sp-border)]"
            >
              <img
                src={plateImageUrl}
                alt={video.title}
                className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500 brightness-[0.65]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-white font-tech text-[10px] tracking-[0.08em] uppercase">
                <span className="px-2.5 py-0.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/25">
                  VIDEO 0{idx + 1} · {video.topicTag}
                </span>
                <span className="px-2 py-0.5 rounded bg-black/60">{video.duration}</span>
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/92 text-[#1C1B19] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
              </div>

              <div className="absolute bottom-3 left-3 right-3 text-white/90 font-tech text-[10.5px] truncate">
                {video.channel}
              </div>
            </a>

            {/* Guided Context & Takeaways */}
            <div className="p-5 sm:p-6 space-y-3">
              <h3 className="font-editorial text-[24px] leading-[1.18] font-medium">
                {video.title}
              </h3>
              <p className="font-body text-[13.5px] leading-[1.65] opacity-85">{video.description}</p>

              <div className="pt-3 border-t border-dotted border-[var(--sp-border-strong)] space-y-1.5">
                <p className="sp-bracket opacity-70">[ DẪN DẮT NỘI DUNG TRONG VIDEO ]</p>
                <ul className="space-y-1.5 font-body text-[13px] leading-[1.55] opacity-90">
                  {video.keyTakeaways.map((item, kIdx) => (
                    <li key={kIdx}>– {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="px-5 sm:px-6 pb-5 pt-2 flex flex-wrap items-center gap-3">
            <a
              href={video.url}
              target="_blank"
              rel="noreferrer"
              className="sp-pill sp-pill-primary text-[11px]"
            >
              <span>Xem video trên YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {video.portalUrl && (
              <a
                href={video.portalUrl}
                target="_blank"
                rel="noreferrer"
                className="sp-pill text-[11px]"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{video.portalLabel ?? 'Cổng Mua sắm công'} ↗</span>
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
};
