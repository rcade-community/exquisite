import p5 from "p5";
import { PLAYER_1, SYSTEM } from "@rcade/plugin-input-classic";

const WIDTH = 250;
const HEIGHT = 250;
const NUM_TRACKS = 5;

// panelAudios[col][trackIdx] — independent Audio per panel so panels never share an instance
const panelAudios = [0, 1, 2].map(() =>
  Array.from({ length: NUM_TRACKS }, (_, i) => {
    const a = new Audio(`${i + 1}.m4a`);
    a.preload = "auto";
    return a;
  })
);
const panelTimers = [null, null, null];

const stopPanel = (col) => {
  if (panelTimers[col]) { clearTimeout(panelTimers[col]); panelTimers[col] = null; }
  panelAudios[col].forEach(a => { a.pause(); a.currentTime = 0; });
};

const playSlice = (col, trackIdx) => {
  stopPanel(col);
  const audio = panelAudios[col][trackIdx];
  const start = () => {
    const sliceDur = audio.duration / 3;
    audio.currentTime = col * sliceDur;
    audio.play();
    panelTimers[col] = setTimeout(() => audio.pause(), sliceDur * 1000);
  };
  if (audio.readyState >= 1) {
    start();
  } else {
    audio.addEventListener("loadedmetadata", start, { once: true });
  }
};

const sketch = (p) => {
  let images = [];
  let leftIdx = 0;
  let midIdx = 0;
  let rightIdx = 0;

  p.preload = () => {
    for (let i = 1; i <= NUM_TRACKS; i++) {
      images.push(p.loadImage(`${i}.jpeg`));
    }
  };

  p.setup = () => {
    p.createCanvas(WIDTH, HEIGHT);
    playSlice(0, leftIdx);
    playSlice(1, midIdx);
    playSlice(2, rightIdx);
  };

  p.draw = () => {
    const panelW = p.width / 3;
    const panelH = p.height;

    const drawSlice = (img, col, destX) => {
      const srcX = (img.width / 3) * col;
      const srcW = img.width / 3;
      p.image(img, destX, 0, panelW, panelH, srcX, 0, srcW, img.height);
    };

    drawSlice(images[leftIdx],  0, 0);
    drawSlice(images[midIdx],   1, panelW);
    drawSlice(images[rightIdx], 2, panelW * 2);
  };

  p.keyPressed = () => {
    if (p.key === "a") { leftIdx  = (leftIdx  + 1) % NUM_TRACKS; playSlice(0, leftIdx); }
    if (p.key === "s") { midIdx   = (midIdx   + 1) % NUM_TRACKS; playSlice(1, midIdx); }
    if (p.key === "d") { rightIdx = (rightIdx + 1) % NUM_TRACKS; playSlice(2, rightIdx); }
  };
};

new p5(sketch, document.getElementById("sketch"));
