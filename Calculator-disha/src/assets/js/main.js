import { display, clearBtn, changeBtn, porcentageBtn, divisorBtn, multipleBtn, substractionBtn, additionBtn, equalBtn, commaBtn } from "./consts.js"; 

import { comprobation } from "./functions.js";

// Checking that there is only one comma in each number
let commaBand = false;

clearBtn.addEventListener("click",()=>{
  display.value="";  
  commaBand = false;
}) 

changeBtn.addEventListener("click",()=>{
  let content = display.value;
  let size = content.length;
  let lastElement = content[size-1];  
  if(content === "") display.value = "-0";
  else if(comprobation() && lastElement !== "."){
    let number = eval(content); 
    number = number *- 1;
    let wordStr = number.toString(); 
    display.value = wordStr;
  }  
  
})

porcentageBtn.addEventListener("click",()=>{
  let content = display.value;
  let size = content.length;
  let lastElement = content[size-1];
  if(comprobation() && lastElement !== "." && content !== "" && content !== "0") {
    let number = eval(content);
    display.value = number / 100;
  } 
})
divisorBtn.addEventListener("click",()=>{
  if(comprobation() && display.value != ""){ 
    display.value += "/";
    commaBand = false;
  }
})

multipleBtn.addEventListener("click",()=>{
  if(comprobation() && display.value != ""){
    display.value += "*";
    commaBand = false;
  } 
})

substractionBtn.addEventListener("click",()=>{
  if(comprobation()){
    display.value += "-";
    commaBand = false;
  }
})

additionBtn.addEventListener("click",()=>{
  if(comprobation() && display.value != ""){
    display.value += "+"; 
    commaBand = false;
  }
})

equalBtn.addEventListener("click", () => {
  if (!display.value) return;
  try {
    const result = eval(display.value);
    if (result === undefined || Number.isNaN(result)) return;
    display.value = result;
  } catch {
    display.value = "";
  }
});

// Handle number buttons (data-value attributes in HTML)
document.querySelectorAll(".btns button[data-value]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.getAttribute("data-value");
    if (value == null) return;
    if (display.value === "0" && value === "0") return;
    if (display.value === "0" && value !== ".") {
      display.value = value;
    } else {
      display.value += value;
    }
  });
});

commaBtn.addEventListener("click",()=>{
  let size = display.value.length;
  let lastElement = display.value[size-1];
  if(comprobation() && (lastElement !== ".") && !commaBand){
    if(display.value === "") display.value += "0"; 
    display.value += ".";
    commaBand = true; 
  }
})
