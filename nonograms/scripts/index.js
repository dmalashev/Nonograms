// DECLARING VARIABLES
let cellSize;
const lineWidth = 1;
const lineWidthBold = 3;
let cellsQuantity;

let canvasSize;
let sumWidth;

let cellStateArray;

let cluesTop;
let cluesLeft;

let isSolvedTop;
let isSolvedLeft;

let nonoName;

let sheet;
let ctx;

let startTime;
let initialTime = 0;

let isGameOn = false;

const sound = new Audio();

let isSave = false;

const sheetSizes = [];

let cluesTopContainer;
let cluesLeftContainer;

const breakPoint = 600;

let soundOn = true;

let theme = 'light';

const themeElementsMenu = ['menu', 'sound-button', 'settings-button', 'sound-image', 'settings-image', 'logo', 'level-button'];
const themeElementsGame = ['background', 'logo', 'time-field', 'message-field', 'sheet', 'clues-top', 'clues-left', 'vertical-separator', 'horizontal-separator', 'canvas'];



// RENDERING PAGE ELEMENTS
const background = document.createElement('div');
background.classList.add('background');
document.body.append(background);


const menu = document.createElement('div');
menu.classList.add('menu');
document.body.append(menu);


const settingsButton = document.createElement('button');
settingsButton.classList.add('settings-button');
menu.append(settingsButton);


const settingsImage = document.createElement('img');
settingsImage.src = './images/icons/settings.svg';
settingsImage.alt = 'settings';
settingsImage.classList.add('settings-image');
settingsButton.append(settingsImage);


const settingsContainer = document.createElement('div');
settingsContainer.classList.add('settings-container');
settingsContainer.classList.add('hidden');
menu.append(settingsContainer);


const soundButton = document.createElement('button');
soundButton.classList.add('sound-button');
settingsContainer.append(soundButton);


const soundImage = document.createElement('img');
soundImage.src = './images/icons/volume-max.svg';
soundImage.alt = 'sound on';
soundImage.classList.add('sound-image');
soundButton.append(soundImage);


const switchThemeContainer = document.createElement('div');
switchThemeContainer.classList.add('switch-theme-container');
settingsContainer.append(switchThemeContainer);


const switchBackground = document.createElement('div');
switchBackground.classList.add('switch-background');
switchThemeContainer.append(switchBackground);


const switchLight = document.createElement('div');
switchLight.classList.add('switch-light');
switchLight.insertAdjacentText('afterbegin', 'light');
switchBackground.append(switchLight);


const switchDark = document.createElement('div');
switchDark.classList.add('switch-dark');
switchDark.insertAdjacentText('afterbegin', 'dark');
switchBackground.append(switchDark);


const menuLogo = document.createElement('div');
menuLogo.classList.add('logo');
menuLogo.classList.add('light');
menuLogo.insertAdjacentText('afterbegin', 'Nonograms');
menu.append(menuLogo);


const continueButton = document.createElement('button');
continueButton.classList.add('select-button');
continueButton.classList.add('continue-button');
continueButton.insertAdjacentText('afterbegin', 'Continue saved game');   
menu.append(continueButton);


const randomGameButton = document.createElement('button');
randomGameButton.classList.add('select-button');
randomGameButton.insertAdjacentText('afterbegin', 'Random game');   
menu.append(randomGameButton);


const separateLine = document.createElement('hr');
separateLine.classList.add('separate-line');
menu.append(separateLine);


const levelButtonsContainer = document.createElement('div');
levelButtonsContainer.classList.add('level-buttons-container');
menu.append(levelButtonsContainer);


const levelButtons = [];

const makeLevelButtons = (text, id) => {
    const button = document.createElement('button');
    button.classList.add('level-button');
    button.insertAdjacentText('afterbegin', text);
    button.id = id;
    levelButtonsContainer.append(button);

    button.addEventListener('click', selectLevel);

    levelButtons.push(button);
}

makeLevelButtons('all', 'all');
makeLevelButtons('easy (5x5)', 'easy');
makeLevelButtons('medium (10x10)', 'medium');
makeLevelButtons('hard (15x15)', 'hard');

levelButtons[1].classList.add('active');


const menuButtonsContainer = document.createElement('div');
menuButtonsContainer.classList.add('menu-buttons-container');
menu.append(menuButtonsContainer);


if (window.localStorage.getItem('NONO_savedGame') === null) {
    continueButton.classList.add('hidden');
} else {
    continueButton.classList.remove('hidden');
}


getNonoList(5);


const header = document.createElement('header');
header.classList.add('header');
background.append(header);


