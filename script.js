console.log('Hello World!')

let firstName = 'Chris' // Chaine de caractères
let lastName = 'CHEVALIER' // Chaine de caractères
let age = 33 // Nombre
let isTeacher = true

/* console.log(
  'Bonjour ' + firstName + ' ' + lastName + '. Vous avez ' + age + ' ans.'
) */

console.log(`Bonjour ${firstName} ${lastName}, vous avez ${age} ans.`)

let speed = 45

if (speed > 50 && speed < 70) {
  console.log('Vous payez une amende de 150 €. 😥')
} else if (speed >= 70) {
  console.log('Vous payez une amende de 1 500 €. 😭')
} else {
  console.log('Tout est en ordre ! 👍🏻')
}
