import { useCallback, useState } from 'react'

/** Flag booleana persistida em sessionStorage (ex.: loading já exibido). */
export function useSessionFlag(key: string): [boolean, () => void] {
  const [value, setValue] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(key) === '1'
    } catch {
      return false
    }
  })

  const mark = useCallback(() => {
    try {
      sessionStorage.setItem(key, '1')
    } catch {
      // sessionStorage indisponível: o loading só aparece uma vez por carregamento.
    }
    setValue(true)
  }, [key])

  return [value, mark]
}
