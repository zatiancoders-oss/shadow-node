"use client";

import React from "react";

interface VideoBackgroundProps {
  src: string;
  overlayOpacity?: number;
}

export default function VideoBackground({ src, overlayOpacity = 0.6 }: VideoBackgroundProps) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute w-full h-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
      <div 
        className="absolute inset-0 bg-slate-950" 
        style={{ opacity: overlayOpacity }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950 opacity-100" />
    </div>
  );
}