const logo = document.createElement('div');
logo.classList.add('logo');
logo.insertAdjacentText('afterbegin', 'Nonograms');
header.append(logo);


const sideBarButton = document.createElement('button');
sideBarButton.classList.add('sidebar-button');
if (window.innerWidth > breakPoint) sideBarButton.insertAdjacentText('afterbegin', 'Menu');
header.append(sideBarButton);


const sideBarContainer = document.createElement('div');
sideBarContainer.classList.add('sidebar-container');
sideBarContainer.classList.add('hidden');
background.append(sideBarContainer);


const saveButton = document.createElement('button');
saveButton.classList.add('sidebar-item');
saveButton.insertAdjacentText('afterbegin', 'Save game');
sideBarContainer.append(saveButton);


const restartButton = document.createElement('button');
restartButton.classList.add('sidebar-item');
restartButton.insertAdjacentText('afterbegin', 'Restart');
sideBarContainer.append(restartButton);


const toMenuButtonSide = document.createElement('button');
toMenuButtonSide.classList.add('sidebar-item');
toMenuButtonSide.insertAdjacentText('afterbegin', 'Back to Main Menu');
sideBarContainer.append(toMenuButtonSide);


const timeField = document.createElement('div');
timeField.classList.add('time-field');
timeField.insertAdjacentText('afterbegin', 'Time: 00:00');
background.append(timeField);


const messageField = document.createElement('div');
messageField.classList.add('message-field');
background.append(messageField);

const toMenuButtonMain = document.createElement('button');
toMenuButtonMain.classList.add('sidebar-item');
toMenuButtonMain.classList.add('back-to-menu-button');
toMenuButtonMain.insertAdjacentText('afterbegin', 'Back to Main Menu');
background.append(toMenuButtonMain);

sheet = document.createElement('div');
sheet.classList.add('sheet');
background.append(sheet);


applyTheme(themeElementsMenu);



// FUNCTIONS
function updateVars(size, name, cluesTopArr, cluesLeftArr) {
    cellSize = 50;

    cellsQuantity = size;

    nonoName = name;

    canvasSize = (cellSize * cellsQuantity) + (lineWidth * (cellsQuantity + 1));
    sumWidth = cellSize + lineWidth;

    cellStateArray = new Array(cellsQuantity);
    for (let i = 0; i < cellStateArray.length; i++) {
        cellStateArray[i] = new Array(cellsQuantity).fill(0);
    }

    isSolvedTop = new Array(cellsQuantity).fill(false);
    isSolvedLeft = new Array(cellsQuantity).fill(false);

    cluesTop = cluesTopArr;
    cluesLeft = cluesLeftArr;

    initialTime = 0;

    isSave = false;
}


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


const mouseClick = async (event) => {
    if (!isGameOn) {
        startTime = new Date();
        isGameOn = true;
        updateTimeField();
    }


    let indexX = Math.floor((event.pageX - event.target.offsetLeft + background.scrollLeft) / sumWidth);
    let indexY = Math.floor((event.pageY - event.target.offsetTop + background.scrollTop) / sumWidth);

    if (indexX < 0) {
        indexX = 0;
    }

    if (indexX >= cellsQuantity) {
        indexX = cellsQuantity - 1;
    }

    if (indexY < 0) {
        indexY = 0;
    }

    if (indexY >= cellsQuantity) {
        indexY = cellsQuantity - 1;
    }


    const x = indexX * sumWidth + lineWidth;
    const y = indexY * sumWidth + lineWidth;

    if (event.button === 0) {
        if (cellStateArray[indexY][indexX] === 1) {
            cellStateArray[indexY][indexX] = 0;

            ctx.beginPath();
            ctx.clearRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
            ctx.closePath();

            await playSound('clear');
        } else {
            cellStateArray[indexY][indexX] = 1;

            ctx.beginPath();
            theme === 'light' ? ctx.fillStyle = 'black' : ctx.fillStyle = 'white';
            ctx.fillRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
            ctx.closePath();

            await playSound('fill');
        }
    }

    if (event.button === 2) {
        ctx.beginPath();
        ctx.clearRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
        ctx.closePath();

        if (cellStateArray[indexY][indexX] === -1) {
            cellStateArray[indexY][indexX] = 0;

            await playSound('clear');
        } else {
            cellStateArray[indexY][indexX] = -1;

            ctx.beginPath();
            ctx.moveTo(x + 5, y + 5);
            ctx.lineTo(x + cellSize - 5, y + cellSize - 5);
            ctx.moveTo(x + cellSize - 5, y + 5);
            ctx.lineTo(x + 5, y + cellSize - 5);
            ctx.lineWidth = 2;
            theme === 'light' ? ctx.strokeStyle = 'black' : ctx.strokeStyle = 'white';
            ctx.stroke();
            ctx.closePath();

            await playSound('cross');
        }
    }

    checkTop(indexX);
    checkLeft(indexY);

    if (!isSolvedTop.includes(false) && !isSolvedLeft.includes(false)) {
        isGameOn = false;

        const endTime = new Date();
        const duration = Math.floor((endTime - startTime + initialTime) / 1000);

        messageField.innerHTML = `Great! You have solved the nonogram in ${duration} seconds!`;

        sheet.classList.add('solved');
        timeField.classList.add('hidden');
        messageField.classList.add('visible');
        saveButton.disabled = true;
        restartButton.disabled = true;

        for (let i = 0; i < cellsQuantity; i++) {
            for (let j = 0; j < cellsQuantity; j++) {
                if (cellStateArray[i][j] === -1) {
                    const x = j * sumWidth + lineWidth;
                    const y = i * sumWidth + lineWidth;

                    ctx.beginPath();
                    ctx.clearRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
                    ctx.closePath();
                }
            }
        }

        await playSound('gong');

        if (isSave) {
            window.localStorage.removeItem('NONO_savedGame');
            continueButton.classList.add('hidden');
        }

        toMenuButtonMain.classList.add('active');
        setTimeout(() => toMenuButtonMain.classList.add('visible'), 3000);
    }
}


