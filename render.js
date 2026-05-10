import { moveCar, orientation, position, velocity } from "./engine.js";

const car = document.querySelector(".car");
const speedTag = document.getElementById("speed");

let lastRenderAt = 0;
const gameLoop = (elapsedTime) => {
    moveCar((elapsedTime - lastRenderAt)/1000);
    lastRenderAt = elapsedTime;
    render();

    requestAnimationFrame(gameLoop);
};

const render = () => {
    car.style.transform = `
        translate(${position.x}px, ${position.y}px)
        rotate(${Math.atan2(orientation.y, orientation.x)}rad)
    `;

    const speed = 2 * Math.hypot(velocity.x, velocity.y);

    speedTag.innerText = speed.toFixed(1);
};

requestAnimationFrame(gameLoop);
