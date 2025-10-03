const textbox = document.getElementById('textbox');
const toFarenheit = document.getElementById('c_to_f');
const toCelsius = document.getElementById('f_to_c');
const result = document.getElementById('result');
let temp;

function convert(){
    if (toFarenheit.checked){
        temp = parseFloat(textbox.value) * 9/5 + 32;
        result.textContent = temp.toFixed(1) + "°F";
    }
    else if (toCelsius.checked){
        temp = (parseFloat(textbox.value) - 32) * 5/9;
        result.textContent = temp.toFixed(1) + "°C"; //use alt + 0176 on notepad to get the degree symbol
    }
    
}