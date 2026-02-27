import { useEffect, useRef } from 'react'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Carrera from './components/Carrera'
import Collabs from './components/Collabs'
import Albumes from './components/Albumes'
import FeidVsFerxxo from './components/FeidVsFerxxo'
import Footer from './components/Footer'
import './styles/globals.css'

export default function App() {
  const revealRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      const hero = document.querySelector('.hero-content')
      if (hero && y < window.innerHeight) {
        hero.style.transform = `translateY(${y * 0.25}px)`
        hero.style.opacity = 1 - y / (window.innerHeight * 0.8)
      }

      const sections = document.querySelectorAll('section[id]')
      const navLinks = document.querySelectorAll('.nav-links a')
      let current = ''
      sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 200) current = s.getAttribute('id')
      })
      navLinks.forEach(l => {
        l.style.color = l.getAttribute('href') === '#' + current
          ? 'var(--green)' : 'rgba(240,240,240,0.6)'
      })
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <Cursor />
      <Nav />
      <Hero />
      <Marquee />
      <Carrera />
      <Collabs />
      <Albumes />
      <FeidVsFerxxo />
      <Footer />
    </>
  )
}
