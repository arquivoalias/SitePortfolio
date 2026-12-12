
import { useEffect, useState } from "react";
import { bentoItems } from "./bentoData";
let layoutPromise: Promise<PositionedImage[]> | null = null;

const getLayout = () => (layoutPromise ??= generateMasonryLayout());
const GRID_WIDTH = 5000;
const COLUMNS = 3;
const GAP = 48;

type PositionedImage = {
  id: string;
  image: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

function loadImageDimensions(imageUrl: string): Promise<{
  width: number;
  height: number;
}> {
  return new Promise((resolve) => {
    const image = new Image();

    image.onload = () => {
      resolve({
        width: image.naturalWidth || 1,
        height: image.naturalHeight || 1,
      });
    };

    image.onerror = () => {
      resolve({ width: 1, height: 1 });
    };

    image.src = imageUrl;
  });
}

async function generateMasonryLayout(): Promise<PositionedImage[]> {
  const columnWidth = (GRID_WIDTH - GAP * (COLUMNS - 1)) / COLUMNS;

  const columnHeights = Array(COLUMNS).fill(0);
  const columns: PositionedImage[][] = Array.from(
    { length: COLUMNS },
    () => []
  );

  const images = await Promise.all(
    bentoItems.map(async (item) => {
      const dimensions = await loadImageDimensions(item.image);

      return {
        ...item,
        aspectRatio: dimensions.width / dimensions.height,
      };
    })
  );

  images.forEach((item) => {
    const shortestColumn = columnHeights.indexOf(
      Math.min(...columnHeights)
    );

    const height = columnWidth / item.aspectRatio;

    const positionedImage: PositionedImage = {
      id: item.id,
      image: item.image,
      x: shortestColumn * (columnWidth + GAP),
      y: columnHeights[shortestColumn],
      width: columnWidth,
      height,
    };

    columns[shortestColumn].push(positionedImage);

    columnHeights[shortestColumn] += height + GAP;
  });

  // Calcula a altura final comum das três colunas.
  const gridHeight = Math.max(
    ...columnHeights.map((height) => height - GAP)
  );

  // Ajusta a última imagem de cada coluna para alinhar o rodapé.
  columns.forEach((column) => {
    const lastImage = column[column.length - 1];

    if (lastImage) {
      lastImage.height = gridHeight - lastImage.y;
    }
  });

  return columns.flat();
}

export default function BentoGridVerticalScrollHeroBanner() {
  const [images, setImages] = useState<PositionedImage[]>([]);

  useEffect(() => {
  let cancelled = false;

  getLayout().then((layout) => {
    if (!cancelled) setImages(layout);
  });

  return () => {
    cancelled = true;
  };
}, []);

  const gridHeight = Math.max(
    0,
    ...images.map((item) => item.y + item.height)
  );

  return (
    <div
      className="relative"
      data-name="BENTO GRID VERTICAL SCROLL HERO BANNER"
      style={{
        width: `${GRID_WIDTH}px`,
        height: `${gridHeight}px`,
      }}
    >
      {images.map((item) => (
        <div
          key={item.id}
          className="absolute overflow-hidden pointer-events-none"
          style={{
            left: `${item.x}px`,
            top: `${item.y}px`,
            width: `${item.width}px`,
            height: `${item.height}px`,
          }}
        >
          <img
            src={item.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="block size-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}
