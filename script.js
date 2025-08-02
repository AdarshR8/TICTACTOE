let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let newGamebtn=document.querySelector("#new-btn");
let messageContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turno=true;
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];


boxes.forEach((box)=>{
    box.addEventListener("click",()=>
    {
        console.log("button was pressed");
        if(turno)
        {
            box.innerText="O";
            turno = false;
        }
        else{
            box.innerText="X";
            turno = true;
        }
        box.disabled=true;//so that the x does not changes to o after reclicking
        
       checkWinner();
    });
});


const disabledBoxes=()=>
{
    for(let box of boxes)
    {
        box.disabled=true;
    }
};


const showWinner=(winner)=>
{
    msg.innerText=`congratulations the winner is ${winner}`;
    messageContainer.classList.remove("hide");
}


const checkWinner =()=>
{
    for(let pattern of winPatterns){
            let pos1val=boxes[pattern[0]].innerText;
            let pos2val= boxes[pattern[1]].innerText;
            let pos3val= boxes[pattern[2]].innerText;

            if(pos1val!=""&&pos2val!=""&&pos3val!="")
            {
                if(pos1val==pos2val&&pos2val==pos3val){
                    console.log("winner",pos1val);
                    disabledBoxes();
                    showWinner(pos1val);
                   
                }
            }
    }
};

const resetGame=()=>
{
    turno=true;
    enableBoxes();
    messageContainer.classList.add("hide");
    

};
   const enableBoxes=()=>
{
    for(let box of boxes)
    {
        box.disabled=false;
        box.innerText="";
    }
};
newGamebtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);
