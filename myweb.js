console.log("JS linked");

document.addEventListener("DOMContentLoaded", function () {
    const topbar = document.querySelector(".topbar");
    const menu = document.querySelector(".menu");

    // gumawa ng burger button
    const burger = document.createElement("button");
    burger.className = "burger";
    burger.innerHTML = "<span></span><span></span><span></span><span></span>";
    topbar.insertBefore(burger, menu);

    // buksan o isara kapag pinindot
    burger.onclick = function () {
        menu.classList.toggle("open");
        burger.classList.toggle("active");
    };
});