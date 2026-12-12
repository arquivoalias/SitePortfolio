import { memo } from "react";
// ajuste o caminho conforme onde o bentoData.ts está no seu projeto
import { bentoItems, type BentoItem } from "@/imports/BentoGridVerticalScrollHeroBanner/bentoData";

const STRIP_IDS = [
  "esquina",
  "garfo-em-dia-de-sopa-1",
  "mockup-brujas-1-1",
  "taro",
  "olivia-1-1",
  "ferida-1",
  "tear",
  "saturno-1-1",
  "cajua",
  "voceps-1-1",
  "AdesivoLetrasrusso1",
  "img11",
  "imgModeloVivo11",
];

const STRIP_ITEMS = STRIP_IDS
  .map((id) => bentoItems.find((item) => item.id === id))
  .filter((item): item is BentoItem => Boolean(item));

function HeroBentoMobile() {
  return (
    <div className="hero-strip" aria-hidden="true">
      <div className="hero-strip-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="hero-strip-copy">
            {STRIP_ITEMS.map((item, i) => (
              <li key={item.id}>
                <img
                  src={item.image}
                  alt=""
                  width={120}
                  height={150}
                  decoding="async"
                  loading={copy === 0 && i < 4 ? "eager" : "lazy"}
                  draggable={false}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default memo(HeroBentoMobile);