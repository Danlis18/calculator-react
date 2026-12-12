import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
// Додає зручні перевірки для DOM: toBeInTheDocument, toHaveTextContent тощо
import '@testing-library/jest-dom/vitest'

// Після кожного тесту прибираємо відрендерений компонент,
// щоб тести не бачили елементи один одного
afterEach(() => {
  cleanup()
})
