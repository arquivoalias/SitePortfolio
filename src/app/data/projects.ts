import { Project } from "../types/Project";
import mockupHelvetica from "@/imports/mockup_1_web.webp";
import mockupInclui from "@/assets-web/mockup_inclui_.webp";
import obs1 from "@/assets-web/observatorio_behance_1.webp";
import obs2 from "@/assets-web/observatorio_behance_2.webp";
import obs3 from "@/assets-web/observatorio_behance_3.webp";
import portellaCelular from "@/assets-web/portella_celular.webp";
import postellaPost from "@/assets-web/post_instagram.webp";
import trioProfile from "@/assets-web/Profile.webp";
import taroCards from "@/assets-web/tar_.webp";
import taro2 from "@/assets-web/taro2.webp";
import trioPerfil from "@/assets-web/trio_perfil.webp";
import colecaoFantastica from "@/assets-web/Cole__o_Fant_stica.webp";
import manualAstrologo from "@/assets-web/mock.webp";
import calibre22 from "@/assets-web/mock_dferente.webp";
import mfCelular from "@/assets-web/mf_celular.webp";
import mfLogo from "@/assets-web/mf_logo.webp";
import nunoCartaz from "@/assets-web/nunoportfolio.webp";
import manualAstrologo2 from "@/assets-web/mock2.webp";
import trioIndecenteVideo from "@/imports/trintasegundoshoje.mp4";
import manual1 from "@/assets-web/manual1.webp";
import receituario from "@/assets-web/receituario.webp";
import jaleco from "@/assets-web/jalecomockup.webp";
import isa1 from "@/assets-web/isamockup1.webp";
import isa2 from "@/assets-web/isamockup2.webp";
import isa3 from "@/assets-web/isamockup3.webp";
import miguel from "@/assets-web/flyer_3110.webp";
import miguel2 from "@/imports/motion_miguel.mp4";
import tear1 from "@/assets-web/tear01.webp";
import tear2 from "@/assets-web/tear2.webp";
import tear3 from "@/assets-web/tear3.webp";
import tear4 from "@/assets-web/tear4.webp";
import tear5 from "@/assets-web/tear5.webp";
import tear6 from "@/assets-web/tear6.webp";
import tear7 from "@/assets-web/tear7.webp";
import tear8 from "@/assets-web/tear8.webp";
import tear9 from "@/assets-web/tear9.webp";
import tear10 from "@/assets-web/tear10.webp";
import esquina1 from "@/imports/esquina_motion.mp4";
import esquina2 from "@/assets-web/esquina02.webp";
import esquina3 from "@/assets-web/esquina03.webp";
import esquina4 from "@/assets-web/esquina04.webp";
import esquina5 from "@/assets-web/esquina05.webp";
import esquina6 from "@/assets-web/esquina06.webp";
import esquina7 from "@/assets-web/esquina07.webp";
import esquina8 from "@/assets-web/esquina08.webp";
import esquina9 from "@/assets-web/esquina09.webp";
import esquina10 from "@/assets-web/esquina10.webp";
import cajua01 from "@/assets-web/cajua01.webp";
import cajua02 from "@/assets-web/cajua02.webp";
import cajua03 from "@/assets-web/cajua03.webp";
import cajua04 from "@/assets-web/cajua04.webp";
import cajua05 from "@/assets-web/cajua05.webp";
import cajua06 from "@/assets-web/cajua06.webp";

