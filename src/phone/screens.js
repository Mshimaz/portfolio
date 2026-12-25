export const SCREEN_WIDTH = 512;
export const SCREEN_HEIGHT = 1112;

const cache = new Map();

function drawIsland(context) {
  context.fillStyle = '#000';
  context.beginPath();
  context.roundRect(SCREEN_WIDTH / 2 - 78, 18, 156, 46, 23);
  context.fill();
}

function cleanShadow(context, [x, y, width, height, column]) {
  const area = context.getImageData(x, y, width, height);
  const source = context.getImageData(column, y, 1, height).data;
  for (let i = 0; i < area.data.length; i += 4) {
    const [red, green, blue] = [area.data[i], area.data[i + 1], area.data[i + 2]];
    const darkest = Math.min(red, green, blue);
    if (darkest > 185 && Math.max(red, green, blue) - darkest < 14) {
      const row = Math.floor(i / 4 / width) * 4;
      area.data.set(source.subarray(row, row + 3), i);
    }
  }
  context.putImageData(area, x, y);
}

async function drawScreen({ src, crop = [0, 0, 1, 1], fill = [], clean = [] }) {
  const image = new Image();
  image.crossOrigin = 'anonymous'; // WebGL can only use images loaded this way.
  image.src = src;
  await image.decode();

  const { naturalWidth: width, naturalHeight: height } = image;
  const [left, top, right, bottom] = crop;
  const canvas = document.createElement('canvas');
  canvas.width = SCREEN_WIDTH;
  canvas.height = SCREEN_HEIGHT;
  const context = canvas.getContext('2d');
  context.drawImage(
    image,
    left * width, top * height, (right - left) * width, (bottom - top) * height,
    0, 0, SCREEN_WIDTH, SCREEN_HEIGHT,
  );

  fill.forEach(([x, y, areaWidth, areaHeight, column]) => {
    context.drawImage(canvas, column, y, 1, areaHeight, x, y, areaWidth, areaHeight);
  });
  clean.forEach((area) => cleanShadow(context, area));
  drawIsland(context);
  return canvas;
}

export function loadScreen(screen) {
  if (!cache.has(screen.src)) {
    const loading = drawScreen(screen);
    loading.catch(() => cache.delete(screen.src)); // Allow another try after a failed load.
    cache.set(screen.src, loading);
  }
  return cache.get(screen.src);
}
