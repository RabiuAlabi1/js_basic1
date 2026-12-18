const printMe = (age) => {
    if(age >= 18){
        return "U're an adult"
    }
    else{
        return "U're underage"
    }
}
console.log(printMe(30))

let square = (num) => {
    return num * num;
}
console.log(square(9))
console.log(square(6))
console.log(square(3))

const calculateAverage = (scores) => {
    let total = 0;
    for(let score of scores){
        total += score;
    }
    return total / scores.length;
}

let student = [70, 80, 90, 60, 100]
console.log(calculateAverage(student))

const mult = (a,b) => (a * b);
console.log(mult(4,3))

function outer(a,b){
    console.log(a + b)
    function inner(x,y){
        console.log(x + y)
    }
    inner(5,6)
}
outer(3,2)

function cal(){
    function add(a,b){
        return a + b;
    }
    let ret = add(9,6)
    console.log(ret);
}
cal()

function studentRecord(){
    let name = "Rabiu";
    let Password = 1234;
    function checkRecord(){
        if(name === "Rabiu" && Password === 1234){
            return "Login successfully"
        }else{
            return "incorrect login details"
        }
    }
    console.log(checkRecord())
}
studentRecord()

var x = 30;
const y = 40;
let z = 50;
function doSomething() {
    console.log(x,y,z)
} 
doSomething()



