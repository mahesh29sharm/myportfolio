import Image from "next/image";
import { Reveal } from "../../../packages/creative-ui/Reveal";
import { studioAssets } from "../../../packages/creative-archive";
import { SequentialGallery } from "../components/SequentialGallery";
import { StoryCarousel } from "../components/StoryCarousel";
import { StudioNav } from "../components/StudioNav";

const capabilities = [
  ["Narrative worlds", "Comics, graphic novels, adaptations, and story development."],
  ["Illustration", "Character design, editorial images, posters, and visual metaphor."],
  ["Identity", "Brand systems, art direction, and communication with a distinct voice."],
  ["Visual storytelling", "Campaigns and editorial sequences where information becomes a journey."],
] as const;

const superNaatiStories = [
  studioAssets.superNaatiOne,
  studioAssets.superNaatiTwo,
  studioAssets.superNaati,
  studioAssets.superNaatiFour,
  studioAssets.superNaatiFive,
  studioAssets.superNaatiSix,
];

export default function StudioHome() {
  return (
    <main id="top">
      <StudioNav />

      <section className="studio-hero" aria-labelledby="studio-title">
        <div className="studio-hero-meta"><span>Storytelling & design studio</span><span>India · Working everywhere</span></div>
        <Reveal className="studio-hero-title">
          <h1 id="studio-title">Stories,<br /><em>designed</em> to be felt.</h1>
        </Reveal>
        <div className="hero-art hero-art--cover"><Image src={studioAssets.baali} alt="Kinchulka comic cover artwork" fill priority sizes="(max-width: 800px) 45vw, 22vw" /></div>
        <div className="hero-art hero-art--detail"><Image src={studioAssets.fervorDish} alt="Fervor illustrated dish study" fill priority sizes="(max-width: 800px) 48vw, 25vw" /></div>
        <div className="studio-hero-bottom">
          <p>UR Studio creates narrative worlds, illustrations, identities, and visual communication with a point of view.</p>
          <a href="#work">Explore the work <span>↓</span></a>
        </div>
      </section>

      <section id="studio" className="studio-intro page-shell">
        <span className="studio-kicker">What we believe</span>
        <Reveal><p>Story is not a layer we add at the end. It is how we decide <em>what belongs, what matters, and what comes next.</em></p></Reveal>
        <div className="studio-intro-note">
          <p>We work across words, images, sequence, and systems—choosing the form that gives an idea its strongest life.</p>
          <span>Comics · Illustration · Identity · Creative direction</span>
        </div>
      </section>

      <section id="capabilities" className="capability-list page-shell" aria-label="Studio capabilities">
        {capabilities.map(([title, description], index) => (
          <div key={title}><span>0{index + 1}</span><h2>{title}</h2><p>{description}</p></div>
        ))}
      </section>

      <section id="work" className="studio-section sequential-room page-shell">
        <header className="studio-section-head studio-section-head--light">
          <span>01 / Graphic storytelling</span>
          <h2>Projects made<br />to turn a page.</h2>
          <p>Four distinct projects spanning mythology, original comics, literary adaptation, and published political storytelling.</p>
        </header>
        <SequentialGallery />
        <div className="publication-proof">
          <Reveal className="publication-proof-image"><Image src={studioAssets.publishedStories} alt="Published pages and documentation from 101 Reasons Why I Will Vote for Modi" fill sizes="(max-width: 800px) 92vw, 50vw" /></Reveal>
          <div><span>Published project</span><h3>From drawn page to public object.</h3><p><em>101 Reasons Why I Will Vote for Modi</em> is shown as published graphic storytelling. The presentation does not imply endorsement by people appearing in documentary material.</p></div>
        </div>
      </section>

      <section className="studio-section sketch-room page-shell">
        <header className="studio-section-head">
          <span>02 / Sketch practice</span>
          <h2>Before the world<br />becomes certain.</h2>
          <p>Loose studies, sequential thinking, and exploratory drawing. These are sketching samples—not presented as commissioned projects.</p>
        </header>
        <div className="sketch-sequence">
          {[studioAssets.moonlitStoryboard, studioAssets.storyboardOne, studioAssets.pandavasStoryboard, studioAssets.storyboardTwo, studioAssets.storyboardThree].map((src, index) => (
            <Reveal key={src.src} className="sketch-sheet" delay={index * .035}>
              <Image src={src} alt={`Sequential pencil sketch study ${index + 1}`} sizes="(max-width: 800px) 80vw, 27vw" />
              <span>Sketch study · {String(index + 1).padStart(2, "0")}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="studio-section visual-story-room page-shell">
        <header className="studio-section-head">
          <span>03 / Visual storytelling</span>
          <h2>Information with<br />a sense of journey.</h2>
          <p>These editorial carousels use story structure to make complex ideas feel approachable, memorable, and worth continuing.</p>
        </header>
        <StoryCarousel />
      </section>

      <section className="studio-section poster-room page-shell">
        <header className="studio-section-head">
          <span>04 / Poster narratives</span>
          <h2>One image.<br />A whole universe.</h2>
          <p>A poster works when it does more than resemble its subject. It should reveal the idea, tension, or atmosphere that surrounds them.</p>
        </header>
        <article className="poster-story">
          <Reveal className="poster-story-image"><Image src={studioAssets.batman} alt="Batman illustrated poster" fill sizes="(max-width: 800px) 88vw, 42vw" /></Reveal>
          <div><span>Iconography / atmosphere</span><h3>Batman</h3><p>Built from shadow, symbol, and the architecture of Gotham—the character arrives through the world around him.</p></div>
        </article>
        <article className="poster-story poster-story--reverse">
          <Reveal className="poster-story-image"><Image src={studioAssets.einstein} alt="Einstein illustrated poster" fill sizes="(max-width: 800px) 88vw, 42vw" /></Reveal>
          <div><span>Portrait / visual metaphor</span><h3>Einstein</h3><p>A portrait shaped by curiosity and the scale of an idea, balancing the human figure with the universe of thought attached to him.</p></div>
        </article>
        <article className="poster-story">
          <Reveal className="poster-story-image"><Image src={studioAssets.oppenheimerPoster} alt="Oppenheimer illustrated poster" fill sizes="(max-width: 800px) 88vw, 42vw" /></Reveal>
          <div><span>History / consequence</span><h3>Oppenheimer</h3><p>A cinematic composition about brilliance and consequence, using scale and tension to hold both achievement and its weight.</p></div>
        </article>
      </section>

      <section className="studio-section brand-room page-shell">
        <header className="studio-section-head studio-section-head--light">
          <span>05 / Brands with stories</span>
          <h2>Identity is how<br />a story behaves.</h2>
          <p>Selected work from the founder’s wider archive, presented as evidence of range—not as a UR Studio client roster.</p>
        </header>

        <article className="brand-case lucio-case">
          <div className="brand-case-copy"><span>Founding identity / Lucio</span><h3>Giving a new company its first visual centre.</h3><p>The early Lucio identity was designed to feel clear, established, and capable of growing into a wider system. The work shown here accompanied the company’s early development; it is not presented as the cause of later company milestones.</p></div>
          <div className="lucio-banner"><Image src={studioAssets.lucioBanner} alt="Lucio identity construction banner" fill sizes="100vw" /></div>
          <div className="lucio-system">
            <div><Image src={studioAssets.lucioMark} alt="Lucio symbol" fill sizes="30vw" /></div>
            <div><Image src={studioAssets.lucioWordmark} alt="Lucio wordmark" fill sizes="42vw" /></div>
            <div><Image src={studioAssets.lucioTote} alt="Lucio tote bag identity application" fill sizes="70vw" /></div>
          </div>
        </article>

        <article className="brand-case fervor-case">
          <div className="brand-case-copy"><span>Food / illustration / information</span><h3>Fervor: from kitchen thinking to visual communication.</h3><p>The story begins in the kitchen: plates, ingredients, and process. Sketchbook thinking becomes ingredient-led diagrams and a visual language that makes food knowledge feel considered rather than clinical.</p></div>
          <div className="fervor-sketches">
            <div><Image src={studioAssets.fervorSketch} alt="Fervor dish and menu-development sketchbook" fill sizes="(max-width: 800px) 92vw, 58vw" /></div>
            <div><Image src={studioAssets.fervorKitchen} alt="Fervor kitchen storyboard sketch" fill sizes="(max-width: 800px) 92vw, 38vw" /></div>
          </div>
          <div className="fervor-sauces">
            {[studioAssets.fervorSauceOne, studioAssets.fervorSauce, studioAssets.fervorSauceThree].map((src, index) => <div key={src.src}><Image src={src} alt={`Fervor ingredient story ${index + 1}`} sizes="(max-width: 800px) 72vw, 27vw" /></div>)}
          </div>
        </article>

        <article className="brand-case supernaati-case">
          <div className="brand-case-copy"><span>Culture / language / appetite</span><h3>SuperNaati: letting a restaurant speak in its own accent.</h3><p>Instead of smoothing the brand into generic restaurant language, the communication draws energy from local speech, food rituals, and appetite. The result is expressive because the cultural context is doing real work.</p></div>
          <div className="supernaati-story">
            {superNaatiStories.map((src, index) => <div key={src.src}><Image src={src} alt={`SuperNaati Lunch Language story ${index + 1}`} fill sizes="(max-width: 800px) 68vw, 27vw" /></div>)}
          </div>
          <div className="supernaati-secondary">
            {[studioAssets.gheeRoast, studioAssets.gheeRoastDoodle, studioAssets.gheeRoastStory, studioAssets.eggCurry, studioAssets.beegaraOota].map((src, index) => <div key={src.src}><Image src={src} alt={`SuperNaati food storytelling artwork ${index + 1}`} fill sizes="(max-width: 800px) 70vw, 24vw" /></div>)}
          </div>
        </article>
      </section>

      <section className="studio-services page-shell">
        <div className="services-title"><span>What we can build together</span><h2>Story first.<br />Form follows.</h2></div>
        <div className="services-list">
          {capabilities.map(([item], index) => <div key={item}><span>0{index + 1}</span><h3>{item}</h3><i>↗</i></div>)}
        </div>
      </section>

      <footer id="contact" className="studio-footer page-shell">
        <span>Project enquiries / collaborations</span>
        <h2>Let’s give your<br />story a form.</h2>
        <p>Comics, illustration, identity, editorial design, and creative direction.</p>
        <a href="mailto:udgamreads@gmail.com">udgamreads@gmail.com <span>↗</span></a>
        <div className="footer-line"><strong>UR Studio</strong><span>Storytelling & design studio</span><span>India · Working everywhere</span></div>
      </footer>
    </main>
  );
}