async function getNonograms() {
    const response = await fetch('./data/nonograms.json');
    const data = await response.json();
    return data;
}


async function getNonoList(size) {
    const nonograms = await getNonograms();
    
    for (let nono of nonograms) {
        if (nono.size === size || size === undefined) {
            const selectButton = document.createElement('button');
            selectButton.classList.add('select-button');
            selectButton.id = nono.name;
    
            const buttonName = document.createElement('span');
            buttonName.classList.add('button-name');
            buttonName.insertAdjacentText('afterbegin', nono.name);
            selectButton.append(buttonName);
            
            selectButton.insertAdjacentText('beforeend', `${nono.size}x${nono.size}`);
            menuButtonsContainer.append(selectButton);
    
            selectButton.addEventListener('click', (event) => {
                if (event.target.nodeName === 'SPAN') {
                    selectNono(event.target.parentNode.id);
                } else {
                    selectNono(event.target.id);
                }
            });
        }
    }
}


async function selectNono(nonoName) {
    const nonograms = await getNonograms();

    let nonoData;

    for (let nono of nonograms) {
        if (nono.name === nonoName) {
            nonoData = nono;
            break;
        }
    }
   
    sheet.innerHTML = '';
    updateVars(nonoData.size, nonoData.name, nonoData.cluesTop, nonoData.cluesLeft);
    renderNonogram();
        
    menu.classList.add('hidden');
    saveButton.disabled = false;
    restartButton.disabled = false;
    
    
    timeField.innerHTML = 'Time: 00:00';
    timeField.classList.remove('hidden');

    sheet.classList.remove('solved');
}


function renderNonogram() {
    cluesTopContainer = document.createElement('div');
    cluesTopContainer.classList.add('clues-top');
    cluesTopContainer.classList.add(`clues-top-${cellSize}`);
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
    
    
    cluesLeftContainer = document.createElement('div');
    cluesLeftContainer.classList.add('clues-left');
    cluesLeftContainer.classList.add(`clues-left-${cellSize}`);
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
    sheet.append(nonoName);
    
    ctx = canvas.getContext('2d');
    
    
    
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


    ctx.lineWidth = lineWidthBold;

    for (let i = 5; i < cellsQuantity; i += 5) {
        ctx.beginPath();
        ctx.moveTo(i * sumWidth + lineWidth / 2, 0);
        ctx.lineTo(i * sumWidth + lineWidth / 2, canvasSize);
        theme === 'light' ? ctx.strokeStyle = 'black' : ctx.strokeStyle = 'white';
        ctx.stroke();
        ctx.closePath();

        ctx.beginPath();
        ctx.moveTo(0, i * sumWidth + lineWidth / 2);
        ctx.lineTo(canvasSize, i * sumWidth + lineWidth / 2);
        theme === 'light' ? ctx.strokeStyle = 'black' : ctx.strokeStyle = 'white';
        ctx.stroke();
        ctx.closePath();
    }

    changeSize();
    applyTheme(themeElementsGame);


    // EVENT LISTENERS
    canvas.addEventListener('mousedown', mouseClick);
    canvas.addEventListener('contextmenu', (event) => event.preventDefault());
}


