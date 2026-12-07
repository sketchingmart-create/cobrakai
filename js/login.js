const button = document.querySelector(".button-off");
const inputs = document.querySelectorAll(".input");

button.addEventListener("click", () => {
    inputs.forEach((input) => {
        input.style.border="2px solid green";
        input.style.backgroundColor="white";
        input.style.color="black";

    });



});
    