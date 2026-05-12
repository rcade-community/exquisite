import p5 from "p5";
import { PLAYER_1, SYSTEM } from "@rcade/plugin-input-classic";

const WIDTH = 250;
const HEIGHT = 250;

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
    if (PLAYER_1.DPAD.down) {
      leftIdx  = (leftIdx  + 1) % NUM_IMAGES;
    }
    if (PLAYER_1.DPAD.up) {
      leftIdx  = (leftIdx  - 1 + NUM_IMAGES) % NUM_IMAGES;
    }
    if (PLAYER_1.DPAD.left) {
      midIdx  = (midIdx  - 1 + NUM_IMAGES) % NUM_IMAGES;
    }

    // if (p.key === 'a') leftIdx  = (leftIdx  + 1) % NUM_IMAGES;
    // if (p.key === 's') midIdx   = (midIdx   + 1) % NUM_IMAGES;
    // if (p.key === 'd') rightIdx = (rightIdx + 1) % NUM_IMAGES;
  };
};

new p5(sketch, document.getElementById("sketch"));


// import p5 from "p5";
// import { PLAYER_1, SYSTEM } from "@rcade/plugin-input-classic";

// // Rcade game dimensions
// const WIDTH = 300;
// const HEIGHT = 300;

// p.preload = () => {
//   img1 =loadImage("public/1.jpg")
// }

// const sketch = (p) => {

//   p.setup = () => {
//     p.createCanvas(WIDTH, HEIGHT);
//   }
//   p.draw = () => {
//     p.image(img1, 0, 0, WIDTH, HEIGHT);
//   }
// }
// const sketch = (p) => {
//     let x;
//     let y;
//     const speed = 4;
//     const ballSize = 20;
//     let gameStarted = false;

//     p.setup = () => {
//         p.createCanvas(WIDTH, HEIGHT);
//         x = WIDTH / 2;
//         y = HEIGHT / 2;
//     };

//     p.draw = () => {
//         p.background(26, 26, 46);

//         if (!gameStarted) {
//             // Show start screen
//             p.fill(255);
//             p.textSize(18);
//             p.textAlign(p.CENTER, p.CENTER);
//             p.text("Press 1P START", WIDTH / 2, HEIGHT / 2);
//             p.textSize(12);
//             p.text("Use D-PAD to move", WIDTH / 2, HEIGHT / 2 + 30);

//             if (SYSTEM.ONE_PLAYER) {
//                 gameStarted = true;
//             }
//             return;
//         }

//         // Handle input from arcade controls
//         if (PLAYER_1.DPAD.up) {
//             y -= speed;
//         }
//         if (PLAYER_1.DPAD.down) {
//             y += speed;
//         }
//         if (PLAYER_1.DPAD.left) {
//             x -= speed;
//         }
//         if (PLAYER_1.DPAD.right) {
//             x += speed;
//         }

//         // Keep ball in bounds
//         x = p.constrain(x, ballSize / 2, WIDTH - ballSize / 2);
//         y = p.constrain(y, ballSize / 2, HEIGHT - ballSize / 2);

//         // Draw ball (change color when A is pressed)
//         if (PLAYER_1.A) {
//             p.fill(255, 100, 100);
//         } else if (PLAYER_1.B) {
//             p.fill(100, 255, 100);
//         } else {
//             p.fill(100, 200, 255);
//         }
//         p.noStroke();
//         p.ellipse(x, y, ballSize, ballSize);
//     };
// };