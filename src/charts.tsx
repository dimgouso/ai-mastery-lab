import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { money, number } from './models'

export function TrendChart<T extends { label: string }>({ points, dataKey, label, moneyAxis = true }: {
  points: T[]; dataKey: keyof T & string; label: string; moneyAxis?: boolean
}) {
  const format = moneyAxis ? money : number
  const data = points.map(point => ({ label: point.label, value: Number(point[dataKey]) }))
  return <div className="chart" role="group" aria-label={label}>
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 12, right: 16, bottom: 4, left: 4 }} accessibilityLayer>
        <defs><linearGradient id={'chart-' + dataKey} x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="var(--chart)" stopOpacity={0.23} /><stop offset="100%" stopColor="var(--chart)" stopOpacity={0.015} /></linearGradient></defs>
        <CartesianGrid stroke="var(--line)" vertical={false} strokeDasharray="4 4" />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 12 }} minTickGap={18} />
        <YAxis tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 12 }} width={70} tickFormatter={format} />
        <Tooltip formatter={value => [format(Number(value)), label]} contentStyle={{ background: 'var(--surface)', borderColor: 'var(--line)', borderRadius: 10 }} labelStyle={{ color: 'var(--text)' }} />
        <Area type="monotone" dataKey="value" stroke="var(--chart)" strokeWidth={2.5} fill={'url(#chart-' + dataKey + ')'} isAnimationActive={false} />
      </AreaChart>
    </ResponsiveContainer>
  </div>
}
