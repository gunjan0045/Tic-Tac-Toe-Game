let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newbtn = document.querySelector("#new-btn");
let messageContainer = document.querySelector(".msg-container");
let message = document.querySelector("#msg");

let turnO = true;// if true then show o else x

const winsPattern =[
    [0,1,2],
    [0,4,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
    
];


const resetGame = () =>{
    turnO=true;
    enableBoxes();
    messageContainer.classList.add("hide");
}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turnO){
             box.innerText="O";
             turnO=false;
        }else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled = true;

        checkWinner();
    });
});

const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};

const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

const showWinner =(winner)=>{
    message.innerText=`congratulation, winner is ${winner} `;
    messageContainer.classList.remove("hide");
    disableBoxes();

};

const checkWinner = ()=>{
      for(let pattern of winsPattern){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 !="" && pos2 !="" && pos3 !=""){
            if(pos1 === pos2 && pos2 === pos3){
                console.log("Winner Found", pos1);
                showWinner(pos1);
            }
        }
      }
}

newbtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);