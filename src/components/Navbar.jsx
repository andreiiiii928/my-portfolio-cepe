import { useState } from 'react'

const links = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ dark, onToggle }) {
  const [open, setOpen] = useState(false) // mobile menu

  return (
    <nav className="sticky top-0 z-10 bg-black text-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between px-5 py-3">
        <a href="#home" className="font-display text-2xl">Andrei Cepe</a>
        <div className="flex gap-3 sm:order-last">
          <button onClick={onToggle} className="rounded border px-3 py-1">{dark ? 'Light' : 'Dark'}</button>
          <button onClick={() => setOpen(!open)} aria-expanded={open} className="rounded border px-3 py-1 sm:hidden">Menu</button>
        </div>
        <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-3 pt-3 sm:flex sm:w-auto sm:flex-row sm:pt-0 sm:ml-auto sm:mr-6`}>
          {links.map(({ id, label }) => (
            <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="hover:text-gold">{label}</a></li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
