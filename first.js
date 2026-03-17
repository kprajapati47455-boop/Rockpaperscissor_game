let userscore = 0;
let compscore = 0;
const choices = document.querySelectorAll(".rock-img, .paper-img, .sciesser-img");
const getcompchoise = () => {
    //rock,paper scissers
    const option = ["rock", "paper", "scisser",];
    const randidx = Math.floor(Math.random() * 3);
    return option[randidx];
}

const usersScorepara=document.querySelector("#user-score");
const compsScorepara=document.querySelector("#comp-score");
const msg = document.querySelector(".p-msg");
const showwinner = (userwin, userchoise, compchoise) => {
    if (userwin) {
        userscore++;
        usersScorepara.innerText=userscore;
         
        msg.innerText = `You wins ! ${userchoise} beats ${compchoise}`;
        msg.style.backgroundColor = "green";
    }
    else {
        compscore++;
        compsScorepara.innerText=compscore;
        
        msg.innerText = `you loss! ${compchoise} beats ${userchoise}`;
        msg.style.backgroundColor = "red";
    }

}
const Drawgame = () => {
   
    msg.innerText = "game was draw,play again";
    msg.style.backgroundColor = "black"
}

const playgame = (userchoise) => {
     
    //genrate computer choise
    const compchoise = getcompchoise();
     

    if (userchoise === compchoise) {
        //draw game
        Drawgame();

    }
    else {
        let userwin = true;
        if (userchoise === "rock") {
            //scisser,paper
            userwin = compchoise === "paper" ? false : true;
        }
        else if (userchoise === "paper") {
            //rock,scisser
            userwin = compchoise === "scissors" ? false : true;
        } else {
            //rock,paper
            compchoise === "rock" ? false : true;
        }
        showwinner(userwin,userchoise,compchoise);
    }

}
choices.forEach((choise) => {

    choise.addEventListener("click", () => {
        const userchoise = choise.id;
        playgame(userchoise);
    })

});