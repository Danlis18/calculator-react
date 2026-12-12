import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Calculator from './Calculator.jsx'

// Тести компонента: рендеримо його в jsdom і діємо як користувач
describe('<Calculator />', () => {
  it('показує форму з полями і кнопкою', () => {
    render(<Calculator />)
    expect(screen.getByLabelText('Перше число')).toBeInTheDocument()
    expect(screen.getByLabelText('Друге число')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Обчислити' })).toBeInTheDocument()
  })

  it('обчислює суму', async () => {
    const user = userEvent.setup()
    render(<Calculator />)
    await user.type(screen.getByLabelText('Перше число'), '2')
    await user.type(screen.getByLabelText('Друге число'), '3')
    await user.click(screen.getByRole('button', { name: 'Обчислити' }))
    expect(screen.getByRole('status')).toHaveTextContent('Результат: 5')
  })

  it('множить після вибору операції', async () => {
    const user = userEvent.setup()
    render(<Calculator />)
    await user.type(screen.getByLabelText('Перше число'), '4')
    await user.selectOptions(screen.getByLabelText('Операція'), 'multiply')
    await user.type(screen.getByLabelText('Друге число'), '5')
    await user.click(screen.getByRole('button', { name: 'Обчислити' }))
    expect(screen.getByRole('status')).toHaveTextContent('Результат: 20')
  })

  it('показує помилку при діленні на нуль', async () => {
    const user = userEvent.setup()
    render(<Calculator />)
    await user.type(screen.getByLabelText('Перше число'), '1')
    await user.selectOptions(screen.getByLabelText('Операція'), 'divide')
    await user.type(screen.getByLabelText('Друге число'), '0')
    await user.click(screen.getByRole('button', { name: 'Обчислити' }))
    expect(screen.getByRole('alert')).toHaveTextContent('нуль')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('підносить до степеня', async () => {
    const user = userEvent.setup()
    render(<Calculator />)
    await user.type(screen.getByLabelText('Перше число'), '2')
    await user.selectOptions(screen.getByLabelText('Операція'), 'power')
    await user.type(screen.getByLabelText('Друге число'), '3')
    await user.click(screen.getByRole('button', { name: 'Обчислити' }))
    expect(screen.getByRole('status')).toHaveTextContent('Результат: 8')
  })

  it('просить ввести обидва числа', async () => {
    const user = userEvent.setup()
    render(<Calculator />)
    await user.type(screen.getByLabelText('Перше число'), '7')
    await user.click(screen.getByRole('button', { name: 'Обчислити' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Введіть обидва числа')
  })
})

describe('Історія обчислень', () => {
  async function addOne(user, value) {
    await user.clear(screen.getByLabelText('Перше число'))
    await user.clear(screen.getByLabelText('Друге число'))
    await user.type(screen.getByLabelText('Перше число'), value)
    await user.type(screen.getByLabelText('Друге число'), '1')
    await user.click(screen.getByRole('button', { name: 'Обчислити' }))
  }

  it('спочатку історії немає', () => {
    render(<Calculator />)
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('додає обчислення в історію', async () => {
    const user = userEvent.setup()
    render(<Calculator />)
    await addOne(user, '2')
    expect(screen.getByRole('listitem')).toHaveTextContent('2 + 1 = 3')
  })

  it('зберігає лише п\'ять останніх, нові зверху', async () => {
    const user = userEvent.setup()
    render(<Calculator />)
    for (const value of ['1', '2', '3', '4', '5', '6']) {
      await addOne(user, value)
    }
    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(5)
    expect(items[0]).toHaveTextContent('6 + 1 = 7')
    expect(items[4]).toHaveTextContent('2 + 1 = 3')
  })
})
