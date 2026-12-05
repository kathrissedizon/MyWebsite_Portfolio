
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

    // PHOTO SWIPE
    let photos = document.querySelectorAll(".slider img");
    let current = 0;
    let startX = 0;

    const slider = document.querySelector(".slider");

    slider.addEventListener("touchstart", function(e) {
        startX = e.touches[0].clientX;
    });

    slider.addEventListener("touchend", function(e) {
        let endX = e.changedTouches[0].clientX;

        if (startX > endX) {
            current++;
        } else {
            current--;
        }

        if (current >= photos.length) current = 0;
        if (current < 0) current = photos.length - 1;

        photos.forEach(photo => photo.classList.remove("active"));
        photos[current].classList.add("active");
    });

});
