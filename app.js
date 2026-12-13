//access HTML elements
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;//selecting first player

//2d array
//wining patters
const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5],
    [6,7,8]
];
//for reset game function
const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

//adding click event to all boxes
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnO){//playerO
            box.innerText ="O";
            box.classList.add("playerO");
            turnO = false;
        }else{//playerX
            box.innerText = "X";
            box.classList.add("playerX");
            turnO = true;
        }
        box.disabled=true;


        checkWinner();
    });
});
//disable all boxes
const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}
//enable all boxes
const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText= "";

        box.classList.remove("playerO");
        box.classList.remove("playerX");
    }
}

//displaying the winner
const showWinner = (winner) => {
    msg.innerText = `!!Congratulations!!, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

//displaying a draw massege
const showDraw = () => {
    msg.innerText = "Draw Match";
    msgContainer.classList.remove("hide");
    disableBoxes();
};
//check winner
const checkWinner = () => {
    for(let pattern of winPatterns){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;


        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val == pos3Val ){
                showWinner(pos1Val);
            }
        }
    }

    //match Draw condition
    let isDraw = true;

    for(let box of boxes) {
        if(box.innerText === "") {
            isDraw = false;
            break;
        }
    }

    if(isDraw) {
        showDraw();
    }
};
   
//events lisetner for button
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);