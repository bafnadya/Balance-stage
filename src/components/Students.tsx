import { useMemo, useState } from 'react'
import { ArrowRight, BarChart3, FileText, Search, SlidersHorizontal, TrendingDown, TrendingUp } from 'lucide-react'
import type { Student } from '../data'
import { Avatar, EmptyState, Modal, PageTitle, ProgressBar, StatusPill } from './UI'

type StudentsProps = {
  students: Student[]
  onAnalytics: (id: string) => void
  onReport: (id: string) => void
}

export default function Students({ students, onAnalytics, onReport }: StudentsProps) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState<Student | null>(null)

  const filtered = useMemo(() => students.filter((student) => {
    const matchesQuery = student.name.toLowerCase().includes(query.toLowerCase())
    const matchesFilter = filter === 'all' || student.status === filter
    return matchesQuery && matchesFilter
  }), [students, query, filter])

  return (
    <div className="page students-page">
      <PageTitle eyebrow="8‑А · Алгебра" title="Успеваемость" description="Результаты работ и динамика каждого ученика — в одной таблице." action={<button className="button button-secondary" onClick={() => onReport('class')}><FileText size={18} />Отчёт по классу</button>} />
      <section className="panel roster-panel">
        <div className="table-toolbar">
          <label className="search-field"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Найти ученика" aria-label="Найти ученика" />{query && <button onClick={() => setQuery('')} aria-label="Очистить поиск">×</button>}</label>
          <label className="select-with-icon"><SlidersHorizontal size={17} /><select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Фильтр по состоянию"><option value="all">Все ученики</option><option value="growth">Есть рост</option><option value="stable">Стабильно</option><option value="attention">Нужна поддержка</option></select></label>
          <span className="roster-count">{filtered.length} из {students.length}</span>
        </div>
        {filtered.length ? (
          <div className="responsive-table-wrap">
            <table className="students-table">
              <thead><tr><th>Ученик</th><th>Средний результат</th><th>Последняя работа</th><th>Динамика</th><th>Состояние</th><th><span className="sr-only">Действия</span></th></tr></thead>
              <tbody>
                {filtered.map((student) => (
                  <tr key={student.id} onClick={() => setSelected(student)}>
                    <td><div className="student-cell"><Avatar initials={student.initials} small /><button onClick={(event) => { event.stopPropagation(); setSelected(student) }}>{student.name}</button></div></td>
                    <td><div className="average-cell"><b>{student.average}%</b><ProgressBar value={student.average} tone={student.average < 65 ? 'coral' : 'dark'} /></div></td>
                    <td><span className={`score-chip ${student.lastScore < 60 ? 'low' : ''}`}>{student.lastScore}%</span></td>
                    <td><span className={`trend ${student.progress < 0 ? 'down' : 'up'}`}>{student.progress < 0 ? <TrendingDown size={16} /> : <TrendingUp size={16} />}{student.progress > 0 ? '+' : ''}{student.progress}%</span></td>
                    <td><StatusPill status={student.status} /></td>
                    <td><button className="icon-button row-arrow" onClick={(event) => { event.stopPropagation(); setSelected(student) }} aria-label={`Открыть карточку: ${student.name}`}><ArrowRight size={18} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <EmptyState title="Попробуйте изменить запрос" text="По текущему имени и фильтру учеников не найдено." />}
      </section>
      <div className="table-footnote"><span>Данные обновлены после контрольной работы №3</span><span>Нажмите на строку, чтобы открыть карточку ученика</span></div>

      {selected && (
        <Modal title={selected.name} description="Карточка ученика · 8‑А класс" onClose={() => setSelected(null)} wide>
          <div className="student-modal-summary">
            <div className="student-modal-identity"><Avatar initials={selected.initials} /><div><StatusPill status={selected.status} /><span>Последняя работа: {selected.lastScore}%</span></div></div>
            <div className="student-modal-score"><strong>{selected.average}%</strong><span>средний результат</span></div>
          </div>
          <div className="student-modal-grid">
            <section><h3>Освоение тем</h3><div className="topic-bars">{selected.topics.map((topic) => <div className="topic-row" key={topic.name}><div><span>{topic.name}</span><b>{topic.value}%</b></div><ProgressBar value={topic.value} tone={topic.value < 60 ? 'coral' : 'dark'} /></div>)}</div></section>
            <section className="student-observations"><h3>Наблюдения</h3><div><span className="observation-label">Сильные стороны</span><p>{selected.strong.join(', ')}</p></div><div><span className="observation-label">Зоны роста</span><p>{selected.weak.join(', ')}</p></div></section>
          </div>
          <div className="modal-actions"><button className="button button-secondary" onClick={() => onReport(selected.id)}><FileText size={17} />Индивидуальный отчёт</button><button className="button button-primary" onClick={() => onAnalytics(selected.id)}><BarChart3 size={17} />Открыть аналитику</button></div>
        </Modal>
      )}
    </div>
  )
}
