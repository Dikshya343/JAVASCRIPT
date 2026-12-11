for (let i = 1; i <5; i++){
    console.log("hello world" ,i);
}

console.log("for loop is ended");


// calculate  sum of 1 to 5


let sum = 0;
for(let i = 1 ; i <= 5; i++){
    sum = sum+i;

}
 console.log("sum of 1 to 5 is ",sum);

console.log("sum is ended");


// print i to 5 times

for (let i = 1; i <= 5; i++){
    console.log("i =", i);
}
console.log("print i to 5 times is enfded");


//using var

for(var i = 1; i< 5; i++){
    console.log("i =",i)
}
console.log(i); // i is accessible outside the loop because var is function-scoped