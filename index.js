// map to check which keys are being held/pressed.
const keys = {};

// Car state variables.
const FRICTION = 1;
const ACCELERATION = 0.001;

let acceleration = { x: 0, y: 0 };
let velocity = { x: 0, y: 0 };
let angle = 0;
let position = { x: 0, y: 0 };

// UP and DOWN keys accelerate and brake.
// RIGHT and LEFT keys rotate it.
const moveCar = () => {
    const prevVelocity = Math.sqrt(
        Math.pow(velocity.x, 2) + Math.pow(velocity.y, 2)
    ) * isForward();

    if (keys.ArrowUp) {
        acceleration.x = ACCELERATION * Math.cos((angle * Math.PI) / 180);
        acceleration.y = ACCELERATION * Math.sin((angle * Math.PI) / 180);
    }

    if (keys.ArrowDown) {
        const revAcceleration =
            velocity.x * acceleration.x > 0
                ? 0.1 * ACCELERATION
                : 2 * ACCELERATION;
        acceleration.x = -revAcceleration * Math.cos((angle * Math.PI) / 180);
        acceleration.y = -revAcceleration * Math.sin((angle * Math.PI) / 180);
    }

    if (keys.ArrowLeft) {
        // Car cannot turn while stationary.
        if (prevVelocity === 0) return;

        angle = (angle - 1) % 360;
        // Update velocities to ensure the car turns accordingly.
        // When the car is travelling in reverse, multiply x by -1.
        velocity.x = prevVelocity * Math.cos((angle * Math.PI) / 180);
        velocity.y = prevVelocity * Math.sin((angle * Math.PI) / 180);
    }

    if (keys.ArrowRight) {
        // Car cannot turn while stationary.
        if (prevVelocity === 0) return;

        angle = (angle + 0.1) % 360;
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

// Reset acceleration and keys map on keyup.
document.addEventListener("keyup", event => {
    keys[event.key] = false;

    acceleration.x = 0;
    acceleration.y = 0;
});

// Checks whether the car is travelling forwards.
const isForward = () => {
    const v = velocity.x === 0 ? 1 : Math.sign(velocity.x);
    let magicNumber = Math.sign(Math.atan(velocity.y / velocity.x) * v);


    // 3rd and 4th quadrants have the magicNumber as -1 when going forward.
    if (angle < 360 && angle > 180 || angle < 0 && angle >= -180)
        magicNumber = -magicNumber;

    if (isNaN(magicNumber) || magicNumber === 0) magicNumber = v;
    // if (magicNumber === 0 && velocity.x < 0) magicNumber = -1;
    if (magicNumber !== -1)
        console.log(v, velocity.x, Math.atan(velocity.y/velocity.x), angle, magicNumber);
    return magicNumber;
};

setInterval(() => {
    // Car decelerates due to friction (only if it is moving).
    // if (velocity.x !== 0)
    //     acceleration.x += FRICTION * (velocity.x > 0 ? -1 : velocity.x < 0 ? 1 : 0);

    // if (velocity.y !== 0)
    //     acceleration.y += FRICTION * (velocity.y > 0 ? -1 : velocity.y < 0 ? 1 : 0);

    // Calculate speed of the car.
    velocity.x += acceleration.x;
    velocity.y += acceleration.y;

    // Move car in it's direction by the value of speed (in pixels);
    position.x = position.x + velocity.x;
    position.y = position.y + velocity.y;

    // Render car.
    const car = document.querySelector(".car");
    car.style.left = position.x + "px";
    car.style.top = position.y + "px";
    car.style.rotate = angle + "deg";
}, 1);
