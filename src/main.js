/*
 * #1
 *
 * Розробити функцію, яка використовує метод reduce масиву для обчислення суми усіх елементів масиву чисел.
 Функція повинна приймати масив чисел та повертати їх суму.
*/

function sumArray(numbers) {
  if (!Array.isArray(numbers)) throw new TypeError('numbers must be an array')
  return numbers.reduce((sum, n) => {
    const num = Number(n)
    if (!Number.isFinite(num)) {
      throw new TypeError(`"${n}" не число`)
    }
    return sum + num
  }, 0)
}

// Використання функції
// const exampleArray = [1, 2, 3, 4, 5]
// const sum = sumArray(exampleArray)
// console.log('Сума елементів масиву:', sum) // Виведення суми


/*
 * #2
 *
 * Розробити функцію, яка використовує метод map масиву для створення нового масиву, в якому кожен елемент буде вдвічі більшим за елементи вхідного масиву чисел.
*/

function doubleArrayElements(numbers) {
  if (!Array.isArray(numbers)) throw new TypeError('numbers must be an array')
  return numbers.map((n) => {
    const num = Number(n)
    if (!Number.isFinite(num)) {
      throw new TypeError(`"${n}" не число`)
    }
    return num * 2
  })
}

// Використання функції
// const exampleArray = [1, 2, 3, 4, 5]
// const doubledArray = doubleArrayElements(exampleArray)
// console.log('Подвоєні елементи масиву:', doubledArray) // Виведення подвоєних елементів


/*
 * #3
 *
 * Розробити клас `SkillsManager`, що відповідає за управління списком навичок. Клас повинен включати:
 * 1. Конструктор:
 * - Ініціалізує порожній масив `skills`, який буде використовуватися для зберігання навичок.
 * 2. Метод `addSkill(skill)`:
 * - Приймає один аргумент `skill` (рядок).
 * - Перевіряє, чи аргумент є рядком і має мінімум два символи.
 * - Якщо умови виконані, додає `skill` до масиву `skills` і повертає додану навичку.
 * - Якщо умови не виконані (навичка не є рядком або має менше двох символів), повертає `null`.
 * 3. Метод `getAllSkills()`:
 *   - Повертає поточний масив усіх навичок, збережених у класі.
 *
 * Загальні вимоги:
 * - Клас має бути модульним і здатним до використання в інших частинах програми, тому він повинен бути експортований.
 * - Клас має забезпечувати легке управління навичками, включаючи додавання нових навичок та отримання списку всіх наявних навичок.
 * - Код має бути написаний з урахуванням принципів чистого коду, забезпечуючи читабельність та легкість підтримки.
*/

class SkillsManager {
  constructor() {
    this.skills = []
  }

  addSkill(skill) {
    if (typeof skill !== 'string') return null
    const cleaned = skill.trim()
    if (cleaned.length < 2) return null
    this.skills.push(cleaned)
    return cleaned
  }

  getAllSkills() {
    // повертаємо копію, щоб ззовні масив не зламали
    return [...this.skills]
  }
}

// const skillsManager = new SkillsManager()
//
// console.log(skillsManager.addSkill('JavaScript'))
// console.log(skillsManager.addSkill('CSS'))
// console.log(skillsManager.getAllSkills())


/*
 * #4
 * Задача: Калькулятор дат.
 * Завдання: Створити модуль на JavaScript, який імплементує функцію-конструктор DateCalculator для створення об'єктів, здатних керувати датами. Калькулятор дат має надавати такі можливості:
 * Додавання днів: Метод addDays приймає кількість днів як аргумент і додає цю кількість до поточної дати об'єкта.
 * Віднімання днів: Метод subtractDays приймає кількість днів як аргумент і віднімає цю кількість від поточної дати об'єкта.
 * Отримання результату: Метод getResult повертає поточну дату об'єкта у форматі "YYYY-MM-DD".
 *
 * Критерії перевірки:
 * В модулі має бути визначена функція-конструктор DateCalculator, яка ініціалізує об'єкт з початковою датою.
 * Мають бути реалізовані та доступні методи addDays, subtractDays, та getResult для екземплярів DateCalculator.
 * Об'єкти DateCalculator мають створюватися за допомогою ключового слова new і використання функції-конструктора.
 */

function DateCalculator(initialDate) {
  let current = toDate(initialDate ?? new Date())

  this.addDays = function (days) {
    const d = Number(days)
    if (!Number.isFinite(d)) throw new TypeError('days must be a number')
    current.setDate(current.getDate() + d)
    return this
  }

  this.subtractDays = function (days) {
    const d = Number(days)
    if (!Number.isFinite(d)) throw new TypeError('days must be a number')
    current.setDate(current.getDate() - d)
    return this
  }

  this.getResult = function () {
    return formatYYYYMMDD(current)
  }

  function toDate(value) {
    if (value instanceof Date) return new Date(value.getTime())
    const parsed = new Date(value)
    if (Number.isNaN(parsed.getTime())) {
      throw new TypeError('Невірна початкова дата')
    }
    return parsed
  }

  function formatYYYYMMDD(date) {
    const y = date.getFullYear()
    const m = String(date.getMonth() + 1).padStart(2, '0')
    const d = String(date.getDate()).padStart(2, '0')
    return `${y}-${m}-${d}`
  }
}
// Демонстрація використання
// const dateCalculator = new DateCalculator('2023-01-01')
// dateCalculator.addDays(5)
// console.log(dateCalculator.getResult()) // Виводить нову дату після додавання днів
//
// dateCalculator.subtractDays(3)
// console.log(dateCalculator.getResult()) // Виводить нову дату після віднімання днів

export { doubleArrayElements, sumArray, SkillsManager, DateCalculator }
