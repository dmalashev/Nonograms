// DECLARING VARIABLES
const cellSize = 50;
const lineWidth = 1;
const cellsQuantity = 5;

const canvasSize = (cellSize * cellsQuantity) + (lineWidth * (cellsQuantity + 1));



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
    ctx.moveTo(i * (cellSize + lineWidth), 0);
    ctx.lineTo(i * (cellSize + lineWidth), canvasSize);
    ctx.strokeStyle = 'grey';
    ctx.stroke();
    ctx.closePath();

    ctx.beginPath();
    ctx.moveTo(0, i * (cellSize + lineWidth));
    ctx.lineTo(canvasSize, i * (cellSize + lineWidth));
    ctx.strokeStyle = 'grey';
    ctx.stroke();
    ctx.closePath();
}