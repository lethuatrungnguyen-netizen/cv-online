document.addEventListener("DOMContentLoaded", function() {
    const container = document.querySelector(".container");
    container.style.opacity = "0";
    container.style.transition = "0.8s ease";

    setTimeout(function() {
        container.style.opacity = "1";
    }, 200);
});