const btn_white = document.querySelector(".js-scroll-to-white");
const btn_red = document.querySelector(".js-scroll-to-red");
const btn_rose = document.querySelector(".js-scroll-to-rose");
const btn_sparkling = document.querySelector(".js-scroll-to-sparkling");
const btn_dessert = document.querySelector(".js-scroll-to-dessert");

const whiteSection = document.querySelector(".wine-box-white");
const redSection = document.querySelector(".wine-box-red");
const roseSection = document.querySelector(".wine-box-rose");
const sparklingSection = document.querySelector(".wine-box-sparkling");
const dessertSection = document.querySelector(".wine-box-dessert");

btn_white.addEventListener("click", () => {
    document.documentElement.scrollTo({
        top: whiteSection.offsetTop-100,
        behavior: "smooth",
    })
});

btn_red.addEventListener("click", () => {
    document.documentElement.scrollTo({
        top: redSection.offsetTop - 100,
        behavior: "smooth",
    })
})

btn_rose.addEventListener("click", () => {
    document.documentElement.scrollTo({
        top: roseSection.offsetTop - 100,
        behavior: "smooth",
    })
})

btn_sparkling.addEventListener("click", () => {
    document.documentElement.scrollTo({
        top: sparklingSection.offsetTop - 100,
        behavior: "smooth",
    })
})

btn_dessert.addEventListener("click", () => {
    document.documentElement.scrollTo({
        top: dessertSection.offsetTop - 100,
        behavior: "smooth",
    })
})

