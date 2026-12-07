const popup = document.querySelector(".popup");

if (popup) {
    setTimeout (() =>  {
     popup.style.display="flex";

    }, 1000);

    popup.addEventListener("click",() => {
        popup.style.display="none";

    });
    
   

    
}



