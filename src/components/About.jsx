export default function About({ skills }) {
  return (
    <section id="about">
      <h2 className="font-display text-4xl">About me</h2>
      <p className="mt-3 max-w-prose">I am 19 years old, an only child and a second-year IT student at Asia Pacific College. I love to travel and play basketball. My goals are to become a millionaire and to visit every country.</p>
      {skills.map(({ group, items }) => (
        <div key={group} className="mt-5">
          <h3 className="font-semibold">{group}</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {items.map((skill) => (
              <li key={skill} className="rounded-full border-2 border-court px-4 py-1 dark:border-gold">{skill}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
