import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Repos from './components/Repos'
import Contact from './components/Contact'
import { profile, skills, projects } from './data'

export default function App() {
  // Read the saved theme once, on first load
  const [dark, setDark] = useState(() => localStorage.getItem('theme') !== 'light')

  // Apply and save the theme every time it changes
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-black dark:text-slate-100">
      <Navbar dark={dark} onToggle={() => setDark(!dark)} />
      <main>
        <Hero {...profile} />
        <div className="mx-auto max-w-5xl space-y-20 px-5 py-16">
          <About skills={skills} />
          <Projects projects={projects} />
          <Repos username={profile.github} />
          <Contact {...profile} />
        </div>
      </main>
      <footer className="py-6 text-center text-sm">© 2026 {profile.name}</footer>
    </div>
  )
}
