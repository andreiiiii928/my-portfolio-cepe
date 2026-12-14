import { useMemo, useState } from 'react'
import ProjectCard from './ProjectCard'

export default function Projects({ projects }) {
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null) // project shown in the modal
  const categories = ['All', ...new Set(projects.map((p) => p.category))]

  // Recompute only when the list or the chosen category changes
  const visible = useMemo(
    () => projects.filter((p) => category === 'All' || p.category === category),
    [projects, category]
  )

  return (
    <section id="projects">
      <h2 className="font-display text-4xl">Projects</h2>
      <div className="my-4 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)}
            className={`rounded px-4 py-1 ${c === category ? 'bg-court text-white' : 'border'}`}>{c}</button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(({ id, ...project }) => (
          <ProjectCard key={id} {...project} onView={setSelected} />
        ))}
      </div>

      {selected && (
        <div onClick={() => setSelected(null)} className="fixed inset-0 z-20 grid place-items-center bg-black/60 p-5">
          <div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-lg bg-white p-6 dark:bg-slate-900">
            <h3 className="font-display text-3xl">{selected.title}</h3>
            {selected.image && <img src={selected.image} alt={selected.title} className="mt-3 max-h-72 w-full object-contain" />}
            <p className="my-3">{selected.description}</p>
            <div className="flex justify-between">
              {selected.link !== '#' && <a href={selected.link} target="_blank" rel="noreferrer" className="underline">Open project</a>}
              <button onClick={() => setSelected(null)} className="rounded bg-court px-4 py-1 text-white">Close</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
