export default function ProjectCard({ title, description, tags, link, image, onView }) {
  return (
    <article className="rounded-lg border-t-4 border-gold bg-white p-5 shadow dark:bg-slate-900">
      {image && <img src={image} alt={title} className="mb-3 h-40 w-full rounded object-cover object-top" />}
      <h3 className="font-display text-2xl">{title}</h3>
      <p className="mt-1 text-sm">{tags.join(', ')}</p>
      <button onClick={() => onView({ title, description, tags, link, image })} className="mt-4 underline">View details</button>
    </article>
  )
}
