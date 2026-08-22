"use client";

import { useState, useRef, useEffect } from "react";

interface IframePreviewProps {
  url: string;
  title: string;
  accentColor?: string;
  className?: string;
  interactive?: boolean;
}

export default function IframePreview({
  url,
  title,
  accentColor = "var(--accent-amber)",
  className = "",
  interactive = false,
}: IframePreviewProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(0.35);
  const [containerHeight, setContainerHeight] = useState<number>(300);

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const width = containerRef.current.clientWidth;
        const height = containerRef.current.clientHeight;
        if (width > 0) {
          // 1280px is standard desktop browser viewport width
          const computedScale = width / 1280;
          setScale(computedScale);
          setContainerHeight(height);
        }
      }
    };

    updateDimensions();

    const resizeObserver = new ResizeObserver(updateDimensions);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  // Compute scaled height so iframe fills the container height completely without blank gaps
  const iframeHeight = scale > 0 ? Math.max(800, Math.ceil(containerHeight / scale)) : 800;

  return (
    <div className={`relative w-full h-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[#0D0B10] group/preview ${className}`}>
      {/* Browser Chrome Header */}
      <div className="flex items-center justify-between px-3 sm:px-4 py-2 bg-[#141118] border-b border-[var(--border)] text-[10px] font-[family-name:var(--font-mono)] text-[var(--text-dim)] z-20 relative">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
        </div>
        <div className="flex items-center gap-1.5 bg-[#0A0A0B] px-3 py-0.5 rounded-full text-[9px] sm:text-[10px] text-[var(--text-muted)] border border-[var(--border)] truncate max-w-[180px] sm:max-w-[280px]">
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          <span className="truncate">{url.replace(/^https?:\/\//, "")}</span>
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[9px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] hover:text-[var(--accent-amber)] transition-colors flex items-center gap-1"
          title="Open in new tab"
        >
          <span>Live</span>
          <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
            <path d="M1 11L11 1M11 1H5M11 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      {/* Loading Skeleton */}
      {!isLoaded && (
        <div className="absolute inset-0 top-[33px] bg-[#0A0A0B] flex flex-col items-center justify-center gap-3 z-10">
          <div className="w-5 h-5 border-2 border-[var(--border)] border-t-[var(--accent-amber)] rounded-full animate-spin" />
          <span className="text-[9px] font-[family-name:var(--font-mono)] text-[var(--text-dim)] uppercase tracking-wider">
            Loading Live Site...
          </span>
        </div>
      )}

      {/* Dynamic Scaled Viewport Container — fits card width 100% */}
      <div ref={containerRef} className="relative w-full h-[calc(100%-33px)] overflow-hidden bg-[#0A0A0B]">
        <div
          className="absolute top-0 left-0 origin-top-left transition-transform duration-200"
          style={{
            width: "1280px",
            height: `${iframeHeight}px`,
            transform: `scale(${scale})`,
          }}
        >
          <iframe
            src={url}
            title={`${title} live preview`}
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-full border-0 ${interactive ? "" : "pointer-events-none"}`}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms"
          />
        </div>

        {/* Bottom subtle gradient shadow for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-transparent to-transparent opacity-30 pointer-events-none" />
      </div>
    </div>
  );
}
