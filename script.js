let icMenu = document.getElementById("icMenu");
let icX = document.getElementById("icX")
let side = document.getElementById("side")

icMenu.addEventListener("click",() => {
    side.classList.remove("hiddenshow");
});

icX.addEventListener("click", () => {
    side.classList.add("hiddenshow");
});