// ── Data ─────────────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: 1,
    title: "Manual de Identificação de Foraminíferos",
    category: "Design Editorial",
    year: "2026",
    description: "Identidade visual e diagramação de manual acadêmico de biologia.",
    tags: ["Design Editorial", "Identidade Visual"],
    tools: ["Adobe InDesign", "Adobe Photoshop"],
    images: [isa1, isa2, isa3],
    imageFit: "contain",
    featured: true,
    cardBg: "#e8ddd0",
  },
  {
    id: 2,
    title: "Coletivo Tear",
    category: "Identidade Visual",
    year: "2026",
    description: "Identidade visual de coletivo de artesãs para projeto acadêmico.",
    tags: ["Identidade Visual"],
    tools: ["Figma", "Adobe Illustrator", "Adobe Photoshop"],
    images: [tear1, tear2, tear3, tear4, tear5, tear6, tear7, tear8, tear9, tear10],
    featured: true,
    cardBg: "#ffd38c",
  },
  {
    id: 3,
    title: "Observatório da Percepção do Crime",
    category: "UX/UI",
    year: "2025",
    description: "Identidade visual e UX/UI para site de TCC da UNIRIO.",
    tags: ["UX/UI"],
    tools: ["Figma"],
    images: [obs1, obs2, obs3],
    featured: false,
    cardBg: "#ffd38c",
  },
    {
    id: 4,
    title: "Festival Esquina",
    category: "Identidade Visual",
    year: "2026",
    description: "Projeto de identidade visual para festival de cinema ao ar livre.",
    tags: ["Identidade Visual", "Ilustração", "Divulgação"],
    tools: ["Adobe Illustrator", "Figma", "Adobe Photoshop"],
    images: [esquina1, esquina2, esquina3, esquina4, esquina5, esquina6, esquina7, esquina8, esquina9, esquina10],
    featured: false,
    cardBg: "#BC1F00",
  },
  {
    id: 5,
    title: "Trio Indecente",
    category: "Identidade Visual",
    year: "2025",
    description: "Identidade visual e conteúdo para o Trio Indecente.",
    tags: ["Identidade Visual", "Ilustração", "Divulgação"],
    tools: ["Adobe Illustrator", "Figma", "Adobe Premiere"],
    images: [trioIndecenteVideo, trioPerfil, trioProfile],
    imageFit: "contain",
    featured: false,
    cardBg: "#E8D094",
  },
  {
    id: 6,
    title: "Cajuá - Doceria vegana",
    category: "Identidade Visual",
    year: "2026",
    description: "Projeto acadêmico de identidade visual para doceria vegana.",
    tags: ["Identidade Visual", "Ilustração", "Social Media"],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Figma"],
    images: [cajua01, cajua02, cajua03, cajua04, cajua05, cajua06],
    featured: false,
    cardBg: "#e8ddd0",
  },
  {
    id: 7,
    title: "Coleção Fantástica",
    category: "Design Editorial",
    year: "2025",
    description: "Projeto acadêmico de coleção de fantasia realista.",
    tags: ["Design Editorial"],
    tools: ["Adobe Illustrator", "Adobe InDesign"],
    images: [colecaoFantastica],
    featured: false,
    cardBg: "#e8ddd0",
  },
  {
    id: 8,
    title: "Baralho de Tarô",
    category: "Identidade Visual",
    year: "2025",
    description: "Projeto acadêmico de ilustração para baralho de tarô.",
    tags: ["Identidade Visual", "Ilustração"],
    tools: ["Adobe Photoshop", "Adobe InDesign"],
    images: [taroCards, taro2],
    featured: false,
    cardBg: "#BDBDDB",
  },
 {
    id: 9,
    title: "Flyer Miguel Werneck",
    category: "Identidade Visual",
    year: "2026",
    description: "Post de divulgação de show.",
    tags: ["Social Media", "Divulgação"],
    tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator"],
    images: [miguel2, miguel],
    imageFit: "contain",
    featured: false,
    cardBg: "#162c8d",
  },
    {
    id: 10,
    title: "Helvetica — A Fonte da Discórdia",
    category: "Design Editorial",
    year: "2024",
    description: "Projeto acadêmico de diagramação de spreads de artigo.",
    tags: ["Design Editorial"],
    tools: ["Adobe InDesign"],
    images: [mockupHelvetica],
    featured: false,
    cardBg: "#1e1a16",
  },
   {
    id: 11,
    title: "Meio Fio",
    category: "Identidade Visual",
    year: "2025",
    description: "Identidade visual e divulgação para banda de jazz.",
    tags: ["Identidade Visual", "Social Media", "Divulgação"],
    tools: ["Adobe Photoshop", "Figma", "Adobe InDesign"],
    images: [mfCelular, mfLogo],
    imageFit: "contain",
    featured: false,
    cardBg: "#3a3a3a",
  },
   {
    id: 12,
    title: "Calibre 22 — Rubem Fonseca",
    category: "Design Editorial",
    year: "2024",
    description: "Projeto acadêmico de capa para romance policial.",
    tags: ["Design Editorial"],
    tools: ["Adobe Illustrator"],
    images: [calibre22],
    featured: false,
    cardBg: "#f0e4e0",
  },
  {
    id: 13,
    title: "Inclui+",
    category: "UX/UI",
    year: "2024",
    description: "Projeto acadêmico de identidade visual e UX/UI para site.",
    tags: ["UX/UI"],
    tools: ["Figma"],
    images: [mockupInclui],
    featured: false,
    cardBg: "#f5c800",
  },
  {
    id: 14,
    title: "NUNO",
    category: "Identidade Visual",
    year: "2025",
    description: "Cartaz e story para show da banda de Jazz Fusion NUNO.",
    tags: ["Identidade Visual", "Social Media", "Divulgação"],
    tools: ["Figma"],
    images: [nunoCartaz],
    featured: false,
    cardBg: "#A2414C",
  },
  {
    id: 15,
    title: "Rafa Portella Quarteto",
    category: "Identidade Visual",
    year: "2025",
    description: "Cartaz e story para show do Rafa Portella Quarteto.",
    tags: ["Identidade Visual", "Divulgação"],
    tools: ["Figma"],
    images: [postellaPost, portellaCelular],
    imageFit: "contain",
    featured: false,
    cardBg: "#A8BB5B",
  },
  {
    id: 16,
    title: "Manual do Astrólogo",
    category: "Design Editorial",
    year: "2024",
    description: "Projeto acadêmico de livro de astrologia.",
    tags: ["Design Editorial"],
    tools: ["Adobe Illustrator", "Adobe InDesign"],
    images: [manualAstrologo, manualAstrologo2],
    featured: false,
    cardBg: "#ccd4e8",
  },
   {
    id: 17,
    title: "Dra Tássia Maria",
    category: "Identidade Visual",
    year: "2026",
    description: "Identidade visual, jaleco e papelaria para a Dra Tássia Maria.",
    tags: ["Identidade Visual", "Ilustração"],
    tools: ["Figma", "Adobe Illustrator", "Adobe InDesign"],
    images: [manual1, receituario, jaleco],
    featured: false,
    cardBg: "#f5d7f5",
  },
];