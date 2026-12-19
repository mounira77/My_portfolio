import { useEffect, useRef, useState } from 'react'
import { useRouter } from '../router'

// Fine barre de progression affichée à chaque changement de page
export default function RouteProgress() {
  const { page } = useRouter()
  const [state, setState] = useState({ active: false, width: '0' })
  const timers = useRef([])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const clear = () => timers.current.forEach(window.clearTimeout)
    clear()
    setState({ active: true, width: '55%' })
    const t1 = window.setTimeout(() => {
      setState({ active: true, width: '100%' })
      const t2 = window.setTimeout(() => setState({ active: false, width: '0' }), 180)
      timers.current.push(t2)
    }, 120)
    timers.current = [t1]
    return clear
  }, [page])

  return (
    <div
      className={`route-progress${state.active ? ' is-active' : ''}`}
      style={{ width: state.width }}
      aria-hidden="true"
    />
  )
}
