const logoCompte = document.querySelector(".logo-compte");
const popup2 = document.querySelector(".popup2");

function spawnPopup() {
    console.log("c'est cliquer");
    popup2.style.display = "flex";
    
}

logoCompte.addEventListener("click", spawnPopup);

function closePopup() {
    popup2.style.display = "flex";

    
}

popup2.addEventListener("click", closePopup)


const plus = document.querySelector("#plus");
const paletteCouleur = document.querySelector(".palette-profil")

function spawnPalette() {
    paletteCouleur.style.display = "flex";
    
}

plus.addEventListener("click", spawnPalette);

const customCompte = document.querySelector(".custom-compte");
const profil1 = document.querySelector(".profil1");
const profil2 = document.querySelector(".profil2");
const profil3 = document.querySelector(".profil3");
const profil4 = document.querySelector(".profil4");

function activePoing() {
    customCompte.style.backgroundImage = 'url("images/poind.jpg")';
    customCompte.style.backgroundSize = "cover";
    customCompte.style.backgroundPosition = "center";
    profil1.style.border = "2px solid black";
    profil3.style.border = "2px solid red";
    profil2.style.border = "2px solid red";
    profil4.style.border = "2px solid red";
    
   
    
}

profil1.addEventListener("click", activePoing);




function activePoing2() {
    customCompte.style.backgroundImage = 'url("images/poindbleu.jpg")';
    customCompte.style.backgroundSize = "cover";
    customCompte.style.backgroundPosition = "center";
    profil3.style.border = "2px solid red";
    profil2.style.border = "2px solid black";
    profil1.style.border = "2px solid red";
    profil4.style.border = "2px solid red";
    
   
    
}

profil2.addEventListener("click", activePoing2);




function activePoing3() {
    customCompte.style.backgroundImage = 'url("images/poindorange.jpg")';
    customCompte.style.backgroundSize = "cover";
    customCompte.style.backgroundPosition = "center";
    profil3.style.border= "2px solid black";
    profil2.style.border = "2px solid red";
    profil1.style.border = "2px solid red";
    profil4.style.border = "2px solid red";
   
    
}

profil3.addEventListener("click", activePoing3);



function activePoing4() {
    customCompte.style.backgroundImage = 'url("images/poindrouge.jpg")';
    customCompte.style.backgroundSize = "cover";
    customCompte.style.backgroundPosition = "center";
    profil3.style.border= "2px solid red";
    profil2.style.border = "2px solid red";
    profil1.style.border = "2px solid red";
    profil4.style.border = "2px solid black";
   
    
}

profil4.addEventListener("click", activePoing4);


