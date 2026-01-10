let add = (a, b) => {
    return a + b;
}
let subtract = (a, b) => {
    return a - b;
}
let multiply = (a, b) => {
    return a * b;
}
let divide = (a, b) => {
    if(b == 0){
        return "Math Error"
    }
    return Math.round(a/b * 100000)/100000;
}
function operate(num1, num2, operator){

    if(operator === '+'){
        return add(num1, num2);
    }
    if(operator === '-'){
        return subtract(num1, num2);
    }
    if(operator === '*'){
        return multiply(num1, num2);
    }
    if(operator === '/'){
        return divide(num1, num2);
    }
}

let number1 = '';
let number2 = '';
let operator = '';
let display = document.querySelector(".display");
let buttons = Array.from(document.querySelectorAll("button"));
for(const button of buttons){
    button.addEventListener("click", () => {


        if(button.textContent === '='){
            if(number1 == '' || operator == '' || number2 == ''){
                display.textContent = "Error";
                number1 = '';
                number2 = '';
                operator = '';
            }
            else{
                display.textContent = `${operate(+number1, +number2, operator)}`;
                number1 = '';
                number2 = '';
                operator = '';
            }

        }
        else{

            if(button.textContent === '+' || button.textContent === '-' || button.textContent === '*' || button.textContent == '/'){
                if(number2 != ''){
                    number1 = `${operate(+number1, +number2, operator)}`;
                    operator = button.textContent;
                    number2 = '';
                }
                else if(number1 != ''){
                   operator = button.textContent[0]; 
                }
            }
            else if(button.textContent == 'AC'){
                number1 = '';
                number2 = '';
                operator = '';
                display.textContent = '';
            }
            else if(button.textContent == "C"){
                if(number2 != ''){
                    number2 = number2.slice(0, -1);
                }
                else if(operator != ''){
                    operator = operator.slice(0,-1);
                }
                else if(number1 != ''){
                    number1 = number1.slice(0,-1);
                }
            }
            else if(button.textContent == '+/-'){
                if(operator === ''){
                    if(number1 !== ''){
                        number1 = String(-number1);
                    }
                } 
                else {
                    if(number2 !== ''){
                        number2 = String(-number2);
                    }
                }

            }
            else if(button.textContent == '.'){
                if(operator == ''){
                    if(!number1.includes(".") && number1 != ''){
                        number1 += '.'
                    }
                }
                else{
                    if(!number2.includes(".") && number2 != ''){
                        number2 += '.'
                    }
                }
            }
            else{
                if(operator === ''){
                    number1 += button.textContent;
                }
                else{
                    number2 += button.textContent;
                }
            }
            display.textContent = `${number1} ${operator} ${number2}`;
        }
    })
}


