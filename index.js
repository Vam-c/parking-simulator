// const FRICTION = 1;
const ACCELERATION = 0.1;
const DIRECTIONS = {
    UP: 38,
    LEFT: 37,
    DOWN: 40,
    RIGHT: 39
};

// Car state variables.
let acceleration = { x: 0, y: 0 };
let velocity = { x: 0, y: 0 };
let angle = 0;
let position = { x: 0, y: 0 };

// UP and DOWN keys accelerate and brake.
// RIGHT and LEFT keys rotate it.
const moveCar = event => {
    const key = event.keyCode;
    const prevVelocity = Math.sqrt(Math.pow(velocity.x, 2) + Math.pow(velocity.y, 2));

    switch (key) {
        case DIRECTIONS.UP:
            acceleration.x = ACCELERATION * Math.cos(angle * Math.PI / 180);
            acceleration.y = ACCELERATION * Math.sin(angle * Math.PI / 180);
            break;
    
        case DIRECTIONS.DOWN:
            // TODO: separate braking and reverse accelerations.
            acceleration.x = -2 * ACCELERATION * Math.cos(angle * Math.PI / 180);
            acceleration.y = -2 * ACCELERATION * Math.sin(angle * Math.PI / 180);
            break;

        case DIRECTIONS.LEFT:
            angle = (angle - 5) % 360;

            // Update velocities to ensure the car turns accordingly.
            velocity.x = prevVelocity * Math.cos(angle * Math.PI / 180);
            velocity.y = prevVelocity * Math.sin(angle * Math.PI / 180);
            break;

        case DIRECTIONS.RIGHT:
            angle = (angle + 5) % 360;

            // Update velocities to ensure the car turns accordingly.
            velocity.x = prevVelocity * Math.cos(angle * Math.PI / 180);
            velocity.y = prevVelocity * Math.sin(angle * Math.PI / 180);
            break;

        default:
            console.log("Invalid Key")
            break;
    }
};

// moveCar as per user's interaction.
document.addEventListener("keydown", moveCar);

// Reset acceleration on keyup.
document.addEventListener("keyup", () => {
    acceleration.x = 0;
    acceleration.y = 0;
});

setInterval(() => {
    // Car decelerates due to friction (only if it is moving).
    // if (velocity.x !== 0)
    //     acceleration.x += FRICTION * (velocity.x > 0 ? -1 : velocity.x < 0 ? 1 : 0);

    // if (velocity.y !== 0)
    //     acceleration.y += FRICTION * (velocity.y > 0 ? -1 : velocity.y < 0 ? 1 : 0);
    
    console.log(acceleration, velocity, position);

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
