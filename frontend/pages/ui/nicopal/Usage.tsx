import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../../lib/shadcn/table'

function Code({ children }: { children: string }) {
  return (
    <code className="rounded-md bg-muted px-2 py-1 font-mono text-[13px] text-foreground">
      {children}
    </code>
  )
}

function CodeBlock({ lines }: { lines: string[] }) {
  return (
    <div className="rounded-lg border border-border bg-muted px-4 py-3 font-mono text-[13px] leading-relaxed text-foreground">
      {lines.map((line) => (
        <div key={line}>{line}</div>
      ))}
    </div>
  )
}

function FunctionTable({ rows }: { rows: Array<[string, string]> }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-2/3 text-foreground">Function</TableHead>
            <TableHead className="text-foreground">Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(([fn, desc]) => (
            <TableRow key={fn}>
              <TableCell className="align-top">
                <Code>{fn}</Code>
              </TableCell>
              <TableCell className="text-foreground">{desc}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

const BASIC_ROWS: Array<[string, string]> = [
  ['print(ncp.version)', 'Displays the package version and information.'],
  ['ncp.pal_test()', 'Checks that all palettes load correctly.'],
  ['ncp.pal_list()', 'Returns the list of available palettes.'],
  ['ncp.pal_hex("Carbon", N=10)', 'Returns a list of HEX colour codes.'],
]

const VISUAL_ROWS: Array<[string, string]> = [
  ['ncp.pal_show("Vanadium")', 'Displays a gradient of the chosen palette.'],
  ['ncp.pal_all()', 'Displays all available palettes with their names.'],
  ['ncp.pal_demo("Radium")', 'Displays various types of plots using the specified colour palette.'],
  ['ncp.pal_demo_advanced("Osmium")', 'Includes additional visualisations, such as map-based examples.'],
]

const USEFUL_ROWS: Array<[string, string]> = [
  ['ncp.pal_multiseq("Oxygen", "Silver")', 'Combines two sequential palettes to create a multisequential colourmap.'],
  ['ncp.pal_sample("Carbon", 6)', 'Extracts n evenly spaced discrete colours from a palette.'],
  ['ncp.pal_badge()', 'Displays an overview of palette accessibility badges and their explanations.'],
  ['ncp.pal_badge("Zinc")', 'Displays the accessibility badge for a specific palette.'],
]

/** Sections 3.1 to 3.5 of the README — reproduced verbatim. */
export function Usage() {
  return (
    <section id="usage" className="mx-auto max-w-6xl px-6 pb-16 md:pb-24">
      <h2 className="mb-8 text-3xl font-bold tracking-tight text-foreground">Usage</h2>

      <div className="flex flex-col gap-12">
        {/* 3.1 Loading the package */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-bold text-foreground">Loading the package</h3>
          <CodeBlock lines={['import nicopal as ncp']} />
        </div>

        {/* 3.2 Basic functions */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-bold text-foreground">Basic functions</h3>
          <FunctionTable rows={BASIC_ROWS} />
          <p className="text-sm text-foreground/80">
            For more information on HEX colour formats, see the{' '}
            <a
              href="https://matplotlib.org/stable/users/explain/colors/colors.html#color-formats"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-foreground underline underline-offset-4 hover:opacity-80"
            >
              Matplotlib documentation
            </a>
            .
          </p>
        </div>

        {/* 3.3 Visualising palettes */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-bold text-foreground">Visualising palettes</h3>
          <FunctionTable rows={VISUAL_ROWS} />
          <p className="text-sm text-foreground/80">
            The advanced demonstration requires <Code>scipy</Code> and <Code>cartopy</Code>. Install
            them using: <Code>pip install nicopal'[advanced]'</Code>. These dependencies are
            optional and are not required for standard Nicopal functionality.
          </p>
        </div>

        {/* 3.4 Use a palette as a colourmap */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-bold text-foreground">Use a palette as a colourmap</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-foreground">Basic usage</p>
              <CodeBlock lines={['cmap   = ncp.pal("Xenon")']} />
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-foreground">Reversing a colourmap</p>
              <CodeBlock lines={['cmap_r = ncp.pal("Xenon_r")', 'cmap_r = ncp.pal("Xenon", reverse=True)']} />
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-foreground">
                Dark or Light centre for diverging palettes
              </p>
              <CodeBlock lines={['cmap = ncp.pal("Nickel", center="Dark")', 'cmap = ncp.pal("Nickel", center="Light")']} />
            </div>
          </div>
          <p className="text-sm text-foreground/80">
            Palette names are <strong className="text-foreground">case-insensitive</strong>:{' '}
            <Code>"xenon"</Code>, <Code>"Xenon"</Code> and <Code>"XENON"</Code> all work. Center
            names are also <strong className="text-foreground">case-insensitive</strong>:{' '}
            <Code>"Dark"</Code>, <Code>"d"</Code>, <Code>"D"</Code>, <Code>"Black"</Code>,{' '}
            <Code>"k"</Code>, <Code>"K"</Code>, <Code>"Light"</Code>, <Code>"l"</Code>,{' '}
            <Code>"L"</Code>, <Code>"White"</Code>, <Code>"w"</Code>, <Code>"W"</Code> all work.
          </p>
          <p className="text-sm text-foreground/80">
            For more information on reversing and manipulating colourmaps, see the{' '}
            <a
              href="https://matplotlib.org/stable/users/explain/colors/colormap-manipulation.html#reversing-a-colormap"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-foreground underline underline-offset-4 hover:opacity-80"
            >
              Matplotlib colourmap manipulation guide
            </a>
            .
          </p>
        </div>

        {/* 3.5 Useful functions */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-bold text-foreground">Useful functions</h3>
          <FunctionTable rows={USEFUL_ROWS} />
        </div>
      </div>
    </section>
  )
}
