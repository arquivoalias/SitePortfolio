
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import tearImage from "@/assets-web/tear01.webp";
import editorialImage from "@/assets-web/isamockup3.webp";
import illustrationImage from "@/assets-web/taro2.webp";
import uxuiImage from "@/assets-web/observatorio_behance_3.webp";
import socialMediaImage from "@/assets-web/social.webp";
import { useCallback, useEffect, useRef, useState } from "react";

import TypewriterText from "./TypewriterText";

type ServicesProps = {
  onSelectCategory: (category: string) => void;
};

const services = [
  {
    title: "Identidade Visual",
    category: "Identidade Visual",
    description:
      "Criação de identidades visuais para marcas, projetos culturais, artistas e iniciativas independentes.",
    image: tearImage,
    alt: "Projeto de identidade visual do Coletivo Tear",
    tags: ["Branding", "Sistemas visuais", "Papelaria"],
  },
  {
    title: "Design Editorial",
    category: "Design Editorial",
    description:
      "Projeto gráfico e diagramação de livros, revistas, publicações e materiais impressos.",
    image: editorialImage,
    alt: "Projeto editorial do Manual de Identificação de Foraminíferos",
    tags: ["Livros", "Diagramação", "Publicações"],
  },
  {
    title: "Ilustração",
    category: "Ilustração",
    description:
      "Ilustrações autorais e aplicações gráficas para projetos editoriais, identidades e comunicação.",
    image: illustrationImage,
    alt: "Projeto de ilustração do Baralho de Tarô",
    tags: ["Ilustração autoral",  "Aplicações gráficas"],
  },
  {
    title: "UX/UI",
    category: "UX/UI",
    description:
      "Design de interfaces e experiências digitais para sites e plataformas.",
    image: uxuiImage,
    alt: "Projeto digital Observatório da Percepção do Crime",
    tags: ["Sites", "Interfaces", "Experiência digital"],
  },
  {
    title: "Social Media",
    category: "Social Media",
    description:
      "Criação de peças visuais para redes sociais, campanhas, eventos e divulgação de projetos.",
    image: socialMediaImage,
    alt: "Flyer do projeto Miguel Werneck",
    tags: ["Posts", "Stories", "Campanhas"],
  },
];
/** Menor distância circular entre o slide e o ativo. Com 5 itens: de -2 a +2. */
function circularOffset(index: number, active: number, total: number) {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

/** Aparência por distância do centro: [0] = ativo, [1] = vizinhos, [2] = fora da tela */
const LOOK = [
  { scale: 1, opacity: 1, blur: 0 },
  { scale: 0.88, opacity: 0.55, blur: 3 },
  { scale: 0.76, opacity: 0, blur: 6 },
];

const getLook = (offset: number) =>
  LOOK[Math.min(Math.abs(offset), LOOK.length - 1)];


 export default function Services({ onSelectCategory }: ServicesProps) {
  const total = services.length;
  const [active, setActive] = useState(0);

  const go = useCallback(
    (dir: 1 | -1) => setActive((i) => (i + dir + total) % total),
    [total]
  );

  const offsets = services.map((_, i) => circularOffset(i, active, total));

  // O slide que "dá a volta" (de -2 para +2 ou vice-versa) não pode animar
  // atravessando a tela, então detectamos o salto grande e desligamos a transição só nele.
  const prevOffsets = useRef(offsets);
  const wrapped = offsets.map(
    (o, i) => Math.abs(o - prevOffsets.current[i]) > 2
  );
  useEffect(() => {
    prevOffsets.current = offsets;
  });

  // Swipe
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);

  const handlePointerDown = (e: React.PointerEvent) => {
    startX.current = e.clientX;
    swiped.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;

    if (Math.abs(dx) > 50) {
      swiped.current = true;
      go(dx < 0 ? 1 : -1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  const handleSlideClick = (index: number) => {
    if (swiped.current) {
      swiped.current = false; // era um arraste, não um clique
      return;
    }
    if (index === active) onSelectCategory(services[index].category);
    else setActive(index); // clicar num vizinho traz ele pro centro
  };
    return (
    <section
      id="servicos"
      className="max-w-7xl mx-auto px-6 pt-10 pb-28"
    >
      <div className="mb-6">
        <h2
          className="text-foreground tracking-tight mb-4"
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 600,
            letterSpacing: "-0.04em",
            lineHeight: 1.1,
          }}
        >
          <TypewriterText text="Serviços" />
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
          O que eu faço para te ajudar a se comunicar e se aproximar do seu público.
        </p>
      </div>

      <RevealOnScroll>
        {/* -mx-6 no mobile: o carrossel vai de borda a borda e os vizinhos aparecem */}
        <div className="-mx-6 md:mx-0">
          <div
            className="svc-viewport select-none"
            role="group"
            aria-roledescription="carousel"
            aria-label="Serviços"
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              startX.current = null;
            }}
          >
            {services.map((service, index) => {
              const offset = offsets[index];
              const look = getLook(offset);
              const isActive = offset === 0;

              return (
                <button
                  key={service.title}
                  type="button"
                  className="svc-slide group text-left"
                  tabIndex={isActive ? 0 : -1}
                  aria-current={isActive}
                  aria-label={
                    isActive
                      ? `Ver projetos de ${service.title}`
                      : `Mostrar ${service.title}`
                  }
                  onClick={() => handleSlideClick(index)}
                  style={{
                    transform: `translateX(calc(${offset} * var(--svc-step))) scale(${look.scale})`,
                    opacity: look.opacity,
                    filter: `blur(${look.blur}px)`,
                    zIndex: 10 - Math.abs(offset),
                    pointerEvents: Math.abs(offset) > 1 ? "none" : "auto",
                    transition: wrapped[index] ? "none" : undefined,
                  }}
                >
                  <div
                    className="relative aspect-[4/3] overflow-hidden shadow-sm transition-shadow duration-500 group-hover:shadow-xl"
                    style={{ background: "var(--secondary)" }}
                  >
                    <img
                      src={service.image}
                      alt={service.alt}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                    />
                  </div>

                  <div className="pt-4">
                    <h3
                      className="text-foreground tracking-tight mb-2 transition-colors duration-300 group-hover:text-accent"
                      style={{
                        fontFamily: "'Outfit', sans-serif",
                        fontSize: "1.1rem",
                        fontWeight: 600,
                        letterSpacing: "-0.025em",
                        lineHeight: 1.25,
                      }}
                    >
                      {service.title}
                      <ArrowUpRight
                        size={15}
                        className="inline-block ml-1 opacity-50 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </h3>

                    <p
                      className="text-muted-foreground leading-relaxed"
                      style={{ fontSize: ".82rem", textWrap: "pretty" }}
                    >
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-4 pb-5 border-b border-accent/30">
                    <div className="flex gap-2 flex-wrap">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1"
                          style={{
                            fontFamily: "'Inconsolata', monospace",
                            fontSize: ".65rem",
                            color: "#b84d6a",
                            background: "rgba(184,77,106,.12)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Controles */}
          <div className="mt-2 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Serviço anterior"
              className="flex items-center justify-center transition-colors hover:bg-foreground/10"
              style={{
                width: 44,
                height: 44,
                color: "var(--foreground)",
                border: "1.5px solid var(--foreground)",
              }}
            >
              <ArrowLeft size={18} strokeWidth={1.5} />
            </button>

            <div className="flex items-center">
              {services.map((service, i) => (
                <button
                  key={service.title}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Ir para ${service.title}`}
                  aria-current={i === active}
                  className="p-2"
                >
                  <span
                    className="block transition-all duration-300"
                    style={{
                      height: 8,
                      width: i === active ? 24 : 8,
                      background:
                        i === active ? "#b84d6a" : "rgba(58,89,66,.3)",
                    }}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Próximo serviço"
              className="flex items-center justify-center transition-colors hover:bg-foreground/10"
              style={{
                width: 44,
                height: 44,
                color: "var(--foreground)",
                border: "1.5px solid var(--foreground)",
              }}
            >
              <ArrowRight size={18} strokeWidth={1.5} />
            </button>
          </div>

          <p className="sr-only" aria-live="polite">
            {`Serviço ${active + 1} de ${total}: ${services[active].title}`}
          </p>
        </div>
      </RevealOnScroll>
    </section>
  );
}
function RevealOnScroll({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity .7s ease ${delay}ms, transform .7s cubic-bezier(.22,.61,.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
