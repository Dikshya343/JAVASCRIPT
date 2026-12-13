/*create a game where you start with any random game num.ask user to keep
guessing the game num until the user enters correct value*/

let gameNum = 25;
let userNum = prompt("guess any number");
while(userNum != gameNum){
    userNum =prompt("you entered wrong nunber , guess again"); 

}

console.log("congratulations! you entered the right mnum");

