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

function activePoing() {
    customCompte.style.backgroundImage = 'url("images/poind.jpg")';
    customCompte.style.backgroundSize = "cover";
    customCompte.style.backgroundPosition = "center";
    
   
    
}

profil1.addEventListener("click", activePoing);




function activePoing2() {
    customCompte.style.backgroundImage = 'url("images/poindbleu.jpg")';
    customCompte.style.backgroundSize = "cover";
    customCompte.style.backgroundPosition = "center";
    
   
    
}

profil2.addEventListener("click", activePoing2);




