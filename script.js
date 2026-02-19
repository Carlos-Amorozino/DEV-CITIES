const backButton = document.querySelector(`.back-arrow`)
const nextButton = document.querySelector(`.next-arrow`)

const main = document.querySelector(`main`)
const list = document.querySelector(`.list`)
const thumb = document.querySelector(`.thumb`)

function moveItens(type) {

    const listItems = document.querySelectorAll(`.list-item`)
    const thumbItems = document.querySelectorAll(`.thumb-item`)

    if (type == `next`) {
        list.appendChild(listItems[0])
        thumb.appendChild(thumbItems[0])

        main.classList.add(`next`)
    } else {
        list.prepend(listItems[listItems.length - 1])
        thumb.prepend(thumbItems[listItems.length - 1])

        main.classList.add(`back`)
    }

    setTimeout(() => {
        main.classList.remove(`next`)
        main.classList.remove(`back`)
    }, 1000)

}

backButton.onclick = () => moveItens(`back`)
nextButton.onclick = () => moveItens(`next`)