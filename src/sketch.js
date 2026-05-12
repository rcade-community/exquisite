import p5 from "p5";
// import { PLAYER_1, SYSTEM } from "@rcade/plugin-input-classic";

const WIDTH = 600;
const HEIGHT = 600;

const sketch = (p) => {
  let images = [];
  const NUM_IMAGES = 5;

  let leftIdx = 0;
  let midIdx = 0;
  let rightIdx = 0;

  p.preload = () => {
    for (let i = 1; i <= NUM_IMAGES; i++) {
      images.push(p.loadImage(`${i}.jpeg`));
    }
  };

  p.setup = () => {
    p.createCanvas(WIDTH, HEIGHT);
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
    if (p.key === 'a') leftIdx  = (leftIdx  + 1) % NUM_IMAGES;
    if (p.key === 's') midIdx   = (midIdx   + 1) % NUM_IMAGES;
    if (p.key === 'd') rightIdx = (rightIdx + 1) % NUM_IMAGES;
  };
};

new p5(sketch, document.getElementById("sketch"));
