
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

}); // ITO ANG KULANG MO


// CREDENTIALS SLIDER
function slideCredentials(direction) {

    const slider = document.getElementById("credentialsSlider");
    const card = slider.querySelector(".credential-card");

    const gap = 25;
    const scrollAmount = card.offsetWidth + gap;

    slider.scrollBy({
        left: direction * scrollAmount,
        behavior: "smooth"
    });

}

// slow reveal

document.addEventListener("DOMContentLoaded", () => {
  // lahat ng gusto mong may effect
  const targets = document.querySelectorAll(
    ".about-heading, .about-intro-card, .about-card, " +
    ".credentials-heading, .slider-container, " +
    ".contact-container h1, .contact-container p, .contact-buttons a"
  );

  targets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target); // isang beses lang mag-play
        }
      });
    },
    { threshold: 0.2 }
  );

  targets.forEach((el) => observer.observe(el));
});