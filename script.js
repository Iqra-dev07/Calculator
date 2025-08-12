let display = document.getElementById("input");

function appendvalue(value){
    display.value += value;
}

function clearvalue(){
    display.value = "";
}

function clearlast(){
    display.value = display.value.slice(0, -1);
}

function calculatevalue(){
    display.value = eval(display.value);
}
