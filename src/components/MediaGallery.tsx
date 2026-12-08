"use client";

import { useEffect, useRef, useState } from "react";

export type CreativeItem = {
  title: string;
  type: "video" | "image";
  src: string;
  poster?: string;
  alt?: string;
};

type MediaGalleryProps = {
  items: CreativeItem[];
  presentation?: "phone" | "editorial";
};

export default function MediaGallery({ items, presentation = "phone" }: MediaGalleryProps) {
  const [selected, setSelected] = useState<CreativeItem | null>(null);
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!selected) return;
    close.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return <>
    <div className={presentation === "phone" ? "phone-gallery" : "photo-gallery"}>
      {items.map((item, index) => <button key={item.title} className={presentation === "phone" ? "phone-card" : "photo-card"} onClick={() => setSelected(item)} aria-label={`Open ${item.title}`}>
        {presentation === "phone" ? <span className={`phone phone-${index + 1}`}><span className="phone-speaker"/><span className="phone-screen">{item.type === "video" ? item.poster ? <img src={item.poster} alt=""/> : <span className="video-mark" aria-hidden="true">▶</span> : <img src={item.src} alt=""/>}</span><span className="phone-home"/></span> : <span className="photo-frame"><img src={item.src} alt=""/></span>}
        <span className="phone-caption">{item.title}<i>↗</i></span>
      </button>)}
    </div>
    {selected && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><section className="media-modal" role="dialog" aria-modal="true" aria-labelledby="media-title"><button ref={close} className="modal-close" onClick={() => setSelected(null)} aria-label="Close media viewer">×</button><p className="eyebrow">CREATIVE PORTFOLIO</p><h2 id="media-title">{selected.title}</h2><div className="media-empty">{selected.type === "video" ? <video src={selected.src} poster={selected.poster} controls playsInline preload="metadata">Your browser does not support video playback.</video> : <img src={selected.src} alt={selected.alt ?? selected.title}/>}</div></section></div>}
  </>;
}
