import { useEffect, useState } from 'react'

export default function Repos({ username }) {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
        if (!res.ok) throw new Error('Could not load repositories.')
        setRepos(await res.json())
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [username])

  return (
    <section>
      <h2 className="font-display text-4xl">Latest on GitHub</h2>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      <ul className="mt-3 space-y-2">
        {repos.map(({ id, name, html_url }) => (
          <li key={id}><a href={html_url} target="_blank" rel="noreferrer" className="underline">{name}</a></li>
        ))}
      </ul>
    </section>
  )
}
