// map to check which keys are being held/pressed.
const keys = {};

// Car state variables.
const ACCELERATION = 0.1;
const FRICTION = ACCELERATION * 0.8;
const MAX_SPEED = 10;
const STEERING_SENSITIVITY = 2;

let velocity = { x: 0, y: 0 };
let angle = 0;
let position = { x: 0, y: 0 };

// UP and DOWN keys accelerate and brake.
// RIGHT and LEFT keys rotate it.
const moveCar = () => {
    if (keys.ArrowUp) {
        const newX =
            velocity.x + ACCELERATION * Math.cos((angle * Math.PI) / 180);
        const newY =
            velocity.y + ACCELERATION * Math.sin((angle * Math.PI) / 180);

        // Update velocities if withing speed limit.
        const speed = Math.sqrt(Math.pow(newX, 2) + Math.pow(newY, 2));
        if (speed <= MAX_SPEED) {
            velocity.x = newX;
            velocity.y = newY;
        }
    }

    if (keys.ArrowDown) {
        // TODO: separate braking and reversing accelerations.
        const newX =
            velocity.x + -ACCELERATION * Math.cos((angle * Math.PI) / 180);
        const newY =
            velocity.y + -ACCELERATION * Math.sin((angle * Math.PI) / 180);

        // Update velocities if withing speed limit.
        const speed = Math.sqrt(Math.pow(newX, 2) + Math.pow(newY, 2));
        if (speed <= MAX_SPEED) {
            velocity.x = newX;
            velocity.y = newY;
        }
    }

    const prevVelocity =
        Math.sqrt(Math.pow(velocity.x, 2) + Math.pow(velocity.y, 2)) *
        isForward();

    if (keys.ArrowLeft) {
        // Car cannot turn while stationary.
        if (prevVelocity === 0) return;

        angle = (angle - STEERING_SENSITIVITY) % 360;
        // Update velocities to ensure the car turns accordingly.
        velocity.x = prevVelocity * Math.cos((angle * Math.PI) / 180);
        velocity.y = prevVelocity * Math.sin((angle * Math.PI) / 180);
    }

    if (keys.ArrowRight) {
        // Car cannot turn while stationary.
        if (prevVelocity === 0) return;

        angle = (angle + STEERING_SENSITIVITY) % 360;
        // Update velocities to ensure the car turns accordingly.
        velocity.x = prevVelocity * Math.cos((angle * Math.PI) / 180);
        velocity.y = prevVelocity * Math.sin((angle * Math.PI) / 180);
    }
};
setInterval(moveCar, 1);

// Update user's input to input array.
document.addEventListener("keydown", event => {
    keys[event.key] = true;
});

// Reset keys map on keyup.
document.addEventListener("keyup", event => {
    keys[event.key] = false;
});

// Checks whether the car is travelling forwards.
const isForward = () => {
    const v = velocity.x === 0 ? 1 : Math.sign(velocity.x);
    let magicNumber = Math.sign(Math.atan(velocity.y / velocity.x) * v);

    // 3rd and 4th quadrants have the magicNumber as -1 when going forward.
    if ((angle < 360 && angle > 180) || (angle < 0 && angle >= -180))
        magicNumber = -magicNumber;

    if (isNaN(magicNumber) || magicNumber === 0) magicNumber = v;

    return magicNumber;
};

// Render details asynchronously.
setInterval(() => {
    // Decelerate due to friction only if user is not accelerating/decelerating.
    if (!(keys.ArrowUp || keys.ArrowDown)) applyFriction();

    // Move car in it's direction by the value of speed (in pixels);
    position.x = position.x + velocity.x;
    position.y = position.y + velocity.y;

    // Render car.
    const car = document.querySelector(".car");
    car.style.rotate = angle + "deg";
    car.style.top = position.y + "px";
    car.style.left = position.x + "px";

    // Update speed.
    const speedTag = document.getElementById("speed");
    const speed = 2 * Math.sqrt(Math.pow(velocity.x, 2) + Math.pow(velocity.y, 2));

    speedTag.innerText = speed.toFixed(1);
}, 1);

const applyFriction = () => {
    // Car decelerates due to friction (only if it is moving).
    // Decelerate x and y components proportionally so that the car doesn't slide.
    const frictionX = FRICTION * Math.cos((angle * Math.PI) / 180);
    const frictionY = FRICTION * Math.sin((angle * Math.PI) / 180);

    const updatedX = velocity.x ? velocity.x - frictionX * isForward() : 0;
    const updatedY = velocity.y ? velocity.y - frictionY * isForward() : 0;

    // Friction brings the car to a stop, doesn't provide reverse acceleration.
    velocity.x = Math.sign(velocity.x) === Math.sign(updatedX) ? updatedX : 0;
    velocity.y = Math.sign(velocity.y) === Math.sign(updatedY) ? updatedY : 0;
};
