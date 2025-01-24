// DECLARING VARIABLES
const cellSize = 50;
const lineWidth = 1;
const cellsQuantity = 5;

const canvasSize = (cellSize * cellsQuantity) + (lineWidth * (cellsQuantity + 1));
const sumWidth = cellSize + lineWidth;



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
    ctx.moveTo(i * sumWidth, 0);
    ctx.lineTo(i * sumWidth, canvasSize);
    ctx.strokeStyle = 'grey';
    ctx.stroke();
    ctx.closePath();

    ctx.beginPath();
    ctx.moveTo(0, i * sumWidth);
    ctx.lineTo(canvasSize, i * sumWidth);
    ctx.strokeStyle = 'grey';
    ctx.stroke();
    ctx.closePath();
}



// FUNCTIONS
const mouseClick = (event) => {
    const x = Math.floor((event.pageX - event.target.offsetLeft) / sumWidth) * sumWidth + lineWidth;
    const y = Math.floor((event.pageY - event.target.offsetTop) / sumWidth) * sumWidth + lineWidth;

    ctx.beginPath();
    ctx.fillStyle = 'black';
    ctx.fillRect(x, y, cellSize, cellSize);
    ctx.closePath();
}



// EVENT LISTENERS
canvas.addEventListener('click', mouseClick);