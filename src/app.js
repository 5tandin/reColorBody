import {getRandomColor} from "./utils.js"

export default function initApp() {
  const bodyBlock = document.querySelector("body")
  const buttonBlock = document.createElement("button")
  buttonBlock.className = "button"
  buttonBlock.textContent = "Изменить цвет страницы"
  bodyBlock.append(buttonBlock)
  
  buttonBlock.addEventListener("click", event => {
    bodyBlock.style.backgroundColor = getRandomColor()
  })
}