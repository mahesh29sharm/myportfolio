"use client";

import { useState } from "react";
import { studioAssets } from "../../../packages/creative-archive";

const stories = [
  {
    title: "Arcane",
    tone: "Myth, power, and atmosphere",
    narrative: "A visual essay paced like a sequence: each frame advances the idea while deepening the world around it.",
    src: studioAssets.arcaneStory,
    slides: 10,
  },
  {
    title: "Oppenheimer",
    tone: "Science, consequence, and scale",
    narrative: "Historical ideas become visual tension through contrast, symbols, and controlled escalation.",
    src: studioAssets.oppenheimerStory,
    slides: 10,
  },
  {
    title: "The Flash",
    tone: "Physics through popular culture",
    narrative: "Complex information becomes approachable when the explanation behaves like a story instead of a lecture.",
    src: studioAssets.flashStory,
    slides: 7,
  },
  {
    title: "Why time feels faster",
    tone: "Memory, perception, and reflection",
    narrative: "A quiet subject carried through pacing, visual metaphor, and a deliberately contemplative rhythm.",
    src: studioAssets.timeStory,
    slides: 8,
  },
] as const;

export function StoryCarousel() {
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

  const backgroundPosition = (activeSlide / (story.slides - 1)) * 100;

  return (
    <div className="story-player">
      <div className="story-player-tabs" role="tablist" aria-label="Visual stories">
        {stories.map((item, index) => (
          <button key={item.title} type="button" role="tab" aria-selected={activeStory === index} onClick={() => selectStory(index)}>
            <span>0{index + 1}</span>{item.title}
          </button>
        ))}
      </div>

      <div className="story-player-body">
        <div
          className="story-panel"
          role="img"
          aria-label={`${story.title}, panel ${activeSlide + 1} of ${story.slides}`}
          style={{
            backgroundImage: `url("${story.src.src}")`,
            backgroundSize: `${story.slides * 100}% 100%`,
            backgroundPosition: `${backgroundPosition}% center`,
          }}
        />
        <div className="story-player-copy">
          <span>Panel {String(activeSlide + 1).padStart(2, "0")} / {String(story.slides).padStart(2, "0")}</span>
          <h3>{story.title}</h3>
          <strong>{story.tone}</strong>
          <p>{story.narrative}</p>
          <div className="story-player-controls">
            <button type="button" onClick={() => move(-1)} aria-label="Previous story panel">←</button>
            <div aria-label="Story progress">
              {Array.from({ length: story.slides }, (_, index) => (
                <button key={index} type="button" className={index === activeSlide ? "is-active" : ""} onClick={() => setActiveSlide(index)} aria-label={`Show panel ${index + 1}`} />
              ))}
            </div>
            <button type="button" onClick={() => move(1)} aria-label="Next story panel">→</button>
          </div>
        </div>
      </div>
    </div>
  );
}
