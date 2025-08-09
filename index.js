let counter = 0
const h1 = document.querySelector("h1")
const span = document.querySelector("span")
span.textContent = counter

document.querySelector("button").addEventListener("click", () => {
    h1.textContent = "Updated Title"
    span.textContent = ++counter
})
