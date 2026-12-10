/* wap which can give grade to student according to their scores
.80-100,A
.70-89,B
.60-69,C
.50-59,D
.0-49,F */

let score = Number(prompt("enter your score"));
console.log(score);
if(score >= 80 && score <= 100){
    console.log("A");
}
else if(score >= 70 && score <= 79){
    console.log("B");
}
else if(score >= 60 && score <= 69){
    console.log("C");
}
else if(score >= 50 && score <= 59){
    console.log("D");
}
else  if (score >= 0 && score <= 49){
    console.log("F");
}
