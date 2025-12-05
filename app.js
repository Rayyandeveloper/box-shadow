let horizontal = document.querySelector(".container .Horizontal input")
let vertical = document.querySelector(".container .Vertical input")
let blur = document.querySelector(".container .Blur input")
let spread = document.querySelector(".container .Spread input")
let outputBox = document.querySelector(".container .output-box")
let boxColor = document.querySelector(".container .box-color-input")
let boxShadowColor = document.querySelector(".container .shadow-color-input")
let shadowCode = document.querySelector(".container .code-box p")

let generateShadow=()=>{
    let h = horizontal.value,
        v = vertical.value,
        b = blur.value,
        s = spread.value;
        
    let shadow = `${h}px ${v}px ${b}px ${s}px ${boxShadowColor.value}`
    outputBox.style.boxShadow = shadow;
    shadowCode.innerHTML = `Box Shadow ${shadow}`;
    outputBox.style.backgroundColor = boxColor.value;
    console.log(shadow);
}
console.log(shadow);
