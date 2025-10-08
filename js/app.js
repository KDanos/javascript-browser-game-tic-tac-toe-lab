/*-------------------------------- Constants --------------------------------*/

const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

/*---------------------------- Variables (state) ----------------------------*/
let board = [];
board.length = 9;
let turn;
let winner;
let tie;

/*------------------------ Cached Element References ------------------------*/
const squareEls = document.querySelectorAll('.sqr');
const messageEl = document.querySelector('#message');
const resetBtnElement = document.querySelector('#reset');

/*-------------------------------- Functions --------------------------------*/
const render = () => {
    updateBoard();
    updateMessage();
}

const init = () => {
    board.fill('');
    winner = false;
    tie = false;
    turn = 'X'
    render();
}
//Call the init function the page loads
init()

function updateBoard() {
    squareEls.forEach(currentSquare => {
        currentSquare.textContent = board[currentSquare.id];
    });
}

function updateMessage() {
    let myText;
    if (!winner && !tie) {
        myText = (`Next move: player ${turn}`);
    } else if (!winner && tie) {
        myText = ('The game is a tie 💤💤💤💤💤')
    } else {
        myText = (`Well done player ${turn} 🥳🥳😜🥳`)
    }
    messageEl.textContent = myText;
}

const handleClick = (event) => {
    if (event.target.className === 'sqr') {
        const squareIndex = event.target.id
        //exit if the square already has an input
        if (event.target.textContent != '') {
            return
            //exit if someone has won
        } else if (winner) {
            return
        } else {
            //play
            placePiece(squareIndex)
            checkForWinner();
            //check for tie
            checkForTie()
            //switch player
            switchPlayerTurn()
            //render the board game
            render()
        }
    }
}

const placePiece = (index) => {
    board[index] = turn;
}

function checkForWinner() {
    winningCombos.forEach((combo) => {
        if (board[combo[0]] === board[combo[1]] && board[combo[1]] === board[combo[2]] && board[combo[0]] != '') {
            winner = true;
            return;
        }
    })
}

const checkForTie = () => {
    if (winner) {
        return;
    } else if (board.includes('')) {
        return;
    } else {
        tie = true;
    }
}

function switchPlayerTurn() {
    if (winner) {
        return;
    } else if (turn === 'X') {
        turn = 'O';
    } else {
        turn = 'X';
    }
}
/*----------------------------- Event Listeners -----------------------------*/
document.querySelector('section').addEventListener('click', handleClick);
resetBtnElement.addEventListener('click', init);