const restartNono = () => {
    for (let i = 0; i < cellsQuantity; i++) {
        for (let j = 0; j < cellsQuantity; j++) {
            if (cellStateArray[i][j] !== 0) {
                const x = j * sumWidth + lineWidth;
                const y = i * sumWidth + lineWidth;

                ctx.beginPath();
                ctx.clearRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
                ctx.closePath();
            }
        }
    }

    cellStateArray = new Array(cellsQuantity);
    for (let i = 0; i < cellStateArray.length; i++) {
        cellStateArray[i] = new Array(cellsQuantity).fill(0);
    }

    isSolvedTop = new Array(cellsQuantity).fill(false);
    isSolvedLeft = new Array(cellsQuantity).fill(false);

    initialTime = 0;

    isSave = false;
}


function updateTimeField() {
    const currentTime = new Date();
    const durationSec = Math.floor((currentTime - startTime + initialTime) / 1000);
    const durationMillSec = Math.floor(((currentTime - startTime + initialTime) - durationSec * 1000) / 10);

    timeField.innerHTML = `Time: ${durationSec.toString().padStart(2, '0')}:${durationMillSec.toString().padStart(2, '0')}`;
    if (isGameOn) {
        requestAnimationFrame(updateTimeField);
    }
}


async function playSound(soundName) {
    if (soundOn) {
        sound.src = `./sounds/${soundName}.mp3`;
        await sound.play();
    }
}


function saveGame() {
    let time;

    if (startTime) {
        const currentTime = new Date();
        time = currentTime - startTime;
    } else {
        time = 0;
    }

    const gameData = {
        nonoName: nonoName,
        cellStateArray: cellStateArray,
        time: time
    }
    
    window.localStorage.setItem('NONO_savedGame', JSON.stringify(gameData));

    continueButton.classList.remove('hidden');

    isSave = true;
}


async function loadGame() {
    const savedGameData = window.localStorage.getItem('NONO_savedGame');
    const gameData = JSON.parse(savedGameData);
    
    await selectNono(gameData.nonoName);

    cellStateArray = gameData.cellStateArray;

    drawExistedMarks();

    const durationSec = Math.floor(gameData.time / 1000);
    const durationMillSec = Math.floor((gameData.time - durationSec * 1000) / 10);
    timeField.innerHTML = `Time: ${durationSec.toString().padStart(2, '0')}:${durationMillSec.toString().padStart(2, '0')}`;

    initialTime = gameData.time;

    isSave = true;
}


function drawExistedMarks() {
    for (let i = 0; i < cellsQuantity; i++) {
        for (let j = 0; j < cellsQuantity; j++) {
            if (cellStateArray[i][j] !== 0) {
                const x = j * sumWidth + lineWidth;
                const y = i * sumWidth + lineWidth;

                if (cellStateArray[i][j] === 1) {
                    ctx.beginPath();
                    theme === 'light' ? ctx.fillStyle = 'black' : ctx.fillStyle = 'white';
                    ctx.fillRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
                    ctx.closePath();
                }

                if (cellStateArray[i][j] === -1) {
                    ctx.beginPath();
                    ctx.moveTo(x + 5, y + 5);
                    ctx.lineTo(x + cellSize - 5, y + cellSize - 5);
                    ctx.moveTo(x + cellSize - 5, y + 5);
                    ctx.lineTo(x + 5, y + cellSize - 5);
                    ctx.lineWidth = 2;
                    theme === 'light' ? ctx.strokeStyle = 'black' : ctx.strokeStyle = 'white';
                    ctx.stroke();
                    ctx.closePath();
                }

                checkTop(j);
                checkLeft(i);
            }
        }
    }
}


function selectLevel(event) {
    for (let button of levelButtons) {
        button.classList.remove('active');
    }

    event.target.classList.add('active');

    menuButtonsContainer.innerHTML = '';

    switch (event.target.id) {
        case 'easy':
            getNonoList(5);
            break;
    
        case 'medium':
            getNonoList(10);
            break;

        case 'hard':
            getNonoList(15);
            break;

        default:
            getNonoList();
            break;
    }
}


function changeSize() {
    if (window.innerWidth < sheet.offsetWidth && cellSize > 20) {
        cluesTopContainer.classList.remove(`clues-top-${cellSize}`);
        cluesLeftContainer.classList.remove(`clues-left-${cellSize}`);

        sheetSizes.push(sheet.offsetWidth);

        cellSize -= 10;
        canvasSize = (cellSize * cellsQuantity) + (lineWidth * (cellsQuantity + 1));
        sumWidth = cellSize + lineWidth;

        sheet.innerHTML = '';
        renderNonogram();
    }
}


