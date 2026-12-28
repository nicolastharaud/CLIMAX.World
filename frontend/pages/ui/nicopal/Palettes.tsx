type Family = {
  type: string
  dot: string
  names: string[]
}

/** Palette lists from README section 3.0. */
const FAMILIES: Family[] = [
  {
    type: 'Sequential',
    dot: 'bg-[#3A86FF]',
    names: [
      'Arsenic', 'Boron', 'Carbon', 'Caesium', 'Chlorine', 'Iodine', 'Iridium', 'Krypton',
      'Magnesium', 'Manganese', 'Neon', 'Nitrogen', 'Oxygen', 'Radium', 'Selenium', 'Silver',
      'Tin', 'Uranium', 'Xenon', 'Zinc',
    ],
  },
  {
    type: 'Diverging',
    dot: 'bg-[#FFB703]',
    names: [
      'Cobalt', 'Hydrogen', 'Iron', 'Mercury', 'Nickel', 'Osmium', 'Rubidium', 'Silicon',
      'Sulfur', 'Vanadium',
    ],
  },
  {
    type: 'Other',
    dot: 'bg-[#00E9FF]',
    names: ['Lithium', 'Sodium'],
  },
]

export function Palettes() {
  return (
    <section id="palettes" className="mx-auto max-w-6xl px-6 pb-16 md:pb-24">
      <h2 className="mb-8 text-3xl font-bold tracking-tight text-foreground">Palettes</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {FAMILIES.map((family) => (
          <div
            key={family.type}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex items-center gap-3">
              <span className={`h-3 w-3 rounded-full ${family.dot}`} aria-hidden />
              <h3 className="text-lg font-bold tracking-tight text-foreground">{family.type}</h3>
              <span className="ml-auto rounded-full bg-muted px-3 py-1 text-xs font-semibold text-foreground">
                {family.names.length}
              </span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {family.names.map((name) => (
                <li
                  key={name}
                  className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs font-medium text-foreground"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
