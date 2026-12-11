// Fits any cut-out portrait onto the 800 x 800 stage by reading its transparency,
// so the photo doesn't need to be a particular size or perfectly centred.
export const PHOTO = "/images/collage/face.png";
export const CUT_Y = 370; // where the head is opened, on the stage
const HEAD_WIDTH = 300; // width of the opening, on the stage
const CUT_DEPTH = 0.12; // how far below the top of the hair to cut (share of the subject's height)

export type Portrait = { src: string; x: number; y: number; width: number; height: number; left: number; right: number; standIn: boolean };

const STAND_IN =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="700" viewBox="0 0 600 700"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d6259"/><stop offset="1" stop-color="#25201c"/></linearGradient></defs><path fill="url(#g)" d="M300 40C190 40 140 125 148 240c4 75 30 140 80 178l-6 55C130 500 50 545 30 700h540c-20-155-100-200-192-227l-6-55c50-38 76-103 80-178 8-115-42-200-152-200z"/></svg>`
  );

function load(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export async function loadPortrait(): Promise<Portrait> {
  let src = PHOTO;
  let img: HTMLImageElement;
  try {
    img = await load(src);
  } catch {
    src = STAND_IN;
    img = await load(src);
  }

  const w = 400;
  const h = Math.round((img.height / img.width) * w);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d", { willReadFrequently: true })!;
  g.drawImage(img, 0, 0, w, h);
  const data = g.getImageData(0, 0, w, h).data;
  const solid = (x: number, y: number) => data[(y * w + x) * 4 + 3] > 128;
  const rowHasPixel = (y: number) => Array.from({ length: w }, (_, x) => x).some((x) => solid(x, y));

  let top = 0;
  while (top < h - 1 && !rowHasPixel(top)) top++;
  const cut = Math.min(h - 1, Math.round(top + (h - top) * CUT_DEPTH));
  let left = 0;
  while (left < w - 1 && !solid(left, cut)) left++;
  let right = w - 1;
  while (right > 0 && !solid(right, cut)) right--;

  // A photo with its background still on fills the whole row: use typical head proportions.
  if (right - left > w * 0.9 || right <= left) {
    if (src === PHOTO) console.warn("face.png needs a transparent background for the head cut to line up.");
    left = w * 0.3;
    right = w * 0.7;
  }

  const scale = HEAD_WIDTH / (right - left);
  const x = 400 - ((left + right) / 2) * scale;
  return {
    src,
    x,
    y: CUT_Y - cut * scale,
    width: w * scale,
    height: h * scale,
    left: 400 - HEAD_WIDTH / 2,
    right: 400 + HEAD_WIDTH / 2,
    standIn: src !== PHOTO,
  };
}
