import { useEffect, useRef } from 'react'

export default function Cursor() {
  const cursorRef = useRef(null)
  const ringRef = useRef(null)
  const mx = useRef(0), my = useRef(0)
  const rx = useRef(0), ry = useRef(0)

  useEffect(() => {
    const move = (e) => {
      mx.current = e.clientX
      my.current = e.clientY
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px'
        cursorRef.current.style.top = e.clientY + 'px'
      }
    }
    document.addEventListener('mousemove', move)

    let raf
    const animRing = () => {
      rx.current += (mx.current - rx.current) * 0.12
      ry.current += (my.current - ry.current) * 0.12
      if (ringRef.current) {
        ringRef.current.style.left = rx.current + 'px'
        ringRef.current.style.top = ry.current + 'px'
      }
      raf = requestAnimationFrame(animRing)
    }
    animRing()

    const onEnter = () => {
      if (cursorRef.current) cursorRef.current.style.transform = 'translate(-50%,-50%) scale(2.5)'
      if (ringRef.current) ringRef.current.style.transform = 'translate(-50%,-50%) scale(1.5)'
    }
    const onLeave = () => {
      if (cursorRef.current) cursorRef.current.style.transform = 'translate(-50%,-50%) scale(1)'
      if (ringRef.current) ringRef.current.style.transform = 'translate(-50%,-50%) scale(1)'
    }

    const addListeners = () => {
      document.querySelectorAll('a, button, .collab-card, .album-card').forEach(el => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }
    addListeners()
    const observer = new MutationObserver(addListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} style={{
        width: 10, height: 10, background: 'var(--green)', borderRadius: '50%',
        position: 'fixed', pointerEvents: 'none', zIndex: 9999,
        transform: 'translate(-50%,-50%)', transition: 'transform 0.1s ease',
        mixBlendMode: 'difference',
      }} />
      <div ref={ringRef} style={{
        width: 36, height: 36, border: '1px solid var(--green)', borderRadius: '50%',
        position: 'fixed', pointerEvents: 'none', zIndex: 9998,
        transform: 'translate(-50%,-50%)', transition: 'all 0.18s ease', opacity: 0.6,
      }} />
    </>
  )
}
