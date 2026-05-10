// map to check which keys are being held/pressed.
const keys = {};

// Car state variables.
const ACCELERATION = 2;
const FRICTION = ACCELERATION * 0.4;
const MAX_SPEED = 10;
const STEERING_SENSITIVITY = 3;

export let velocity = { x: 0, y: 0 };
export let position = { x: 0, y: 0 };
export let orientation = { x: 1, y: 0 };

// UP and DOWN keys accelerate and brake.
// RIGHT and LEFT keys rotate it.
export const moveCar = (delta) => {
    applyFriction(delta);

    let speed = Math.hypot(velocity.x, velocity.y) * isMovingForward()

    if (keys.ArrowUp) speed += ACCELERATION * delta;
    // TODO split into braking and reversing. 
    if (keys.ArrowDown) speed -= ACCELERATION * delta;

    // cap car at max speed.
    speed = Math.max(-MAX_SPEED / 2, Math.min(speed, MAX_SPEED));

    if (keys.ArrowLeft ^ keys.ArrowRight) {
        const turnAngle = delta * (keys.ArrowLeft ? -STEERING_SENSITIVITY : STEERING_SENSITIVITY);

        // Car cannot turn while stationary.
        if (speed !== 0) {
            const orientationX = orientation.x
            const orientationY = orientation.y
            orientation.x = orientationX * Math.cos(turnAngle) - orientationY * Math.sin(turnAngle);
            orientation.y = orientationY * Math.cos(turnAngle) + orientationX * Math.sin(turnAngle);
        }
    }

    velocity.x = orientation.x * speed;
    velocity.y = orientation.y * speed;

    position.x += velocity.x * delta * 100;
    position.y += velocity.y * delta * 100;
};

// Update user's input to input array.
document.addEventListener("keydown", event => {
    keys[event.key] = true;
});

// Reset keys map on keyup.
document.addEventListener("keyup", event => {
    keys[event.key] = false;
});

const isMovingForward = () => {
    const dot = velocity.x * orientation.x + velocity.y * orientation.y;
    return Math.sign(dot);
};

const applyFriction = (delta) => {
    const speed = Math.hypot(velocity.x, velocity.y)
    if (speed === 0) return

    const newSpeed = Math.max(0, speed - FRICTION * delta);

    velocity.x *= newSpeed / speed;
    velocity.y *= newSpeed / speed;
};
