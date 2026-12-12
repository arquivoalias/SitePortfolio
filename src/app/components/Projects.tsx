import { useState, useEffect } from "react";

import { projects } from "../data/projects";

import TypewriterText from "./TypewriterText";
import MagneticButton from "./MagneticButton";
import FilterTag from "./FilterTag";
import ProjectCard from "./ProjectCard";
import Lightbox from "./Lightbox";

function createProjectSlug(title: string) {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type ProjectsProps = {
  selectedCategory: string | null;
  onCategoryHandled: () => void;
};

export default function Projects({
  selectedCategory,
  onCategoryHandled,
}: ProjectsProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [showTools, setShowTools] = useState(false);
  const [toolsHovered, setToolsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(
  () => window.matchMedia("(max-width: 767px)").matches
);

useEffect(() => {
  const mediaQuery = window.matchMedia("(max-width: 767px)");

  const update = () => setIsMobile(mediaQuery.matches);

  mediaQuery.addEventListener("change", update);

  return () => mediaQuery.removeEventListener("change", update);
}, []);

const initialProjectCount = isMobile ? 6 : 5;
  useEffect(() => {
  if (!selectedCategory) return;

  setActiveTag(selectedCategory);
  setShowAll(false);
  setShowTools(false);
const [isMobile, setIsMobile] = useState(
  () => window.matchMedia("(max-width: 767px)").matches
);


  const timeout = window.setTimeout(() => {
    const section = document.getElementById("projetos");

    section?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    onCategoryHandled();
  }, 150);

  return () => window.clearTimeout(timeout);
}, [selectedCategory, onCategoryHandled]);

const [lightbox, setLightbox] = useState<{
  images: string[];
  idx: number;
  project: (typeof projects)[0];
} | null>(null);
useEffect(() => {
  const projectPath = window.location.pathname
    .replace(/^\/+|\/+$/g, "");

  if (!projectPath.startsWith("projetos/")) {
    return;
  }

  const slug = projectPath.replace("projetos/", "");

  const project = projects.find(
    (p) => createProjectSlug(p.title) === slug
  );

  if (!project) {
    return;
  }

  setLightbox({
    images: project.images,
    idx: 0,
    project,
  });
}, []);
const openProject = (
  images: string[],
  idx: number,
  project: (typeof projects)[0]
) => {
  const slug = createProjectSlug(project.title);

  window.history.pushState(
    {},
    "",
    `/projetos/${slug}`
  );

  setLightbox({
    images,
    idx,
    project,
  });
};

  const allCategoryTags = Array.from(
    new Set(projects.flatMap((p) => p.tags))
  );

  const allToolTags = Array.from(
    new Set(projects.flatMap((p) => p.tools))
  );

  const filtered = activeTag
    ? projects.filter(
        (p) =>
          p.tags.includes(activeTag) ||
          p.tools.includes(activeTag)
      )
    : projects;

  const displayedProjects =
  activeTag !== null || showAll
    ? filtered
    : filtered.slice(0, initialProjectCount);

  const hasMore =
  activeTag === null &&
  !showAll &&
  filtered.length > initialProjectCount;

  return (
    <>
      <section
        id="projetos" style={{  scrollMarginTop: 60,}}
        className="max-w-7xl mx-auto px-6 pt-10 pb-28"
      >
        <div className="mb-10">
          <h2
            className="text-5xl md:text-6xl text-foreground tracking-tight mb-6"
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 600,
              letterSpacing: "-0.04em",
            }}
          >
            <TypewriterText text="Projetos" />
          </h2>

          <p
            className="text-muted-foreground max-w-md"
            style={{
  maxWidth: "min(320px, 72vw)",
    fontFamily: "'Outfit', sans-serif",
    fontWeight: 400,
    marginTop: "clamp(2px, 1.4vw, 12px)",
    fontSize: "clamp(.88rem, 2.6vw, 1.05rem)",
    lineHeight: 1.55,
    color: "#5e7e67",
}}
          >
            Aqui estão alguns projetos que amei fazer, para você conhecer o meu estilo!
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <FilterTag
            label="Todos"
            active={activeTag === null}
            variant="category"
            onClick={() => setActiveTag(null)}
          />

          {allCategoryTags.map((tag) => (
            <FilterTag
              key={tag}
              label={tag}
              active={activeTag === tag}
              variant="category"
              onClick={() =>
                setActiveTag(activeTag === tag ? null : tag)
              }
            />
          ))}

          <MagneticButton strength={0.2}>
  <button
    type="button"
    onClick={() => setShowTools(!showTools)}
    onMouseEnter={() => setToolsHovered(true)}
    onMouseLeave={() => setToolsHovered(false)}
    className="px-4 py-1.5 transition-all duration-200"
    style={{
      fontFamily: "'Inconsolata', monospace",
      fontSize: "0.75rem",
      letterSpacing: "0.06em",

      background: showTools
        ? "var(--foreground)"
        : toolsHovered
          ? "rgba(58,89,66,0.15)"
          : "transparent",

      color: showTools
        ? "var(--primary-foreground)"
        : "var(--foreground)",

      border: `1px solid ${
        showTools
          ? "var(--foreground)"
          : "rgba(58,89,66,0.25)"
      }`,
    }}
  >
    Ferramentas {showTools ? "↑" : "↓"}
  </button>
</MagneticButton>
{showTools && (
  <div className="w-full flex flex-wrap gap-2 pt-2">
    {allToolTags.map((tag) => (
      <FilterTag
        key={tag}
        label={tag}
        active={activeTag === tag}
        variant="tool"
        onClick={() =>
          setActiveTag(activeTag === tag ? null : tag)
        }
      />
    ))}
  </div>
)}
        </div>
                
{/* Grid */}
{activeTag === null ? (
  <div className="grid grid-cols-2 gap-3 md:block">
    <div className="contents md:grid md:grid-cols-2 md:gap-5 md:mb-5">
      {displayedProjects
        .filter((p) => p.featured)
        .map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            large={true}
            onImageClick={(images, idx, project) =>
              openProject(images, idx, project)
            }
          />
        ))}
    </div>

    <div className="contents md:grid md:grid-cols-3 md:gap-5">
      {displayedProjects
        .filter((p) => !p.featured)
        .map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            large={false}
            onImageClick={(images, idx, project) =>
              openProject(images, idx, project)
            }
          />
        ))}
    </div>
  </div>
) : (
  <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
    {displayedProjects.length > 0 ? (
      displayedProjects.map((p) => (
        <ProjectCard
          key={p.id}
          project={p}
          large={false}
          onImageClick={(images, idx, project) =>
            openProject(images, idx, project)
          }
        />
      ))
    ) : (
      <p
        className="text-muted-foreground col-span-full"
        style={{
          fontFamily: "'Inconsolata', monospace",
          fontSize: "0.85rem",
        }}
      >
        Nenhum projeto com essa tag.
      </p>
    )}
  </div>
)}


        {activeTag === null && filtered.length > initialProjectCount && (
  <div className="text-center mt-12">
    <MagneticButton>
      <button
        onClick={() => {
  if (showAll) {
    setShowAll(false);

    setTimeout(() => {
  const section = document.getElementById("projetos");

  if (!section) return;

  const start = window.scrollY;
  const target = section.getBoundingClientRect().top + window.scrollY - 60;
  const distance = target - start;
  const duration = 900;
  const startTime = performance.now();

  const animateScroll = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Movimento suave: começa e termina devagar
    const ease = progress < 0.5
      ? 2 * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 2) / 2;

    window.scrollTo(0, start + distance * ease);

    if (progress < 1) {
      requestAnimationFrame(animateScroll);
    }
  };

  requestAnimationFrame(animateScroll);
}, 50);
  } else {
    setShowAll(true);
  }
}}
        className="px-6 py-3 border border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-200"
        style={{
          fontFamily: "'Inconsolata', monospace",
          fontSize: "0.75rem",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
        }}
      >
        {showAll
          ? "Mostrar menos projetos"
          : "Mostrar mais projetos"}
      </button>
    </MagneticButton>
  </div>
)}
              </section>

{lightbox && (
  <Lightbox
    lightbox={lightbox}
    setLightbox={(value) => {
      if (value === null) {
        window.history.pushState({}, "", "/");
        setLightbox(null);
      } else {
        setLightbox(value);
      }
    }}
  />
)}
    </>
  );
}