function resizeSheet() {
    if (window.innerWidth > sheetSizes[sheetSizes.length - 1]) {
        cluesTopContainer.classList.remove(`clues-top-${cellSize}`);
        cluesLeftContainer.classList.remove(`clues-left-${cellSize}`);

        sheetSizes.pop();

        cellSize += 10;
        canvasSize = (cellSize * cellsQuantity) + (lineWidth * (cellsQuantity + 1));
        sumWidth = cellSize + lineWidth;

        sheet.innerHTML = '';
        renderNonogram();
        drawExistedMarks();
    }

    if (window.innerWidth < sheet.offsetWidth && cellSize > 20) {
        cluesTopContainer.classList.remove(`clues-top-${cellSize}`);
        cluesLeftContainer.classList.remove(`clues-left-${cellSize}`);

        sheetSizes.push(sheet.offsetWidth);

        cellSize -= 10;
        canvasSize = (cellSize * cellsQuantity) + (lineWidth * (cellsQuantity + 1));
        sumWidth = cellSize + lineWidth;

        sheet.innerHTML = '';
        renderNonogram();
        drawExistedMarks();
    }


    if (window.innerWidth <= breakPoint) {
        sideBarButton.innerHTML = '';
    } else {
        sideBarButton.innerHTML = '';
        sideBarButton.insertAdjacentText('afterbegin', 'Menu');
    }
}


async function randomGame() {
    const nonograms = await getNonograms();

    const randomIndex = Math.floor(Math.random() * nonograms.length);
    const randomName = nonograms[randomIndex].name;;

    await selectNono(randomName);
}


function applyTheme(themeElements) {
    if (theme == 'light') {
        for (let elementName of themeElements) {
            const elements = document.querySelectorAll(`.${elementName}`);
            for (let elem of elements) {
                elem.classList.remove('dark');
                elem.classList.add('light');
            }
        }
    } else {
        for (let elementName of themeElements) {
            const elements = document.querySelectorAll(`.${elementName}`);
            for (let elem of elements) {
                elem.classList.remove('light');
                elem.classList.add('dark');
            }
        }
    }
    
}


function switchTheme() {
    if (theme === 'light') {
        switchBackground.style.transform = 'translateX(-50%)';
        
        for (let elementName of themeElementsMenu) {
            const elements = document.querySelectorAll(`.${elementName}`);
            for (let elem of elements) {
                elem.classList.remove('light');
                elem.classList.add('dark');
            }
        }

        theme = 'dark';
    } else {
        switchBackground.style.transform = 'translateX(0%)';

        for (let elementName of themeElementsMenu) {
            const elements = document.querySelectorAll(`.${elementName}`);
            for (let elem of elements) {
                elem.classList.remove('dark');
                elem.classList.add('light');
            }
        }

        theme = 'light';
    }
}



// EVENT LISTENERS
sideBarButton.addEventListener('click', () => {
    sideBarContainer.classList.toggle('hidden');
    sideBarButton.classList.toggle('active');
    background.classList.toggle('no-scroll');
});

saveButton.addEventListener('click', saveGame);

restartButton.addEventListener('click', restartNono);
toMenuButtonSide.addEventListener('click', () => {
    menu.classList.remove('hidden');
    sideBarContainer.classList.add('hidden');
    messageField.classList.remove('visible');
    isGameOn = false;
    sideBarButton.classList.remove('active');
    background.classList.remove('no-scroll');
    toMenuButtonMain.classList.remove('visible');
    toMenuButtonMain.classList.remove('active');
});

continueButton.addEventListener('click', loadGame);

window.addEventListener('resize', resizeSheet);

randomGameButton.addEventListener('click', randomGame);

toMenuButtonMain.addEventListener('click', () => {
    menu.classList.remove('hidden');
    sideBarContainer.classList.add('hidden');
    messageField.classList.remove('visible');
    isGameOn = false;
    sideBarButton.classList.remove('active');
    background.classList.remove('no-scroll');
    toMenuButtonMain.classList.remove('visible');
    toMenuButtonMain.classList.remove('active');
});

soundButton.addEventListener('click', async () => {
    if (soundOn) {
        soundImage.src = './images/icons/volume-off.svg';
        soundImage.alt = 'sound off';
        soundOn = false;
        
    } else {
        soundImage.src = './images/icons/volume-max.svg';
        soundImage.alt = 'sound on';
        soundOn = true;
        await playSound('fill');
    }
});

switchBackground.addEventListener('click', switchTheme);

settingsButton.addEventListener('click', () => {
    settingsContainer.classList.toggle('hidden');
});