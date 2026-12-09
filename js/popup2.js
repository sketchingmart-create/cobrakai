const logoCompte = document.querySelector(".logo-compte");
const popup2 = document.querySelector(".popup2");

function spawnPopup() {
    console.log("c'est cliquer");
    popup2.style.display = "flex";
    
}

logoCompte.addEventListener("click", spawnPopup);

function closePopup() {
    popup2.style.display = "none";

    
}

popup2.addEventListener("click", closePopup)