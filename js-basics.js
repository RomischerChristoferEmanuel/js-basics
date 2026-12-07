var x = 5;
let y = 10;
const z = x + y;
x = 105;
y = 110;
//z=44;
console.log(x + y + z);

//STRING
const name = "Alice";
const greeting = "Hello, " + name + "!";
console.log(greeting);
const Y = 30;
console.log(Y);

const CONST = 100;
console.log(CONST);

//SCOPE
{
    console.log(y);
    const localVar = "I am local";
    var globalVar = "I am global";
    console.log(localVar);
}
console.log(globalVar);
