import { useState } from 'react'
import { CalendarDays, FileText, Printer, School, UserRound } from 'lucide-react'
import type { Student } from '../data'
import { Avatar, PageTitle, ProgressBar, StatusPill } from './UI'

type ReportsProps = {
  students: Student[]
  initialStudentId: string
  onTargetChange: (id: string) => void
  onNotify: (message: string) => void
}

export default function Reports({ students, initialStudentId, onTargetChange }: ReportsProps) {
  const target = initialStudentId || 'class'
  const [period, setPeriod] = useState('current')
  const student = students.find((item) => item.id === target)

  const changeTarget = (value: string) => onTargetChange(value)


  return (
    <div className="page reports-page">
      <PageTitle eyebrow="Готовы к печати" title="Отчёты" description="Сформируйте отчёт по классу или отдельному ученику с результатами и рекомендациями." action={<button className="button button-secondary" onClick={() => window.print()}><Printer size={17} />Печать / PDF</button>} />
      <section className="panel report-controls no-print">
        <label><span><UserRound size={15} />Объект отчёта</span><select value={target} onChange={(e) => changeTarget(e.target.value)}><option value="class">Весь 8‑А класс</option>{students.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <label><span><CalendarDays size={15} />Период</span><select value={period} onChange={(e) => setPeriod(e.target.value)}><option value="current">Текущая четверть</option><option value="month">Последний месяц</option><option value="work">Только контрольная №3</option></select></label>
        <div className="report-ready"><span /><p>Отчёт сформирован автоматически<br /><small>Данные обновлены только что</small></p></div>
      </section>

      <article className="report-sheet">
        <header className="report-sheet-header"><div className="report-brand"><FileText size={25} /><span>Balance Stage</span></div><span>Демонстрационный отчёт</span></header>
        {student ? (
          <>
            <div className="report-title"><div><span>Индивидуальный отчёт</span><h2>{student.name}</h2><p>8‑А класс · Алгебра · {period === 'month' ? 'последний месяц' : period === 'work' ? 'контрольная работа №3' : 'текущая четверть'}</p></div><Avatar initials={student.initials} /></div>
            <div className="report-metrics"><div><span>Средний результат</span><strong>{student.average}%</strong></div><div><span>Последняя работа</span><strong>{student.lastScore}%</strong></div><div><span>Динамика</span><strong>{student.progress > 0 ? '+' : ''}{student.progress}%</strong></div><div><span>Состояние</span><StatusPill status={student.status} /></div></div>
            <section className="report-section"><h3>Освоение тем</h3><div className="report-topic-grid">{student.topics.map((topic) => <div key={topic.name}><div><span>{topic.name}</span><b>{topic.value}%</b></div><ProgressBar value={topic.value} tone={topic.value < 60 ? 'coral' : 'dark'} /></div>)}</div></section>
            <section className="report-section report-conclusions"><div><h3>Сильные стороны</h3><p>{student.strong.join(', ')}.</p></div><div><h3>Рекомендации</h3><p>Отработать темы: {student.weak.join(', ')}. После короткой серии заданий провести повторную диагностику.</p></div></section>
          </>
        ) : (
          <>
            <div className="report-title"><div><span>Сводный отчёт</span><h2>Успеваемость 8‑А класса</h2><p>Алгебра · {period === 'month' ? 'последний месяц' : period === 'work' ? 'контрольная работа №3' : 'текущая четверть'}</p></div><School size={36} /></div>
            <div className="report-metrics"><div><span>Средний результат</span><strong>78%</strong></div><div><span>Проверено работ</span><strong>24/26</strong></div><div><span>Есть положительная динамика</span><strong>5 из 8</strong></div><div><span>Нужна поддержка</span><strong>3 ученика</strong></div></div>
            <section className="report-section"><h3>Результаты учеников</h3><div className="report-table-wrap"><table><thead><tr><th>Ученик</th><th>Средний</th><th>Последняя работа</th><th>Динамика</th><th>Зоны роста</th></tr></thead><tbody>{students.map((item) => <tr key={item.id}><td>{item.name}</td><td>{item.average}%</td><td>{item.lastScore}%</td><td>{item.progress > 0 ? '+' : ''}{item.progress}%</td><td>{item.weak.join(', ')}</td></tr>)}</tbody></table></div></section>
            <section className="report-section report-conclusions"><div><h3>Общий вывод</h3><p>Класс улучшил средний результат на 6 процентных пунктов относительно прошлой работы.</p></div><div><h3>Следующий шаг</h3><p>Провести общую отработку дробей и назначить индивидуальные серии трём ученикам.</p></div></section>
          </>
        )}
        <footer className="report-footer"><span>Сформировано в Balance Stage · 02.12.2026</span><span>Страница 1</span></footer>
      </article>
    </div>
  )
}
