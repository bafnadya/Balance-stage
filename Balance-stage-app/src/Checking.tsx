import { useMemo, useState } from 'react'
import { ArrowRight, Check, CheckCircle2, Circle, FileCheck2, RotateCcw, Save, Sparkles, X } from 'lucide-react'
import { answerPresets, controlQuestions, type Student } from '../data'
import { Avatar, PageTitle } from './UI'

type CheckingProps = {
  students: Student[]
  onSave: (studentId: string, score: number) => void
  onPractice: (studentId: string, topic?: string) => void
}

type CheckState = boolean | null

const normalize = (value: string) => value.trim().toLowerCase().replace(/\s+/g, '').replace(',', '.').replace('−', '-')

export default function Checking({ students, onSave, onPractice }: CheckingProps) {
  const [studentId, setStudentId] = useState('s3')
  const [answers, setAnswers] = useState<string[]>(answerPresets.s3)
  const [checks, setChecks] = useState<CheckState[]>(controlQuestions.map(() => null))
  const [checked, setChecked] = useState(false)
  const [saved, setSaved] = useState(false)
  const student = students.find((item) => item.id === studentId) || students[0]

  const changeStudent = (nextId: string) => {
    setStudentId(nextId)
    setAnswers(answerPresets[nextId] || controlQuestions.map(() => ''))
    setChecks(controlQuestions.map(() => null))
    setChecked(false)
    setSaved(false)
  }

  const correctCount = checks.filter(Boolean).length
  const score = Math.round((correctCount / controlQuestions.length) * 100)
  const grade = score >= 90 ? 5 : score >= 70 ? 4 : score >= 50 ? 3 : 2
  const wrongTopics = useMemo(() => Array.from(new Set(controlQuestions.filter((_, index) => checks[index] === false).map((question) => question.topic))), [checks])

  const runCheck = () => {
    setChecks(controlQuestions.map((question, index) => normalize(answers[index] || '') === normalize(question.answer)))
    setChecked(true)
    setSaved(false)
  }

  const updateAnswer = (index: number, value: string) => {
    setAnswers((current) => current.map((answer, answerIndex) => answerIndex === index ? value : answer))
    if (checked) {
      setChecks((current) => current.map((_, checkIndex) => checkIndex === index ? null : current[checkIndex]))
    }
  }

  const override = (index: number, result: boolean) => {
    setChecks((current) => current.map((check, checkIndex) => checkIndex === index ? result : check))
    setSaved(false)
  }

  const reset = () => {
    setAnswers(answerPresets[studentId] || controlQuestions.map(() => ''))
    setChecks(controlQuestions.map(() => null))
    setChecked(false)
    setSaved(false)
  }

  return (
    <div className="page checking-page">
      <PageTitle eyebrow="Контрольная работа №3" title="Проверка работы" description="Сверьте ответы с эталоном, при необходимости скорректируйте результат и сохраните его." action={<button className="button button-ghost" onClick={reset}><RotateCcw size={17} />Сбросить</button>} />

      <section className="checking-setup panel">
        <div className="setup-field"><span>Работа</span><div className="work-selector" aria-label="Выбранная контрольная работа"><FileCheck2 size={18} /><span><strong>Линейные уравнения</strong><small>6 заданий · базовый уровень</small></span></div></div>
        <label className="setup-field"><span>Ученик</span><select value={studentId} onChange={(e) => changeStudent(e.target.value)}>{students.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
        <div className="setup-student"><Avatar initials={student.initials} /><div><strong>{student.shortName}</strong><span>Прошлый результат: {student.lastScore}%</span></div></div>
      </section>

      <div className="checking-layout">
        <section className="panel answers-panel">
          <div className="panel-heading"><div><h2>Ответы ученика</h2><p>Дроби можно записывать через запятую или точку</p></div><span className="panel-badge">6 заданий</span></div>
          <div className="answers-list">
            {controlQuestions.map((question, index) => {
              const status = checks[index]
              return (
                <article className={`answer-row ${status === true ? 'is-correct' : status === false ? 'is-wrong' : ''}`} key={question.id}>
                  <span className="question-number">{question.id}</span>
                  <div className="question-body"><span className="question-topic">{question.topic}</span><h3>{question.text}</h3></div>
                  <label className="answer-input"><span>Ответ</span><input value={answers[index] || ''} onChange={(e) => updateAnswer(index, e.target.value)} placeholder="—" aria-label={`Ответ на задание ${question.id}`} /></label>
                  <div className="expected-answer"><span>Верный ответ</span><b>{question.answer.replace('-', '−')}</b></div>
                  <div className="check-result">
                    {status === null ? <span className="not-checked"><Circle size={18} />{checked ? 'Перепроверить' : 'Не проверено'}</span> : status ? <span className="correct-label"><CheckCircle2 size={18} />Верно</span> : <span className="wrong-label"><X size={18} />Ошибка</span>}
                    {checked && <div className="manual-check" aria-label="Ручная коррекция"><button className={status === true ? 'selected' : ''} onClick={() => override(index, true)} title="Отметить как верное"><Check size={14} /></button><button className={status === false ? 'selected' : ''} onClick={() => override(index, false)} title="Отметить как ошибку"><X size={14} /></button></div>}
                  </div>
                  {status === false && <div className="error-explanation"><span>Тип ошибки</span>{question.error}</div>}
                </article>
              )
            })}
          </div>
          {!checked && <div className="check-footer"><p>Автопроверка сравнивает записанные ответы с эталоном.</p><button className="button button-primary" onClick={runCheck}><Sparkles size={18} />Проверить автоматически</button></div>}
        </section>

        <aside className={`panel result-panel ${checked ? 'ready' : ''}`}>
          {!checked ? (
            <div className="empty-result"><span className="empty-result-icon"><FileCheck2 size={30} /></span><h2>Результат появится здесь</h2><p>Запустите автопроверку — система сравнит ответы, найдёт ошибки и предложит практику.</p><div className="result-steps"><span><i>1</i>Сверка ответов</span><span><i>2</i>Анализ ошибок</span><span><i>3</i>Подбор заданий</span></div></div>
          ) : (
            <>
              <div className="result-heading"><span>Результат проверки</span>{saved && <b className="saved-badge"><Check size={13} />Сохранено</b>}</div>
              <div className="result-score"><div><strong>{score}</strong><span>%</span></div><span className="grade-badge">Оценка {grade}</span></div>
              <div className="result-fraction"><span><Check size={16} />Верно: {correctCount}</span><span><X size={16} />Ошибки: {controlQuestions.length - correctCount}</span></div>
              {wrongTopics.length > 0 ? <div className="result-gaps"><h3>Что стоит отработать</h3>{wrongTopics.map((topic) => <button key={topic} onClick={() => onPractice(studentId, topic)}>{topic}<ArrowRight size={14} /></button>)}</div> : <div className="all-correct"><CheckCircle2 size={22} /><div><strong>Все задания решены верно</strong><p>Можно предложить задания повышенного уровня.</p></div></div>}
              <div className="result-actions"><button className="button button-secondary" onClick={runCheck}><RotateCcw size={16} />Перепроверить</button><button className="button button-primary" disabled={saved} onClick={() => { onSave(studentId, score); setSaved(true) }}><Save size={16} />{saved ? 'Результат сохранён' : 'Сохранить результат'}</button>{wrongTopics.length > 0 && <button className="button button-mint" onClick={() => onPractice(studentId, wrongTopics[0])}>Подобрать практику<ArrowRight size={16} /></button>}</div>
            </>
          )}
        </aside>
      </div>
    </div>
  )
}
