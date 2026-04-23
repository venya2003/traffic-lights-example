let greenelement = document.getElementById("green");
let orangeelement = document.getElementById("orange");
let redelement = document.getElementById("red");

function greenfunc(){
   greenelement.style.backgroundColor = "green";
   orangeelement.style.backgroundColor = "";
   redelement.style.backgroundColor = "";
}

function orangefunc(){
   orangeelement.style.backgroundColor = "orange";
   greenelement.style.backgroundColor = "";
    redelement.style.backgroundColor = "";
}

function redfunc(){
   redelement.style.backgroundColor = "red";
    greenelement.style.backgroundColor = "";
   orangeelement.style.backgroundColor = "";
}

function resetfunc(){
    redelement.style.backgroundColor = "";
    greenelement.style.backgroundColor = "";
   orangeelement.style.backgroundColor = "";
}