const colors = [
    "black",
    "brown",
    "red",
    "orange",
    "yellow",
    "green",
    "blue",
    "violet",
    "grey",
    "white"
];

function updateBands() {

    let b1 = document.getElementById("band1").value;
    let b2 = document.getElementById("band2").value;
    let mode = document.getElementById("mode").value;
    let m = document.getElementById("multiplier");
    let mIndex = m.selectedIndex;

document.getElementById("color1").style.backgroundColor = colors[b1];
document.getElementById("color2").style.backgroundColor = colors[b2];

if(mode === "5"){

    let b3 = document.getElementById("band3").value;

    document.getElementById("color3digit").style.display = "block";
    document.getElementById("color3digit").style.backgroundColor = colors[b3];
}
else{

    document.getElementById("color3digit").style.display = "none";
}

document.getElementById("color3").style.backgroundColor = colors[mIndex];
    let tol = document.getElementById("tolerance").value;
    let tolSelect = document.getElementById("tolerance");

const tolText = tolSelect.options[tolSelect.selectedIndex].text.toLowerCase();

tolSelect.style.backgroundColor =
    tolText.includes("gold") ? "#FFD700" :
    tolText.includes("silver") ? "#C0C0C0" :
    "";
    if (tol === "±10%") {
        document.getElementById("color4").style.backgroundColor = "#C0C0C0";
    } else {
        document.getElementById("color4").style.backgroundColor = "#FFD700";
    }
    calculate();
}


function calculate() {

    let b1 = document.getElementById("band1").value;
    let b2 = document.getElementById("band2").value;
    let mult = document.getElementById("multiplier").value;

let mode = document.getElementById("mode").value;

let resistance;

if(mode === "5"){

    let b3 = document.getElementById("band3").value;

    resistance =
        Number(b1 + b2 + b3) * Number(mult);
}
else{

    resistance =
        Number(b1 + b2) * Number(mult);
}
    let display;

    if (resistance >= 1000000) {
display = (resistance / 1000000).toFixed(2) + " MΩ";    }
    else if (resistance >= 1000) {
display = (resistance / 1000).toFixed(2) + " kΩ";    }
    else {
        display = resistance + " Ω";
    }

    let tol = document.getElementById("tolerance").value;

    document.getElementById("result").innerText =
        "Resistance: " + display + " " + tol;
}

updateBands();

function copyResult(){

    let text = document.getElementById("result").innerText;

    navigator.clipboard.writeText(text);

    document.getElementById("copyBtn").innerText =
        "✅ Copied!";

    setTimeout(() => {
        document.getElementById("copyBtn").innerText =
            "📋 Copy Result";
    }, 2000);
}
function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");

    let btn = document.getElementById("darkBtn");

    if(document.body.classList.contains("dark-mode")){
        btn.innerText = "☀️ Light Mode";
    }
    else{
        btn.innerText = "🌙 Dark Mode";
    }
}
document.querySelectorAll("select").forEach(select => {

    select.addEventListener("change", function(){

        const selectedText =
            this.options[this.selectedIndex].text.toLowerCase();

this.style.backgroundColor =
                                     selectedText.includes("gold") ? "#FFD700" :
                                     selectedText.includes("silver") ? "#C0C0C0" :
                                     selectedText.includes("black") ? "black" :                                     selectedText.includes("brown") ? "brown" :
                                     selectedText.includes("red") ? "red" :
                                     selectedText.includes("orange") ? "orange" :
                                     selectedText.includes("yellow") ? "yellow" :
                                     selectedText.includes("green") ? "green" :
                                     selectedText.includes("blue") ? "blue" :
                                     selectedText.includes("violet") ? "violet" :
                                     selectedText.includes("grey") ? "grey" :
                                     selectedText.includes("white") ? "white" :
                                     "#ffffff";

this.style.color =
    selectedText.includes("black") ||
    selectedText.includes("brown") ||
    selectedText.includes("blue") ||
    selectedText.includes("violet")
    ? "white"
    : "black";    });

});
function resetCalculator(){

document.getElementById("band1").selectedIndex = 0;
document.getElementById("band2").selectedIndex = 0;
document.getElementById("band3").selectedIndex = 0;
document.getElementById("multiplier").selectedIndex = 0;
document.getElementById("tolerance").selectedIndex = 0;
document.getElementById("mode").selectedIndex = 0;
document.querySelectorAll("select").forEach(select => {
    select.style.backgroundColor = "";
    select.style.color = "";
});
updateBands();
}
function changeMode(){

    let mode = document.getElementById("mode").value;

    if(mode === "5"){
        document.getElementById("band3Container").style.display = "block";
    }
    else{
        document.getElementById("band3Container").style.display = "none";
    }

changeMode();
updateBands();
}