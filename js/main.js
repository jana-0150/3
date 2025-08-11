

let btn = document.querySelectorAll("button");
let body = document.body
let item = document.querySelectorAll(".item");
let item_p = document.querySelector(".item_p");



function toggle() {
    if (item_p.style.display == "none") {
        item_p.style.display = "block"
    } else {
        item_p.style.display = "none"
    }
}
btn[0].addEventListener("click", toggle);

