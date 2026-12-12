import { useState } from 'react'
import { calculate } from '../calculator.js'

const signs = { add: '+', subtract: '−', multiply: '×', divide: '÷', power: '^' }

export default function Calculator() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [op, setOp] = useState('add')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [history, setHistory] = useState([])

  function handleSubmit(event) {
    event.preventDefault()
    setResult(null)
    setError('')
    if (a.trim() === '' || b.trim() === '') {
      setError('Введіть обидва числа')
      return
    }
    try {
      const value = calculate(op, Number(a), Number(b))
      setResult(value)
      // Новий запис — на початок списку, зберігаємо лише п'ять останніх
      setHistory((prev) => [{ id: crypto.randomUUID(), text: `${a} ${signs[op]} ${b} = ${value}` }, ...prev].slice(0, 5))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form className="calculator" onSubmit={handleSubmit}>
      <label>
        Перше число
        <input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} />
      </label>
      <label>
        Операція
        <select value={op} onChange={(e) => setOp(e.target.value)}>
          <option value="add">+ додати</option>
          <option value="subtract">− відняти</option>
          <option value="multiply">× помножити</option>
          <option value="divide">÷ поділити</option>
          <option value="power">^ піднести до степеня</option>
        </select>
      </label>
      <label>
        Друге число
        <input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} />
      </label>
      <button type="submit">Обчислити</button>
      {result !== null && <p role="status">Результат: {result}</p>}
      {error && <p role="alert" className="error">Помилка: {error}</p>}
      {history.length > 0 && (
        <section>
          <h2>Історія</h2>
          <ul aria-label="Історія обчислень">
            {history.map((item) => (
              <li key={item.id}>{item.text}</li>
            ))}
          </ul>
        </section>
      )}
    </form>
  )
}
