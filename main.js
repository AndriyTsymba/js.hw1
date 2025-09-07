let age = +prompt("Введіть свій вік:");

if (age < 18) {
    alert("Доступ заборонено");
} else if (age >= 18 && age <= 60) {
    alert("Доступ дозволено");
} else if (age > 60) {
    alert("Рекомендується відпочинок");
} else {
    alert("Некоректне значення");
}


let num1 = +prompt("Введіть перше число:");
let operator = prompt("Введіть операцію (+, -, *, /):");
let num2 = +prompt("Введіть друге число:");

let result;

switch (operator) {
    case '+':
        result = num1 + num2;
        break;
    case '-':
        result = num1 - num2;
        break;
    case '*':
        result = num1 * num2;
        break;
    case '/':
        if (num2 !== 0) {
            result = num1 / num2;
        } else {
            result = "Ділення на нуль неможливе";
        }
        break;
    default:
        result = "Невідома операція";
}

alert("Результат: " + result);


for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum += i;
}
console.log("Сума чисел від 1 до 100:", sum);


while (true) {
    let input = prompt("Введіть щось (або 'stop' для завершення):");
    if (input.toLowerCase() === "stop") {
        break;
    }
}
alert("Цикл зупинено");


function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
console.log("7 просте?", isPrime(7));  
console.log("8 просте?", isPrime(8));  


function reverseString(str) {
    return str.split('').reverse().join('');
}

console.log(reverseString("JavaScript")); 

function getFactorial(n) {
    if (n < 0) return null;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

console.log("Факторіал 5:", getFactorial(5)); 


let secretNumber = Math.floor(Math.random() * 100) + 1;
let guess;

do {
    guess = +prompt("Вгадай число від 1 до 100:");
    if (guess > secretNumber) {
        alert("Менше!");
    } else if (guess < secretNumber) {
        alert("Більше!");
    } else if (guess === secretNumber) {
        alert("Вітаємо! Ви вгадали число!");
    } else {
        alert("Будь ласка, введіть число!");
    }
} while (guess !== secretNumber);


