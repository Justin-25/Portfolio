import { FaGithub } from "react-icons/fa6";
import { LuArrowUpRight, LuCheck } from "react-icons/lu";
import toothFairyHome from "../assets/tooth-fairy-home.webp";
import vendoraHome from "../assets/vendora-home.webp";
import Badge from "../components/Badge";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import TagList from "../components/TagList";
import { buttonClass } from "../components/ui";
import { projects, sections } from "../content";
import Section from "./Section";

const IMAGES = { "vendora-home": vendoraHome, "tooth-fairy-home": toothFairyHome };
const newTab = { target: "_blank", rel: "noreferrer" };

// The project's screenshot inside a simple browser window (Figma "Browser")
function BrowserFrame({ url, image, alt }) {
  return (
    <div className="w-full overflow-hidden rounded-lg border border-border-strong bg-bg shadow-[0_16px_40px_rgb(0_0_0/0.5)] lg:rounded-[10px]">
      <div className="flex items-center gap-1.25 border-b border-border bg-surface-raised px-2.5 py-1.75 lg:gap-1.5 lg:px-3 lg:py-2">
        {[0, 1, 2].map((i) => (
          <span key={i} aria-hidden="true" className="size-1.5 rounded-full bg-border-strong lg:size-2" />
        ))}
        <span className="ml-1.5 hidden flex-1 truncate rounded-md bg-bg px-2.5 py-0.5 font-mono text-mono-s text-muted lg:block">
          {url}
        </span>
      </div>
      <img
        src={image}
        alt={alt}
        width="1152"
        height="720"
        loading="lazy"
        className="aspect-16/10 w-full object-cover"
      />
    </div>
  );
}

// One project: screenshot, summary, highlights, tech and links (the Figma featured project card,
// used for every project). The links' labels add the project's name for screen readers, so a list
// of links reads "Live demo: Vendora" instead of two identical "Live demo" links. The labels start
// with the visible words, so voice control ("click Live demo") still works.
function ProjectCard({ project }) {
  return (
    <article className="lift overflow-hidden rounded-2xl border border-border bg-surface lg:flex">
      <div className="flex items-center justify-center border-b border-border bg-surface-raised p-4 lg:w-160 lg:shrink-0 lg:border-r lg:border-b-0 lg:p-8">
        <BrowserFrame
          url={new URL(project.liveUrl).host}
          image={IMAGES[project.image]}
          alt={project.imageAlt}
        />
      </div>

      <div className="flex flex-col justify-center gap-4 px-5 py-6 lg:gap-5 lg:p-10">
        <Badge className="self-start">{project.label}</Badge>
        <div className="space-y-2">
          <h3 className="text-heading-m text-primary lg:text-heading-l">{project.name}</h3>
          <p className="text-body-m text-secondary">{project.description}</p>
        </div>
        <ul className="space-y-2.5">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-2.5 text-body-s text-secondary">
              <LuCheck aria-hidden="true" className="mt-0.75 size-4 shrink-0 text-primary" />
              {item}
            </li>
          ))}
        </ul>
        <TagList items={project.tech} label="Built with" />
        <div className="flex gap-3">
          <a
            href={project.liveUrl}
            {...newTab}
            aria-label={`Live demo: ${project.name}`}
            className={`${buttonClass("primary")} flex-1 lg:flex-none`}
          >
            Live demo
            <LuArrowUpRight aria-hidden="true" className="size-4" />
          </a>
          <a
            href={project.codeUrl}
            {...newTab}
            aria-label={`View code: ${project.name}`}
            className={`${buttonClass("secondary")} flex-1 lg:flex-none`}
          >
            <FaGithub aria-hidden="true" className="size-4" />
            View code
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" labelledBy="projects-title">
      <div className="space-y-8 md:space-y-12">
        <Reveal>
          <SectionHeading id="projects-title" {...sections.projects} />
        </Reveal>
        {projects.map((project) => (
          <Reveal key={project.name}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
