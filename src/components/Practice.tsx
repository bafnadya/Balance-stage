import { useMemo, useState } from 'react'
import { BookOpenCheck, Check, CheckCircle2, ClipboardList, Download, ListChecks, Plus, Printer, Target } from 'lucide-react'
import type { Student, Task } from '../data'
import { EmptyState, PageTitle } from './UI'
import { downloadFile } from '../lib/download'

type PracticeProps = {
  students: Student[]
  tasks: Task[]
  studentId: string
  initialTopic?: string
  onStudentChange: (id: string) => void
  onNotify: (message: string) => void
}

export default function Practice({ students, tasks, studentId, initialTopic, onStudentChange, onNotify }: PracticeProps) {
  const student = students.find((item) => item.id === studentId) || students[0]
  const [topic, setTopic] = useState(initialTopic || student.weak[0])
  const [difficulty, setDifficulty] = useState('all')
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [plan, setPlan] = useState<Task[]>([])
  const topics = useMemo(() => Array.from(new Set([...student.weak, ...tasks.map((task) => task.topic)])), [student, tasks])

  const recommended = tasks.filter((task) => task.topic === topic && (difficulty === 'all' || task.difficulty === difficulty))
  const isClass = studentId === 'class'
  const targetName = isClass ? '8‑А класс' : student.shortName

  const toggle = (id: string) => {
    setSelected((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const addToPlan = () => {
    const chosen = tasks.filter((task) => selected.has(task.id))
    setPlan((current) => {
      const existing = new Set(current.map((task) => task.id))
      return [...current, ...chosen.filter((task) => !existing.has(task.id))]
    })
    onNotify(`${chosen.length} заданий добавлено в план`)
    setSelected(new Set())
  }

  const exportPlan = (answers=false) => {
    const lines = [
      `Balance Stage — индивидуальная практика`,
      `Кому: ${targetName}`,
      `Тема: ${topic}`,
      '',
      ...plan.flatMap((task, index) => [`${index + 1}. [${task.number}] ${task.text}`, ...(task.source?[task.source]:[]),...(answers?[`   Ответ: ${task.answer}`]:[]), '']),
    ]
    downloadFile(`Balance Stage — ${topic}${answers?" — с ответами":""}.txt`, lines.join('\n'))
    onNotify('Подборка заданий скачана')
  }

  return (
    <div className="page practice-page">
      <PageTitle eyebrow="Персональные рекомендации" title="Практика по пробелам" description="Соберите короткую серию заданий по конкретной теме и сохраните готовую подборку." />
      <section className="panel practice-controls">
        <label><span>Кому</span><select value={studentId} onChange={(e) => onStudentChange(e.target.value)}><option value="class">Весь 8‑А класс</option>{students.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
        <label><span>Тема для отработки</span><select value={topic} onChange={(e) => { setTopic(e.target.value); setSelected(new Set()) }}>{topics.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span>Сложность</span><select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}><option value="all">Любая</option><option>Базовый</option><option>Повышенный</option></select></label>
        <div className="recommendation-reason"><Target size={20} /><span>Рекомендовано по ошибкам<br /><strong>{isClass ? 'в работах класса' : `в работе ученика`}</strong></span></div>
      </section>

      <div className="practice-layout">
        <section>
          <div className="practice-list-heading"><div><h2>Рекомендованные задания</h2><p>{topic} · найдено {recommended.length}</p></div>{recommended.length > 0 && <button className="text-button" onClick={() => setSelected(new Set(recommended.map((task) => task.id)))}>Выбрать все</button>}</div>
          {recommended.length ? <div className="practice-task-list">{recommended.map((task) => (
            <article className={`practice-task ${selected.has(task.id) ? 'selected' : ''}`} key={task.id}>
              <button className="task-check" role="checkbox" aria-checked={selected.has(task.id)} onClick={() => toggle(task.id)} aria-label={`Выбрать задание ${task.number}`}>{selected.has(task.id) ? <Check size={17} /> : <Plus size={17} />}</button>
              <div className="practice-task-body">
  <div className="task-meta">
    <span>{task.number}</span>
    <span>{task.difficulty} уровень</span>
  </div>

  <h3>{task.text}</h3>{task.source&&<a className="mesh-link" href={task.source} target="_blank" rel="noreferrer">Открыть в МЭШ ↗ · {task.grade} класс</a>}

  <details>
    <summary>Показать ответ</summary>
    <p>{task.answer}</p>
  </details>
</div>
            </article>
          ))}</div> : <EmptyState title="Под этот фильтр заданий нет" text="Измените уровень сложности или добавьте задания в банк." />}
          {recommended.length > 0 && <div className="practice-selection-bar"><span><ListChecks size={18} />Выбрано: <strong>{selected.size}</strong></span><button className="button button-primary" disabled={selected.size === 0} onClick={addToPlan}><Plus size={17} />Добавить в план</button></div>}
        </section>

        <aside className="panel practice-plan">
          <div className="panel-heading"><div><h2>План занятия</h2><p>{targetName}</p></div><ClipboardList size={22} /></div>
          {plan.length === 0 ? <div className="plan-empty"><BookOpenCheck size={30} /><h3>Пока пусто</h3><p>Выберите задания слева — здесь появится готовая подборка.</p></div> : <>
            <div className="plan-summary"><span><CheckCircle2 size={17} />{plan.length} заданий</span><span>≈ {plan.length * 4} минут</span></div>
            <ol className="plan-list">{plan.map((task) => <li key={task.id}><div><span>{task.number}</span><p>{task.text}</p></div><button className="icon-button" onClick={() => setPlan((current) => current.filter((item) => item.id !== task.id))} aria-label={`Удалить ${task.number} из плана`}>×</button></li>)}</ol>
            <div className="plan-actions"><button className="button button-primary" onClick={()=>exportPlan()}><Download size={17} />Для ученика</button><button className="button button-secondary" onClick={()=>exportPlan(true)}>С ответами</button><button className="button button-secondary" onClick={() => window.print()}><Printer size={17} />Печать</button></div>
          </>}
        </aside>
      </div>
    </div>
  )
}
