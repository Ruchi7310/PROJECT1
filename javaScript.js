let button=document.querySelectorAll(".b1");
let resetBtn=document.querySelector(".reset");
let newGame=document.querySelector(".newGame");
let msgContainer=document.querySelector(".msgContainer");
let msgc=document.querySelector(".hide");
let msg=document.querySelector("#msg");

turnO=true;
let count=0;

let arr=[[0,1,2],
         [0,3,6],
         [0,4,8],
         [1,4,7],
         [2,5,8],
         [2,4,6],
         [3,4,5],
         [6,7,8],
         
   ]
   const reset=()=>{
   
        turnO=true;
        enableBox();
        count=0;
        msgContainer.classList.add("hide");
    }

    



button.forEach((b1)=>{
    b1.addEventListener("click",()=>{
        if(turnO===true){
            b1.innerText="O";
            turnO=false;
        }else{
            b1.innerText="X";
            turnO=true;
        }
        b1.disabled=true;
       
        count++;
        
        let winner= checkWinner();
       
       
        if(count===9 && !winner){
            draw();
        }
        
                
    });
});
const draw=()=>{
        msg.innerText="Game was draw!";
        msgContainer.classList.remove("hide");
        disable();
    }


const enableBox=()=>{
    for(b of button){
        b.disabled=false;
        b.innerText="";
    }
}

const disable=()=>{
    for(let b of button){
        b.disabled=true;
    }
}
const showWinner=(winner)=>{
    msg.innerText=` Congratulations,Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disable();
    
}

const checkWinner=()=>{
    for(let pattern of arr){
        let pos1=button[pattern[0]].innerText;
        let pos2=button[pattern[1]].innerText;
        let pos3=button[pattern[2]].innerText;

        if(pos1!=""&&pos2!=""&&pos3!=""){
            if(pos1===pos2&&pos2===pos3){
                console.log("winner",pos1);
                showWinner(pos1);
                return true;

                
            }
            }
        }
    }

    


resetBtn.addEventListener("click",reset);
newGame.addEventListener("click",reset);