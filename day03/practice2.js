/* promt the user to enter their full name.generate
a username for them  based  on the input .
start username with @,followed by their full name
and ending with the fullname lenth */



let fullname = prompt("enter your full name:");
let username = `@*{fullname}  ${fullname.length}`;
console.log(username);