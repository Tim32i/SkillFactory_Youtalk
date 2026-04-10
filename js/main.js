const menuList = document.querySelector(".header__menu-and-button")
const burgerIcon = document.querySelector(".header__inner__burger-icon")
burgerIcon.addEventListener("click", () => {
    menuList.classList.toggle("header__menu-and-button_open")
})