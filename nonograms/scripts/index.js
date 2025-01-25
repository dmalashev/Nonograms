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

const cluesTop = [[3, 1], [1, 1, 1], [1, 1, 1], [1, 1, 1], [1, 3]];
const cluesLeft = [[5], [1], [5], [1], [5]];

const isSolvedTop = new Array(cellsQuantity).fill(false);
const isSolvedLeft = new Array(cellsQuantity).fill(false);



// RENDERING PAGE ELEMENTS
const background = document.createElement('div');
background.classList.add('background');
document.body.append(background);


const messageField = document.createElement('div');
messageField.classList.add('message-field');
messageField.insertAdjacentText('beforeend', 'Great! You have solved the nonogram!');
background.append(messageField);


const sheet = document.createElement('div');
sheet.classList.add('sheet');
background.append(sheet);


const cluesTopContainer = document.createElement('div');
cluesTopContainer.classList.add('clues-top');
sheet.append(cluesTopContainer);

for (let cluesColumn of cluesTop) {
    const columnContainer = document.createElement('div');
    columnContainer.classList.add('clue-column');

    for (let clue of cluesColumn) {
        const clueSpan = document.createElement('span');
        clueSpan.insertAdjacentText('beforeend', clue.toString());
        columnContainer.append(clueSpan);
    }

    cluesTopContainer.append(columnContainer);

    if (cluesTop.indexOf(cluesColumn) !== cluesTop.length - 1) {
        const separator = document.createElement('div');
        separator.classList.add('vertical-separator');
        cluesTopContainer.append(separator);
    }
}


const cluesLeftContainer = document.createElement('div');
cluesLeftContainer.classList.add('clues-left');
sheet.append(cluesLeftContainer);

for (let cluesRow of cluesLeft) {
    const rowContainer = document.createElement('div');
    rowContainer.classList.add('clue-row');

    for (let clue of cluesRow) {
        const clueSpan = document.createElement('span');
        clueSpan.insertAdjacentText('beforeend', clue.toString());
        rowContainer.append(clueSpan);
    }

    cluesLeftContainer.append(rowContainer);

    if (cluesLeft.indexOf(cluesRow) !== cluesLeft.length - 1) {
        const separator = document.createElement('div');
        separator.classList.add('horizontal-separator');
        cluesLeftContainer.append(separator);
    }
}


const canvas = document.createElement('canvas');
canvas.classList.add('canvas');
canvas.width = canvasSize;
canvas.height = canvasSize;
sheet.append(canvas);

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
const checkTop = (indexX) => {
    let elemCount = 0;
    let sum = 0;

    for (let i = 0; i < cellsQuantity; i++) {
        if (cellStateArray[i][indexX] === 1) {
            sum++;
        } else {
            if (sum > 0) {
                if (sum === cluesTop[indexX][elemCount]) {
                    sum = 0;
                    elemCount++;
                } else {
                    isSolvedTop[indexX] = false;
                    return;
                }
            }
        }
    }

    if (sum > 0) {
        if (sum === cluesTop[indexX][elemCount]) {
            elemCount++;
        } else {
            isSolvedTop[indexX] = false;
            return;
        }
    }

    if (elemCount === cluesTop[indexX].length) {
        isSolvedTop[indexX] = true;
    } else {
        isSolvedTop[indexX] = false;
    }
}


const checkLeft = (indexY) => {
    let elemCount = 0;
    let sum = 0;

    for (let i = 0; i < cellsQuantity; i++) {
        if (cellStateArray[indexY][i] === 1) {
            sum++;
        } else {
            if (sum > 0) {
                if (sum === cluesLeft[indexY][elemCount]) {
                    sum = 0;
                    elemCount++;
                } else {
                    isSolvedLeft[indexY] = false;
                    return;
                }
            }
        }
    }

    if (sum > 0) {
        if (sum === cluesLeft[indexY][elemCount]) {
            elemCount++;
        } else {
            isSolvedLeft[indexY] = false;
            return;
        }
    }

    if (elemCount === cluesLeft[indexY].length) {
        isSolvedLeft[indexY] = true;
    } else {
        isSolvedLeft[indexY] = false;
    }
}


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

    checkTop(indexX);
    checkLeft(indexY);

    if (!isSolvedTop.includes(false) && !isSolvedLeft.includes(false)) {
        sheet.classList.add('solved');
        messageField.classList.add('visible');
    }
}



// EVENT LISTENERS
canvas.addEventListener('click', mouseClick);