import { useEffect, type ReactNode } from 'react'
import { ArrowUpRight, X } from 'lucide-react'

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="app-logo" aria-label="Balance Stage">
      {!compact && <span>Balance Stage</span>}
    </div>
  )
}

export function Avatar({ initials, small = false }: { initials: string; small?: boolean }) {
  return <span className={`student-avatar ${small ? 'small' : ''}`} aria-hidden="true">{initials}</span>
}

export function PageTitle({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description: string; action?: ReactNode }) {
  return (
    <header className="page-title-row">
      <div>
        {eyebrow && <span className="page-eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action && <div className="page-title-action">{action}</div>}
    </header>
  )
}

export function ProgressBar({ value, tone = 'dark' }: { value: number; tone?: 'dark' | 'coral' | 'mint' }) {
  return (
    <div className={`progress-track ${tone}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={`Результат ${value}%`}>
      <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}

export function StatusPill({ status }: { status: 'stable' | 'attention' | 'growth' }) {
  const labels = { stable: 'Стабильно', attention: 'Нужна поддержка', growth: 'Есть рост' }
  return <span className={`status-pill ${status}`}><span />{labels[status]}</span>
}

export function Modal({ title, description, children, onClose, wide = false }: { title: string; description?: string; children: ReactNode; onClose: () => void; wide?: boolean }) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className={`modal-panel ${wide ? 'wide' : ''}`} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <header className="modal-header">
          <div><h2 id="modal-title">{title}</h2>{description && <p>{description}</p>}</div>
          <button className="icon-button" onClick={onClose} aria-label="Закрыть окно" autoFocus><X size={21} /></button>
        </header>
        <div className="modal-content">{children}</div>
      </section>
    </div>
  )
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return <div className="empty-state"><span>Ничего не найдено</span><h3>{title}</h3><p>{text}</p></div>
}

export function TextLink({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return <button className="text-link" onClick={onClick}>{children}<ArrowUpRight size={15} /></button>
}

