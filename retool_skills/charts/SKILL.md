---
name: charts
description: Build or change Recharts 3 charts (line, bar, pie, area) — use for any chart, graph, plot or visualization request, including edits to an existing chart's colors, order, legend or tooltips.
---

# Charts

Recharts v3 is available for data visualization. Use it to create charts and graphs from your data.

```tsx
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

// Basic line chart
const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
]

function MyLineChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="value" stroke="hsl(var(--chart-1))" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  )
}

// Bar chart with multiple series
const salesData = [
  { month: 'Jan', product_a: 400, product_b: 240 },
  { month: 'Feb', product_a: 300, product_b: 456 },
  { month: 'Mar', product_a: 600, product_b: 320 },
]

function SalesChart() {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={salesData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="product_a" fill="hsl(var(--chart-1))" />
        <Bar dataKey="product_b" fill="hsl(var(--chart-2))" />
      </BarChart>
    </ResponsiveContainer>
  )
}

// Pie chart with custom colors
const pieData = [
  { name: 'Group A', value: 400 },
  { name: 'Group B', value: 300 },
  { name: 'Group C', value: 300 },
]

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))']

function MyPieChart() {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <PieChart>
        <Pie
          data={pieData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          outerRadius={80}
          fill="hsl(var(--chart-1))"
          dataKey="value"
        >
          {pieData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  )
}

// Using with backend functions
import { useGetSalesData } from '../hooks/backend/functions'

function DatabaseChart() {
  const { data, loading, error, trigger } = useGetSalesData()

  useEffect(() => {
    trigger()
  }, [])

  if (loading) return <div className="p-4">Loading chart...</div>
  if (error) return <div className="p-4 text-destructive">Error: {error}</div>

  return (
    <div className="p-6 bg-card text-card-foreground rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Revenue Over Time</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="revenue" stroke="hsl(var(--chart-1))" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
```

Available chart types:

- LineChart - Time series, trends
- BarChart - Comparisons, categories
- AreaChart - Filled line charts
- PieChart - Proportions, percentages
- ScatterChart - Correlations, distributions
- RadarChart - Multi-dimensional data
- ComposedChart - Multiple chart types combined

Common components:

- ResponsiveContainer - Makes charts responsive (wrap all charts)
- XAxis, YAxis - Axis configuration
- CartesianGrid - Grid lines (use xAxisId/yAxisId if using non-default axis IDs)
- Tooltip - Interactive tooltips
- Legend - Chart legend
- Cell - Individual cell styling (for Pie charts)

Best practices:

- Always wrap charts in ResponsiveContainer
- Use semantic tokens for chart container styling (bg-card, text-card-foreground, border-border)
- For chart data colors (stroke, fill on Line/Bar/Pie), use hex values or CSS `hsl(var(--chart-N))` variables since Recharts components don't support Tailwind classes. The available chart CSS variables are --chart-1 through --chart-5.
- Format data before passing to chart
- Handle loading and error states
- Use meaningful axis labels and legends
- Legend and Tooltip sort their items themselves. Legend sorts alphabetically by label, and Tooltip
  by name, whatever order the `<Bar>`/`<Line>`/`<Cell>` elements or data are in. This is new in
  Recharts 3; in v2 they followed the series order. To control the order, set the sort on the
  component: `<Legend itemSorter={null} />` keeps series order, or pass a function such as
  `itemSorter={(item) => ORDER.indexOf(String(item.value))}`. Tooltip takes `itemSorter` too, but its items
  carry the series in `name` (`value` is the number shown): `itemSorter={(item) => ORDER.indexOf(String(item.name))}`.
- Any `style` prop on a recharts component must be a JS object, and never a CSS string. For example: style={{ fontSize: 12 }}, not style="font-size: 12px". This applies to tick, label, cursor, and all other recharts sub-components.
