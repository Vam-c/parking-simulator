const maze = [
    [
        [1, 0, 1, 0],
        [1, 1, 0, 0],
        [1, 0, 0, 1],
        [1, 0, 1, 0],
        [1, 1, 0, 0],
        [1, 1, 0, 1],
    ],
    [
        [0, 1, 1, 0],
        [1, 0, 0, 1],
        [0, 0, 1, 1],
        [0, 0, 1, 1],
        [1, 0, 1, 0],
        [1, 0, 0, 1],
    ],
    [
        [1, 1, 0, 0],
        [0, 1, 0, 1],
        [0, 0, 1, 1],
        [0, 1, 1, 0],
        [0, 0, 0, 1],
        [0, 0, 1, 1],
    ],
    [
        [1, 0, 1, 0],
        [1, 1, 0, 0],
        [0, 1, 0, 1],
        [1, 0, 1, 0],
        [0, 1, 0, 1],
        [0, 0, 1, 1],
    ],
    [
        [0, 0, 1, 1],
        [1, 1, 1, 0],
        [1, 1, 0, 0],
        [0, 0, 0, 1],
        [1, 0, 1, 0],
        [0, 0, 0, 1],
    ],
    [
        [0, 1, 1, 0],
        [1, 1, 0, 0],
        [1, 1, 0, 0],
        [0, 1, 0, 1],
        [0, 0, 1, 1],
        [0, 1, 1, 1],
    ],
];

const start = [2, 0];
const end = [5, 4];

const mazeElement = document.querySelector(".maze");
mazeElement.style.gridTemplateRows = "1fr ".repeat(maze.length);
mazeElement.style.gridTemplateColumns = "1fr ".repeat(maze[0].length);

maze.forEach((row, rowI) => {
    row.forEach((col, colI) => {
        // Create new maze block.
        const div = document.createElement("div");

        if (rowI === start[0] && colI === start[1])
            div.innerHTML = "<span>START</span>";

        if (rowI === end[0] && colI === end[1])
            div.innerHTML = "<span>FINISH</span>";

        // Define it's borders.
        if (col[0] === 1) div.style.borderTop = "5px solid black";
        if (col[1] === 1) div.style.borderBottom = "5px solid black";
        if (col[2] === 1) div.style.borderLeft = "5px solid black";
        if (col[3] === 1) div.style.borderRight = "5px solid black";

        // Add start and end labels.

        mazeElement.appendChild(div);
    });
});
