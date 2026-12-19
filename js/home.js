
document.addEventListener("DOMContentLoaded", () => {

    // Get the featured cars container
    const node = document.getElementById("featured-cars");

    // Display the first four vehicles
    if (node) {
        node.innerHTML = cars
            .slice(0, 4)
            .map(carCard)
            .join("");
    }

});



// AUTOWORLD LOADING SYSTEM

const loader = document.getElementById("auto-loader");
const percentage = document.getElementById("load-percent");
const progress = document.getElementById("progress-bar");

let count = 0;
let pageLoaded = false;

window.addEventListener("load", function () {
    pageLoaded = true;
});

const loading = setInterval(function () {

    if (count < 90) {
        count++;
    }
    else if (pageLoaded && count < 100) {
        count++;
    }

    percentage.textContent = count + "%";
    progress.style.width = count + "%";

    if (count >= 100 && pageLoaded) {

        clearInterval(loading);

        setTimeout(function () {
            loader.classList.add("hide");
        }, 100);

    }

}, 20);


