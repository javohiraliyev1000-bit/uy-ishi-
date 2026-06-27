const input = document.getElementById("inputNumber");
const sendBtn = document.getElementById("sendBtn");

const result = document.getElementById("result");

const plus = document.getElementById("plus");
const minus = document.getElementById("minus");

const colorBtn = document.getElementById("color");
const colors = document.getElementById("colors");

let son = 0;

sendBtn.addEventListener("click", () => {

    if(input.value === ""){
        alert("Son kiriting!");
        return;
    }

    son = Number(input.value);

    result.innerText = son.toLocaleString("de-DE");

    input.value = "";
});



plus.addEventListener("click",()=>{

    son++;

    result.innerText = son.toLocaleString("de-DE");

});



minus.addEventListener("click",()=>{

    son--;

    result.innerText = son.toLocaleString("de-DE");

});



colorBtn.addEventListener("click",()=>{

    if(colors.style.display=="flex"){
        colors.style.display="none";
    }else{
        colors.style.display="flex";
    }

});



function changeColor(rang){

    result.style.color = rang;

    colors.style.display="none";

}