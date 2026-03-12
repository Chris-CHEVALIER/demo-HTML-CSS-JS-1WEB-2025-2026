console.log('Hello World!')

let firstName = 'Chris' // Chaine de caractères
let lastName = 'CHEVALIER' // Chaine de caractères
let age = 33 // Nombre
let isTeacher = true // Booléen 

console.log(
  'Bonjour ' + firstName + ' ' + lastName + '. Vous avez ' + age + ' ans.'
)

console.log(`Bonjour ${firstName} ${lastName}, vous avez ${age} ans.`)

let speed = 45

if (speed > 50 && speed < 70) {
  console.log('Vous payez une amende de 150 €. 😥')
} else if (speed >= 70) {
  console.log('Vous payez une amende de 1 500 €. 😭')
} else {
  console.log('Tout est en ordre ! 👍🏻')
}

function euroToDollar (value) {
  result = value / 0.86
  return result.toFixed(2)
}

function substract(a, b) {
    return a - b;
}

console.log("$" + euroToDollar(12))
console.log("$" + euroToDollar(10))
console.log("$" + euroToDollar(12000))


console.log(substract(6, 3))
console.log(substract(9, 2))
console.log(substract(92, 158))
