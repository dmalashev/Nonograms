// DECLARING VARIABLES
const cellSize = 50;
const lineWidth = 1;
const cellsQuantity = 5;

const canvasSize = (cellSize * cellsQuantity) + (lineWidth * (cellsQuantity + 1));
const sumWidth = cellSize + lineWidth;

const cellStateArray = new Array(cellsQuantity);
for (let i = 0; i < cellStateArray.length; i++) {
    cellStateArray[i] = new Array(cellsQuantity).fill(0);;
}



// RENDERING PAGE ELEMENTS
const background = document.createElement('div');
background.classList.add('background');
document.body.append(background);


const canvas = document.createElement('canvas');
canvas.classList.add('canvas');
canvas.width = canvasSize;
canvas.height = canvasSize;
background.append(canvas);

const ctx = canvas.getContext('2d');



// RENDERING CANVAS GRID
ctx.lineWidth = lineWidth;

for (let i = 0; i < cellsQuantity + 1; i++) {
    ctx.beginPath();
    ctx.moveTo(i * sumWidth + lineWidth / 2, 0);
    ctx.lineTo(i * sumWidth + lineWidth / 2, canvasSize);
    ctx.strokeStyle = 'grey';
    ctx.stroke();
    ctx.closePath();

    ctx.beginPath();
    ctx.moveTo(0, i * sumWidth + lineWidth / 2);
    ctx.lineTo(canvasSize, i * sumWidth + lineWidth / 2);
    ctx.strokeStyle = 'grey';
    ctx.stroke();
    ctx.closePath();
}



// FUNCTIONS
const mouseClick = (event) => {
    const indexX = Math.floor((event.pageX - event.target.offsetLeft) / sumWidth);
    const indexY = Math.floor((event.pageY - event.target.offsetTop) / sumWidth);

    const x = indexX * sumWidth + lineWidth;
    const y = indexY * sumWidth + lineWidth;

    if (cellStateArray[indexY][indexX] === 0) {
        cellStateArray[indexY][indexX] = 1;

        ctx.beginPath();
        ctx.fillStyle = 'black';
        ctx.fillRect(x, y, cellSize, cellSize);
        ctx.closePath();
    } else {
        cellStateArray[indexY][indexX] = 0;

        ctx.beginPath();
        ctx.clearRect(x, y, cellSize, cellSize);
        ctx.closePath();
    }
}



// EVENT LISTENERS
canvas.addEventListener('click', mouseClick);