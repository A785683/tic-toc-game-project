const welcomepages = document.querySelector(".welcomepage");
let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".resetbtn");
let newbtn = document.querySelector (".newbtn");
let win = document.querySelector(".win");
let msgcantainer = document.querySelector(".msgcantainer");
const player1Input = document.querySelector('.name1 input');
const player2Input = document.querySelector('.name2 input');
const startBtn = document.querySelector('.startbtn');
const front = document.querySelector('.front');
const background = document.querySelector('.background');
const homepage = document.querySelector(".homepage");



 // Make sure this matches your HTML
let turn0 = true//true and flase value 
function checkbtn() {
    if (player1Input.value.trim() !== "" && player2Input.value.trim() !== "") {
        // Hide front, show background
        front.style.display = "none";
        background.classList.remove("page");
    } else {
        alert("Please enter player names");

    }
}
homepage.addEventListener("click", () => {
    background.classList.add("page");   // Hide background
    front.style.display = "flex";       // Show front (use flex to match your CSS)
});
 

const winpattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [2,4,7],
    [3,5,8],
    [0,4,8],
    [2,4,6],
];


boxes.forEach((box) => {
    box.addEventListener("click", () => {
        
        if(turn0)
        {
            box.innerText = "0";
            turn0 = false;//player x turn 
        }
        else {
            box.innerText = "x";
            turn0 = true;//player 0 turn 
        }
        box.disabled = true;
        checkWinner();
        
    });
});
 const resetgame = () => {
    turn0 = true ;
    enableboxes();
    msgcantainer.classList.add("hide");
 }
const disabledboxes = () => { 
    for (let box of boxes ){
       box.disabled = true;
    
    }
}
const enableboxes = () => {
    for ( let box of boxes ){
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (Winner) => {
    win.innerText = `congratulation, winner is ${Winner}`;
    msgcantainer.classList.remove("hide");
    disabledboxes();
}
const checkWinner = () => {
    for (let pattern of winpattern) {
        let post0val = boxes[pattern[0]].innerText;
        let post1val = boxes[pattern[1]].innerText;
        let post2val = boxes[pattern[2]].innerText;
        if (post0val !== "" && post1val !== "" && post2val !== "") {
            if (post0val === post1val && post1val === post2val) {
                console.log("Winner", post0val);
                showWinner(post0val);
                return; // Only show winner once
            }
        }
    }
}

newbtn.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);
startBtn.addEventListener("click", checkbtn);
