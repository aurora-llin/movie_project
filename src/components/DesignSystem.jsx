import { useState } from 'react'

const colorGroups = [
  {
    title: 'Brand',
    colors: ['coral-accent'],
  },
  {
    title: 'Primary',
    colors: [
      'primary',
      'on-primary',
      'primary-container',
      'on-primary-container',
    ],
  },
  {
    title: 'Secondary',
    colors: [
      'secondary',
      'on-secondary',
      'secondary-container',
      'on-secondary-container',
    ],
  },
  {
    title: 'Tertiary',
    colors: [
      'tertiary',
      'on-tertiary',
      'tertiary-container',
      'on-tertiary-container',
    ],
  },
  {
    title: 'Error',
    colors: [
      'error',
      'on-error',
      'error-container',
      'on-error-container',
    ],
  },
  {
    title: 'Background & surfaces',
    colors: [
      'background',
      'on-background',
      'surface',
      'surface-dim',
      'surface-bright',
      'surface-container-lowest',
      'surface-container-low',
      'surface-container',
      'surface-container-high',
      'surface-container-highest',
      'on-surface',
      'surface-variant',
      'on-surface-variant',
    ],
  },
  {
    title: 'Outline & inverse',
    colors: [
      'outline',
      'outline-variant',
      'inverse-surface',
      'inverse-on-surface',
      'inverse-primary',
    ],
  },
]

function ColorSwatch({ name }) {
  return (
    <article className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest">
      <div
        aria-label={`${name} color`}
        className="h-20 border-b border-outline-variant/50"
        role="img"
        style={{ backgroundColor: `var(--color-${name})` }}
      />
      <div className="space-y-1 px-3 py-2.5">
        <h3 className="break-all text-sm font-medium text-on-surface">{name}</h3>
        <p className="font-mono text-xs text-on-surface-variant">
          var(--color-{name})
        </p>
      </div>
    </article>
  )
}

function App() {
  const [isDark, setIsDark] = useState(false)

  return (
    <main className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-background text-on-background transition-colors duration-200">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <header className="mb-12 flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="mb-2 text-sm font-medium text-primary">
                REEL &amp; GRAIN
              </p>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Color system
              </h1>
              <p className="mt-2 text-on-surface-variant">
                Semantic color tokens for light and dark themes.
              </p>
            </div>
            <button
              aria-pressed={isDark}
              className="rounded-full border border-outline px-4 py-2 text-sm font-medium text-on-surface transition-colors hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              onClick={() => setIsDark((current) => !current)}
              type="button"
            >
              Switch to {isDark ? 'light' : 'dark'} mode
            </button>
          </header>

          <div className="space-y-10">
            {colorGroups.map(({ title, colors }) => (
              <section aria-labelledby={`group-${title}`} key={title}>
                <h2
                  className="mb-4 text-lg font-semibold"
                  id={`group-${title}`}
                >
                  {title}
                </h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {colors.map((color) => (
                    <ColorSwatch key={color} name={color} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

export default App