document.addEventListener("DOMContentLoaded", function () {
    const grid = document.querySelector('.game-grid');
    const gameSelectionPopupContainer = document.querySelector('.game-selection-popup-container');
    const gameOverPopupContainer = document.querySelector('.game-over-popup-container');
    const logo = document.querySelector('.logo');
    const playBtn = document.querySelector('.play-btn');
    const startBtn = document.querySelector('.start-btn');
    const gameSelectionCloseBtn = document.querySelector('.game-selection-close-btn');
    const gameOverCloseBtn = document.querySelector('.game-over-close-btn');
    const gameMode = document.querySelector('.game-mode');
    const gameSpeed = document.querySelector('.game-speed');
    const instructionImage = document.querySelector('.instruction-image');
    const retryBtn = document.querySelector('.try-again-btn');
    const gameOverTitle = document.querySelector('.game-over-title');
    const score = document.querySelector('.score');
    const gameOverScore = document.querySelector('.game-over-score');
    const gameOverHighscore = document.querySelector('.game-over-highscore');

    let gridSize = 19;
    let snake = [{ x: 5, y: 10 }, { x: 4, y: 10 }, { x: 3, y: 10 }];
    let food = generateFood();
    let direction = 'right';
    let gameInterval;
    let gameSpeedDelay = 200;
    let gameStarted = false;
    let scoreValue = 0;
    let highScore = 0;

    playBtn.onclick = function () {
        gameSelectionPopupContainer.style.display = "flex";
        logo.style.display = "none";
        playBtn.style.display = "none";
    };

    gameSelectionCloseBtn.onclick = function () {
        gameSelectionPopupContainer.style.display = "none";
        logo.style.display = "block";
        playBtn.style.display = "block";
    };

    gameOverCloseBtn.onclick = function () {
        gameOverPopupContainer.style.display = "none";
        logo.style.display = "block";
        playBtn.style.display = "block";
    };

    gameMode.onchange = function () {
        if (gameMode.value === 'endless') {
            gameSpeed.style.display = 'inline';
        } else {
            gameSpeed.style.display = 'none';
        }
    };

    startBtn.onclick = function () {
        if (gameMode.value === 'endless' && gameSpeed.value) {
            gameSpeedDelay = getSpeedDelay(gameSpeed.value);
            resetGame();
            gameSelectionPopupContainer.style.display = "none";
            instructionImage.style.display = 'block';
            document.addEventListener('keydown', startGameOnKeyPress);
        } else {
            alert('Please select "Endless" game mode and a valid speed.');
        }
    };

    retryBtn.onclick = function () {
        gameOverPopupContainer.style.display = 'none';
        resetGame();
        instructionImage.style.display = 'block';
        document.addEventListener('keydown', startGameOnKeyPress);
    };

    gameOverCloseBtn.onclick = function () {
        gameOverPopupContainer.style.display = "none";
        logo.style.display = "block";
        playBtn.style.display = "block";
        drawGrid();
        scoreValue = 0;
        updateScore();
    };

    function drawGrid() {
        grid.innerHTML = '';
        grid.style.gridTemplateColumns = `repeat(${gridSize}, 25px)`;
        grid.style.gridTemplateRows = `repeat(${gridSize}, 25px)`;
        for (let row = 1; row <= gridSize; row++) {
            for (let col = 1; col <= gridSize; col++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.style.backgroundColor = ((row + col) % 2 === 0) ? '#4F7942' : '#355E3B';
                cell.style.gridRowStart = row;
                cell.style.gridColumnStart = col;
                grid.appendChild(cell);
            }
        }
    }

    function drawSnake() {
        snake.forEach(segment => {
            const snakeElement = document.createElement('div');
            snakeElement.className = 'snake';
            snakeElement.style.gridRowStart = segment.y;
            snakeElement.style.gridColumnStart = segment.x;
            grid.appendChild(snakeElement);
        });
    }

    function drawFood() {
        const foodElement = document.createElement('div');
        foodElement.className = 'food';
        foodElement.style.gridRowStart = food.y;
        foodElement.style.gridColumnStart = food.x;
        grid.appendChild(foodElement);
    }

    function generateFood() {
        let newFood;
        while (true) {
            newFood = {
                x: Math.floor(Math.random() * (gridSize - 1)) + 1,
                y: Math.floor(Math.random() * (gridSize - 1)) + 1
            };
            if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
                break;
            }
        }
        return newFood;
    }

    function getSpeedDelay(speed) {
        switch (speed) {
            case 'slow':
                return 300;
            case 'normal':
                return 200;
            case 'fast':
                return 100;
            default:
                alert('Invalid game speed.');
        }
    }

    function move() {
        const head = { ...snake[0] };
        switch (direction) {
            case 'up':
                head.y--;
                break;
            case 'down':
                head.y++;
                break;
            case 'left':
                head.x--;
                break;
            case 'right':
                head.x++;
                break;
        }

        if (head.x < 1 || head.x > gridSize || head.y < 1 || head.y > gridSize) {
            endGame("GAME OVER");
            return;
        }

        for (let i = 1; i < snake.length; i++) {
            if (head.x === snake[i].x && head.y === snake[i].y) {
                endGame("GAME OVER");
                return;
            }
        }

        snake.unshift(head);

        if (head.x === food.x && head.y === food.y) {
            food = generateFood();
            scoreValue++;
            updateScore();
            if (snake.length === gridSize * gridSize) {
                endGame("YOU WIN!");
                return;
            }
        } else {
            snake.pop();
        }
    }

    function handleKeyPress(event) {
        const head = { ...snake[0] };
        switch (event.key) {
            case 'ArrowUp':
                if (direction != 'down') {
                    direction = 'up';
                    move();
                    drawGrid();
                    drawSnake();
                    drawFood();
                }
                break;
            case 'ArrowDown':
                if (direction != 'up') {
                    direction = 'down';
                    move();
                    drawGrid();
                    drawSnake();
                    drawFood();
                }
                break;
            case 'ArrowLeft':
                if (direction != 'right') {
                    direction = 'left';
                    move();
                    drawGrid();
                    drawSnake();
                    drawFood();
                }
                break;
            case 'ArrowRight':
                if (direction != 'left') {
                    direction = 'right';
                    move();
                    drawGrid();
                    drawSnake();
                    drawFood();
                }
                break;
        }
    }

    function startGameOnKeyPress(event) {
        if (['ArrowUp', 'ArrowDown', 'ArrowRight'].includes(event.key)) {
            instructionImage.style.display = 'none';
            direction = event.key.replace('Arrow', '').toLowerCase();
            document.removeEventListener('keydown', startGameOnKeyPress);
            document.addEventListener('keydown', handleKeyPress);
            startGame();
        }
    }

    function startGame() {
        gameStarted = true;
        instructionImage.style.display = 'none';
        gameInterval = setInterval(() => {
            move();
            drawGrid();
            drawSnake();
            drawFood();
        }, gameSpeedDelay);
    }

    function endGame(message) {
        clearInterval(gameInterval);
        gameOverPopupContainer.style.display = 'flex';
        document.removeEventListener('keydown', handleKeyPress);

        if (scoreValue > highScore) {
            highScore = scoreValue;
        }

        gameOverTitle.textContent = message;
        gameOverScore.textContent = `Score: ${scoreValue}`;
        gameOverHighscore.textContent = `Highscore: ${highScore}`;
    }

    function resetGame() {
        snake = [{ x: 5, y: 10 }, { x: 4, y: 10 }, { x: 3, y: 10 }];
        food = generateFood();
        direction = 'right';
        gameStarted = false;
        scoreValue = 0;
        updateScore();
        clearInterval(gameInterval);
        grid.innerHTML = '';
        drawGrid();
        drawSnake();
        drawFood();
    }

    function updateScore() {
        score.textContent = `Score: ${scoreValue}`;
    }

    drawGrid();
});