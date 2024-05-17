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

    switch (key) {
        case DIRECTIONS.UP:
            acceleration.x = 5 * Math.cos(angle * Math.PI / 180);
            acceleration.y = 5 * Math.sin(angle * Math.PI / 180);
            break;
    
        case DIRECTIONS.DOWN:
            acceleration.x = -7 * Math.cos(angle * Math.PI / 180);
            acceleration.y = -7 * Math.sin(angle * Math.PI / 180);
            break;

        case DIRECTIONS.LEFT:
            angle = (angle - 5) % 360;
            break;

        case DIRECTIONS.RIGHT:
            angle = (angle + 5) % 360;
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
    velocity.x += velocity.x > 0 ? -1 : velocity.x < 0 ? 1 : 0;
    velocity.y += velocity.y > 0 ? -1 : velocity.y < 0 ? 1 : 0;
    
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
}, 100);
