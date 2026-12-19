"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { serviceOptions } from "@/data/serviceCatalog";
import { selectService } from "./HomeServices";
import styles from "./ServiceHouse.module.css";

const media = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/home/queda-casa";

// Coordinates in the uncropped 5:4 video, measured from the top left.
const rooms = [
  { slug: "electricidad", x: 25, y: 39 },
  { slug: "ventanas", x: 52, y: 45 },
  { slug: "casa", x: 24, y: 68 },
  { slug: "electrodomesticos", x: 51, y: 71 },
  { slug: "jardineria", x: 87, y: 68 }
];

export function ServiceHouse() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const player = video.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function followPreference() {
      if (motion.matches) player.pause();
      else void player.play().catch(() => setPlaying(false));
    }
    followPreference();
    motion.addEventListener("change", followPreference);
    return () => motion.removeEventListener("change", followPreference);
  }, []);

  function togglePlayback() {
    const player = video.current!;
    if (player.paused) void player.play().catch(() => setPlaying(false));
    else player.pause();
  }

  return (
    <div className={styles.scene} role="group" aria-label="Elige un servicio en la casa de Queda">
      <video
        ref={video}
        className={styles.video}
        src={media + ".mp4"}
        poster={media + ".webp"}
        width={1250}
        height={1000}
        aria-hidden="true"
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setUnavailable(true)}
      />
      {rooms.map(({ slug, x, y }) => {
        const service = serviceOptions.find((option) => option.slug === slug);
        if (!service) return null;
        const Icon = service.icon;
        return (
          <button
            key={slug}
            type="button"
            className={styles.marker}
            data-edge={x > 75 ? "right" : undefined}
            style={{ left: x + "%", top: y + "%" }}
            aria-label={`Buscar ${service.searchLabel.toLowerCase()}`}
            onClick={() => selectService(slug)}
          >
            <span className={styles.icon}><Icon aria-hidden="true" size={18} /></span>
            <span className={styles.label} aria-hidden="true">{service.searchLabel}</span>
          </button>
        );
      })}
      {!unavailable && (
        <button
          type="button"
          className={styles.playback}
          onClick={togglePlayback}
          aria-label={playing ? "Pausar animación" : "Reproducir animación"}
        >
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
