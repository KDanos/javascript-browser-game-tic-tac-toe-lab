//Minimum requirements
// Display an empty tic-tac-toe board when the page is initially displayed.
// A player can click on the nine cells to make a move.
// Every click will alternate between marking an X and O.
// Display whose turn it is (X or O).
// The cell cannot be played again once occupied with an X or O.
// Provide win logic and display a winning message.
// Provide logic for a cat’s game (tie), also displaying a message.
// Provide a Reset Game button that will clear the contents of the board.

//Pseudo code
//1) Define the required variables used to track the state of the game.
let board = [];
let turn
let winner
let tie
//2) Store cached element references.
const squareEls = document.querySelectorAll('.sqr');
const messageEl = document.querySelector('#message');

//3) Upon loading, the game state should be initialized, and a function should 
//   be called to render this game state.

//create a function called init and call it
const init = () => {
    console.log('you have called the init function')
}
init()

//set the board element to an array of emtpy strings
board.length = 9;

board.fill('');
// board = ['','X','X','O','','O','X','O',]
turn = 'X';
winner = false;
tie = false


//4) The state of the game should be rendered to the user.

const render = () => {
    updateBoard();
    updateMessage();
}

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

// render();
//5) Define the required constants.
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

//6) Handle a player clicking a square with a `handleClick` function.
// turn = 'X'

const handleClick = (event) => {
    if (event.target.className === 'sqr') {
        const squareIndex = event.target.id
        //exit if the square already has an input
        if (event.target.textContent != '') {
            console.log(`have exited square with index ${event.target.id} because it alredy contained an ${event.target.textContent}`)
            return
            //exit if someone has won
        } else if (winner) { 
            console.log(`we have a winner`)
            return 
        } else {
        //play
        console.log(`square index ${squareIndex} has been clicked!`)
        placePiece(squareIndex)
        console.log(`player ${turn} has marked index ${squareIndex}`)
        checkForWinner();
        console.log(`the current winner status is: `, winner)
        //check for tie
        checkForTie()
        console.log('we have checked for a tie after the player has played')
        //switch player
        switchPlayerTurn()
        //render the board game
        // render()
        }
    }
}
document.querySelector('section').addEventListener('click', handleClick);

const placePiece = (index) => {
    board[index] = turn;
    render();
}

function checkForWinner() {
    winningCombos.forEach((combo) => {
        if (board[combo[0]] === board[combo[1]] && board[combo[1]] === board[combo[2]] && board[combo[0]] != '') {
            winner = true
            console.log('there is a winner');
            return
        }
    })
}


const checkForTie = () =>{
    if (winner){
        console.log('while checking for a tie, we realised that there is a winner');
        return
    } else if (board.includes('')){
        console.log('while checking for a tie, we realised there are still empty cells on the board');
        return
    } else {
        console.log('the game is a tie');
        tie =true
    }
}

function switchPlayerTurn (){
    if (winner){
        console.log('at the switchPlayTurnFunction, we saw that there is a winner')
        return
    } else if (turn === 'X'){
        turn = 'O';
        console.log(`Player turn has been switched to ${turn}`)
    } else {
        turn = 'X';
        console.log(`Player turn has been switched to ${turn}`)
    }
}

//7) Create Reset functionality.


/*-------------------------------- Constants --------------------------------*/



/*---------------------------- Variables (state) ----------------------------*/



/*------------------------ Cached Element References ------------------------*/



/*-------------------------------- Functions --------------------------------*/



/*----------------------------- Event Listeners -----------------------------*/