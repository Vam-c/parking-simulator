const SPEED = 10;
const directions = {
    UP: 38,
    LEFT: 37,
    DOWN: 40,
    RIGHT: 39
};

const moveCar = event => {
    const key = event.keyCode;
    const car = document.querySelector(".car");
    const { left, top } = car.getBoundingClientRect();

    switch (key) {
        case directions.UP:
            car.style.top = (top - SPEED) + "px";
            car.style.boxShadow = "0px -20px 10px yellow";
            car.style.border = "none";
            car.style.borderTop = "5px dashed white";
            car.style.borderBottom = "5px dashed darkred";
            break;
    
        case directions.DOWN:
            car.style.top = (top + SPEED) + "px";
            car.style.boxShadow = "0px 20px 10px yellow";
            car.style.border = "none";
            car.style.borderTop = "5px dashed darkred";
            car.style.borderBottom = "5px dashed white";
            break;

        case directions.LEFT:
            car.style.left = (left - SPEED) + "px";
            car.style.border = "none";
            car.style.boxShadow = "-20px 0px 10px yellow";
            car.style.borderLeft = "5px dashed white";
            car.style.borderRight = "5px dashed darkred";
            break;

        case directions.RIGHT:
            car.style.left = (left + SPEED) + "px";
            car.style.border = "none";
            car.style.boxShadow = "20px 0px 10px yellow";
            car.style.borderLeft = "5px dashed darkred";
            car.style.borderRight = "5px dashed white";
            break;

        default:
            console.log("Invalid Key")
            break;
    }
};