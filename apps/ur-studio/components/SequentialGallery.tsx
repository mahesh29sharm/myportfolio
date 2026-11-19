"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { sequentialProjects } from "../../../packages/creative-archive";

export function SequentialGallery() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const artwork = sequentialProjects[active];

  const move = (direction: number) => {
    setActive((current) => (current + direction + sequentialProjects.length) % sequentialProjects.length);
  };

  return (
    <div className="sequence-gallery">
      <div className="sequence-stage" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.figure
            key={artwork.title}
            initial={reduceMotion ? false : { opacity: 0, x: 22 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -22 }}
            transition={{ duration: .45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={artwork.src} alt={`${artwork.title}, ${artwork.descriptor}`} priority={active === 0} sizes="(max-width: 900px) 88vw, 52vw" />
          </motion.figure>
        </AnimatePresence>
        <div className="sequence-counter">{String(active + 1).padStart(2, "0")} / {String(sequentialProjects.length).padStart(2, "0")}</div>
      </div>

      <div className="sequence-control">
        <p>Selected sequential storytelling</p>
        <h3>{artwork.title}</h3>
        <span>{artwork.descriptor}</span>
        <p className="sequence-story">{artwork.story}</p>
        <div className="sequence-arrows">
          <button type="button" onClick={() => move(-1)} aria-label="Previous artwork">←</button>
          <button type="button" onClick={() => move(1)} aria-label="Next artwork">→</button>
        </div>
        <div className="sequence-tabs" role="tablist" aria-label="Sequential artwork selection">
          {sequentialProjects.map((item, index) => (
            <button key={item.title} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)}>
              <span>{String(index + 1).padStart(2, "0")}</span>{item.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
