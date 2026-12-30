import type { CSSProperties } from "react";
import Image from "next/image";
import type { HospitalityProject } from "./hospitality-data";

type ProjectStyle = CSSProperties & {
  "--project-cover": string;
  "--project-paper": string;
  "--project-ink": string;
  "--project-accent": string;
};

export function HospitalityProjectSection({ project }: { project: HospitalityProject }) {
  const projectStyle: ProjectStyle = {
    "--project-cover": project.palette.cover,
    "--project-paper": project.palette.paper,
    "--project-ink": project.palette.ink,
    "--project-accent": project.palette.accent,
  };

  return (
    <article id={project.slug} className="hospitality-project" style={projectStyle} aria-labelledby={`${project.slug}-title`}>
      <div className={`brand-cover brand-cover-${project.cover.shape}`}>
        <div className="brand-logo">
          <Image src={project.logo.src} alt={project.logo.alt} width={project.logo.width} height={project.logo.height} sizes="(max-width: 700px) 58vw, 28vw" />
        </div>
        <figure className="brand-cover-art">
          <Image src={project.cover.src} alt={project.cover.alt} width={project.cover.width} height={project.cover.height} sizes="(max-width: 700px) 72vw, 43vw" />
        </figure>
      </div>

      <div className="project-body">
        <header className="project-introduction">
          <div><p className="project-disciplines">{project.disciplines.join(" · ")}</p><h3 id={`${project.slug}-title`}>{project.name}</h3></div>
          <div><p>{project.description}</p></div>
        </header>

        <div className="project-gallery">
          {project.gallery.map((image) => (
            <figure className={`gallery-item gallery-item-${image.layout}`} key={image.src}>
              <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={image.layout === "wide" ? "100vw" : "(max-width: 700px) 92vw, 44vw"} />
              {image.caption ? <figcaption>{image.caption}</figcaption> : null}
            </figure>
          ))}
        </div>
      </div>
    </article>
  );
}
