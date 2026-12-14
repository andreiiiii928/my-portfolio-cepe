import { useState } from 'react'

export default function Contact({ email, github, linkedin }) {
  const [form, setForm] = useState({ name: '', from: '', message: '' })
  const [error, setError] = useState('')
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  function submit(e) {
    e.preventDefault()
    const { name, from, message } = form
    if (!name.trim() || !message.trim()) return setError('Enter your name and message.')
    if (!/^\S+@\S+\.\S+$/.test(from)) return setError('Enter a valid email address.')
    setError('')
    // Opens the visitor's email app; there is no server
    window.location.href = `mailto:${email}?subject=${encodeURIComponent('Portfolio message from ' + name)}&body=${encodeURIComponent(message + '\n\n' + from)}`
  }

  const field = 'w-full rounded border bg-transparent px-3 py-2'
  return (
    <section id="contact" className="max-w-lg">
      <h2 className="font-display text-4xl">Contact me</h2>
      <form onSubmit={submit} noValidate className="mt-4 space-y-3">
        <input name="name" placeholder="Your name" value={form.name} onChange={change} className={field} />
        <input name="from" type="email" placeholder="Your email" value={form.from} onChange={change} className={field} />
        <textarea name="message" placeholder="Message" rows="4" value={form.message} onChange={change} className={field} />
        {error && <p className="text-red-500">{error}</p>}
        <button className="rounded bg-court px-5 py-2 text-white">Send email</button>
      </form>
      <p className="mt-4 flex gap-4 underline">
        <a href={`https://github.com/${github}`}>GitHub</a>
        {linkedin && <a href={linkedin}>LinkedIn</a>}
      </p>
    </section>
  )
}
