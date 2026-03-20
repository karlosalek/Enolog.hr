const btn = document.querySelector(".js-scroll-to-top");
btn.addEventListener("click", () => {
    document.documentElement.scrollTo({
        top: 0,
        behavior: "smooth",
    })
})