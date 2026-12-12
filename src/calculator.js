// Бізнес-логіка калькулятора. Не залежить від React,
// тому її легко перевіряти звичайними модульними тестами.

export function add(a, b) {
  return a + b
}

export function subtract(a, b) {
  return a - b
}

export function multiply(a, b) {
  return a * b
}

export function divide(a, b) {
  if (b === 0) {
    throw new Error('Ділення на нуль неможливе')
  }
  return a / b
}

export function power(a, b) {
  return a ** b
}

const operations = { add, subtract, multiply, divide, power }

/**
 * Виконує операцію за її назвою: add, subtract, multiply, divide, power.
 */
export function calculate(op, a, b) {
  const fn = operations[op]
  if (!fn) {
    throw new Error(`Невідома операція: ${op}`)
  }
  return fn(a, b)
}
