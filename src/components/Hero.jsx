export default function Hero({ name, role, tagline, photo }) {
  return (
    <header id="home" className="relative overflow-hidden bg-court px-5 pt-20 pb-28 text-white">
      {/* half-court lines */}
      <div aria-hidden="true" className="absolute -bottom-40 left-1/2 size-80 -translate-x-1/2 rounded-full border-4 border-white/30" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 border-b-8 border-gold" />
      <div className="relative mx-auto flex max-w-5xl flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
        <h1 className="font-display text-5xl leading-none sm:text-7xl">{name}</h1>
        <p className="mt-4 text-xl text-gold">{role}</p>
        <p className="mt-2 max-w-md">{tagline}</p>
        <a href="#projects" className="mt-6 inline-block rounded bg-gold px-5 py-3 font-semibold text-slate-900">View my projects</a>
        </div>
        <img src={photo} alt={name} className="size-48 rounded-full border-4 border-gold object-cover sm:size-64" />
      </div>
    </header>
  )
}
