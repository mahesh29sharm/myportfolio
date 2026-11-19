"use client";

import Image from "next/image";
import { useState } from "react";
import { asset } from "@/lib/archive";

type Story = {
  title: string;
  subtitle: string;
  description: string;
  slides: number;
  strip?: string;
  frames?: string[];
};

const ramayanFrames = [
  "slice1.png",
  "slice2.png",
  "slice3.png",
  "slice4.png",
  "slice5.png",
  "slice6.png",
  "slice7.jpg",
  "slice8.jpg",
].map((name) => `Multiverse of Shree Ram/${name}`);

const stories: Story[] = [
  {
    title: "The Multiverse of Shree Ram",
    subtitle: "Mythology · Sequential storytelling",
    description: "A familiar epic reimagined through alternate worlds, cinematic pacing, and a contemporary visual language.",
    slides: ramayanFrames.length,
    frames: ramayanFrames,
  },
  {
    title: "Arcane",
    subtitle: "Myth · Power · Atmosphere",
    description: "A visual essay that uses rhythm and world-building to make each frame feel like the next beat of a larger story.",
    slides: 10,
    strip: "Carousel- visual storytelling/Arcane 1.jpg",
  },
  {
    title: "Oppenheimer",
    subtitle: "Science · Consequence · Scale",
    description: "Historical ideas become visual tension through contrast, symbols, and controlled escalation.",
    slides: 10,
    strip: "Carousel- visual storytelling/Oppenheimer 1.jpg",
  },
  {
    title: "The Flash",
    subtitle: "Physics · Popular culture",
    description: "A complex idea becomes approachable when the explanation behaves like a story instead of a lecture.",
    slides: 7,
    strip: "Carousel- visual storytelling/Flash 1.jpg",
  },
  {
    title: "Why time feels faster",
    subtitle: "Memory · Perception · Reflection",
    description: "A quieter subject carried through visual metaphor and a deliberately contemplative rhythm.",
    slides: 8,
    strip: "Carousel- visual storytelling/image 95.jpg",
  },
];

export function VisualStoryCarousel() {
  const [activeStory, setActiveStory] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const story = stories[activeStory];

  const selectStory = (index: number) => {
    setActiveStory(index);
    setActiveSlide(0);
  };

  const move = (direction: number) => {
    setActiveSlide((current) => (current + direction + story.slides) % story.slides);
  };

  const backgroundPosition = story.slides === 1 ? 0 : (activeSlide / (story.slides - 1)) * 100;

  return (
    <div className="visual-carousel">
      <div className="visual-carousel-tabs" role="tablist" aria-label="Choose a visual story">
        {stories.map((item, index) => (
          <button
            key={item.title}
            type="button"
            role="tab"
            aria-selected={activeStory === index}
            className={activeStory === index ? "is-active" : ""}
            onClick={() => selectStory(index)}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {item.title}
          </button>
        ))}
      </div>

      <div className="visual-carousel-stage">
        <div className="visual-carousel-media">
          <div className="visual-carousel-art">
            {story.frames ? (
              <Image
                src={asset(story.frames[activeSlide])}
                alt={`${story.title}, panel ${activeSlide + 1} of ${story.slides}`}
                fill
                priority={activeStory === 0 && activeSlide === 0}
                sizes="(max-width: 760px) 88vw, 48vw"
              />
            ) : (
              <div
                className="visual-strip-panel"
                role="img"
                aria-label={`${story.title}, panel ${activeSlide + 1} of ${story.slides}`}
                style={{
                  backgroundImage: `url("${asset(story.strip!)}")`,
                  backgroundSize: `${story.slides * 100}% 100%`,
                  backgroundPosition: `${backgroundPosition}% center`,
                }}
              />
            )}
          </div>
          <div className="visual-carousel-controls">
            <button type="button" onClick={() => move(-1)} aria-label="Previous story panel">←</button>
            <div aria-label="Story progress">
              {Array.from({ length: story.slides }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  className={activeSlide === index ? "is-active" : ""}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show panel ${index + 1}`}
                />
              ))}
            </div>
            <span aria-live="polite">{String(activeSlide + 1).padStart(2, "0")} / {String(story.slides).padStart(2, "0")}</span>
            <button type="button" onClick={() => move(1)} aria-label="Next story panel">→</button>
          </div>
        </div>

        <div className="visual-carousel-copy">
          <span>Story {String(activeStory + 1).padStart(2, "0")} · Panel {String(activeSlide + 1).padStart(2, "0")}/{String(story.slides).padStart(2, "0")}</span>
          <h2>{story.title}</h2>
          <strong>{story.subtitle}</strong>
          <p>{story.description}</p>
        </div>
      </div>
    </div>
  );
}
