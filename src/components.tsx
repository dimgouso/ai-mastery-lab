import { ArrowUpRight, CircleAlert, FlaskConical } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { testStoreEnabled, useBilling } from './billing'

export function PageTitle({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return <div className="page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lede">{description}</p></div>{children}</div>
}

export function Notice({ kind = 'info', children }: { kind?: 'info' | 'error' | 'success'; children: ReactNode }) {
  return <div className={'notice ' + kind} role={kind === 'error' ? 'alert' : 'status'}><CircleAlert size={18} /><div>{children}</div></div>
}

export function SetupNotice() {
  return <Notice><strong>Connect RevenueCat Test Store</strong><p>Copy the public Test Store SDK key into <code>.env.local</code> as <code>VITE_REVENUECAT_TEST_API_KEY</code>, then restart Vite. Your two free modules are available now.</p><Link className="inline-link" to="/demo#setup">Open the setup guide <ArrowUpRight size={14} /></Link></Notice>
}

export function TestBadge() {
  return <span className={'test-badge ' + (testStoreEnabled ? 'is-ready' : '')}><FlaskConical size={14} aria-hidden />{testStoreEnabled ? 'Test Mode' : 'Test Store setup'}</span>
}

export function CustomerStatus() {
  const billing = useBilling()
  return <span className={'badge ' + (billing.active ? 'positive' : '')}>{billing.active ? 'Pro active' : billing.customerError ? 'Unverified' : testStoreEnabled && !billing.info ? 'Checking status' : 'Free access'}</span>
}

export function Metric({ label, value, hint }: { label: string; value: string; hint: string }) {
  return <div className="panel metric"><p>{label}</p><strong>{value}</strong><small>{hint}</small></div>
}

export function NumberField({ label, value, onChange, min = 0, max = 100, step = 1, suffix }: {
  label: string; value: number; onChange: (value: number) => void; min?: number; max?: number; step?: number; suffix?: string
}) {
  const [draft, setDraft] = useState<string | null>(null)
  function commit(next: number) {
    if (!Number.isFinite(next)) return
    const bounded = Math.min(max, Math.max(min, step === 1 ? Math.round(next) : next))
    if (bounded !== value) onChange(bounded)
  }
  return <label className="number-field"><span>{label}</span><span className="input-with-unit"><input type="number" inputMode={step === 1 ? 'numeric' : 'decimal'} min={min} max={max} step={step} value={draft ?? value}
    onChange={event => {
      const next = event.currentTarget.valueAsNumber
      setDraft(event.currentTarget.value)
      if (next >= min && next <= max) commit(next)
    }}
    onBlur={event => { commit(event.currentTarget.valueAsNumber); setDraft(null) }} />{suffix && <span aria-hidden="true">{suffix}</span>}</span></label>
}

export function DownloadData({ data, filename, children }: { data: object; filename: string; children: ReactNode }) {
  function download() {
    const objectUrl = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = objectUrl
    link.download = filename
    link.click()
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
  }
  return <button className="button secondary" onClick={download}>{children}</button>
}
