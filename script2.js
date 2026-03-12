let title = document.getElementById('title')
let text = document.querySelector('div p.text')

title.textContent = 'Mon super site web !'
text.style.color = 'green'
text.style.fontSize = '24px'

let header = document.getElementById('header')
let displayCatBtn = document.getElementById('display-cat-btn')
displayCatBtn.addEventListener('click', function () {
  let div = document.createElement('div')
  let p = document.createElement('p')
  p.textContent = 'Voici ma superbe image !'
  let img = document.createElement('img')
  img.src =
    'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/British_Shorthair._Female._18_months_old.jpg/960px-British_Shorthair._Female._18_months_old.jpg'
  img.alt = 'Un magnifique chat'

  div.appendChild(p)
  div.appendChild(img)

  let hideCatBtn = document.createElement('button')
  hideCatBtn.textContent = 'Masquer le chat'
  div.append(hideCatBtn)
  hideCatBtn.addEventListener('click', function () {
    div.removeChild(img)
    div.removeChild(p)
    div.removeChild(hideCatBtn)
  })

  header.appendChild(div)
})
/* console.log(header); */

let count = 0
let button = document.getElementById('btn')
let countLabel = document.getElementById('count-label')
button.addEventListener('click', function () {
  console.log('Bouton cliqué !')
  count++
  countLabel.textContent = count
})
