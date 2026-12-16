import { ArrowRight, ArrowUp, BookOpenCheck, CheckCircle2, Clock3, FileCheck2, Lightbulb, UserRound } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { classHistory, classTopics, type Student } from '../data'
import { Avatar, PageTitle, ProgressBar, TextLink } from './UI'

type DashboardProps = {
  profileName: string
  students: Student[]
  onNavigate: (view: 'checking' | 'analytics' | 'practice' | 'reports') => void
  onStudent: (id: string) => void
}

const tooltipStyle = { background: '#fffefd', border: '1px solid #e5e2da', borderRadius: '12px', color: '#21221f', fontSize: '13px' }

export default function Dashboard({ profileName, students, onNavigate, onStudent }: DashboardProps) {
  const nameParts = profileName.trim().split(/\s+/)
  const firstName = (nameParts.length >= 3 ? nameParts[1] : nameParts[0]) || 'Учитель'
  const attention = students.filter((student) => student.status === 'attention')

  return (
    <div className="page dashboard-page">
      <PageTitle
        eyebrow="Среда, 2 декабря"
        title={`Добрый день, ${firstName}!`}
        description="Вот что происходит в 8‑А классе и где сегодня нужна ваша помощь."
        action={<button className="button button-primary" onClick={() => onNavigate('checking')}><FileCheck2 size={18} />Проверить работу</button>}
      />

      <section className="metrics-grid" aria-label="Основные показатели">
        <article className="metric-card">
          <div className="metric-label"><span>Средний результат</span><BarChart3Icon /></div>
          <strong>78<span>%</span></strong>
          <span className="metric-change positive"><ArrowUp size={14} /> 6% к прошлой работе</span>
        </article>
        <article className="metric-card">
          <div className="metric-label"><span>Работы проверены</span><CheckCircle2 size={20} /></div>
          <strong>24<span>/26</span></strong>
          <span className="metric-note">Осталось 2 работы</span>
        </article>
        <article className="metric-card">
          <div className="metric-label"><span>Требуют внимания</span><UserRound size={20} /></div>
          <strong>{attention.length}<span> ученика</span></strong>
          <button className="metric-link" onClick={() => onNavigate('analytics')}>Посмотреть аналитику<ArrowRight size={14} /></button>
        </article>
        <article className="metric-card saved-time-card">
          <div className="metric-label"><span>Сэкономлено</span><Clock3 size={20} /></div>
          <strong>3<span> ч</span> 20<span> мин</span></strong>
          <span className="metric-note">Оценка по демоданным</span>
        </article>
      </section>

      <section className="dashboard-bento">
        <article className="panel progress-chart-panel">
          <div className="panel-heading">
            <div><h2>Успеваемость класса</h2><p>Средний балл по последним четырём работам</p></div>
            <span className="panel-badge">8‑А · Алгебра</span>
          </div>
          <div className="chart-legend"><span><i className="legend-current" />Текущий класс</span><span><i className="legend-previous" />Прошлый период</span></div>
          <div className="main-chart" aria-label="График среднего балла класса">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={classHistory} margin={{ top: 12, right: 26, left: -18, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#e9e6de" strokeDasharray="4 5" />
                <XAxis dataKey="work" axisLine={false} tickLine={false} tick={{ fill: '#6d6e67', fontSize: 11 }} interval={0} dy={9} />
                <YAxis domain={[40, 100]} axisLine={false} tickLine={false} tick={{ fill: '#6d6e67', fontSize: 12 }} ticks={[40, 60, 80, 100]} />
                <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, '']} />
                <Area isAnimationActive={false} type="monotone" dataKey="previous" name="Прошлый период" stroke="#b9b5aa" strokeWidth={2} fill="transparent" strokeDasharray="5 5" activeDot={{ r: 4 }} />
                <Area isAnimationActive={false} type="monotone" dataKey="average" name="Текущий класс" stroke="#2b2926" strokeWidth={3} fill="#e7fec7" fillOpacity={0.55} activeDot={{ r: 5, fill: '#2b2926', stroke: '#fcfbfa', strokeWidth: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel insight-panel">
          <div className="insight-icon"><Lightbulb size={23} /></div>
          <span className="panel-overline">Главный фокус недели</span>
          <h2>Дроби пока даются классу труднее всего</h2>
          <p>Среднее освоение темы — <strong>57%</strong>. Ошибки чаще всего связаны с приведением к общему знаменателю.</p>
          <div className="insight-stat"><strong>7</strong><span>заданий<br />для отработки</span></div>
          <button className="button button-dark" onClick={() => onNavigate('practice')}>Собрать практику<ArrowRight size={17} /></button>
        </article>

        <article className="panel topics-panel">
          <div className="panel-heading"><div><h2>Освоение тем</h2><p>По результатам контрольной №3</p></div><BookOpenCheck size={21} /></div>
          <div className="topic-bars">
            {classTopics.map((topic) => (
              <div className="topic-row" key={topic.name}>
                <div><span>{topic.name}</span><b>{topic.value}%</b></div>
                <ProgressBar value={topic.value} tone={topic.value < 60 ? 'coral' : 'dark'} />
              </div>
            ))}
          </div>
        </article>

        <article className="panel attention-panel">
          <div className="panel-heading"><div><h2>Стоит обратить внимание</h2><p>Персональные рекомендации готовы</p></div><span className="count-badge">{attention.length}</span></div>
          <div className="attention-list">
            {attention.map((student) => (
              <button className="attention-student" key={student.id} onClick={() => onStudent(student.id)}>
                <Avatar initials={student.initials} small />
                <span><strong>{student.shortName}</strong><small>{student.weak.join(' · ')}</small></span>
                <span className="attention-score">{student.lastScore}%<ArrowRight size={15} /></span>
              </button>
            ))}
          </div>
          <TextLink onClick={() => onNavigate('analytics')}>Вся аналитика по классу</TextLink>
        </article>
      </section>
      <p className="demo-disclaimer">Показатели и ученики на этом экране — демонстрационные данные для знакомства с прототипом.</p>
    </div>
  )
}

function BarChart3Icon() {
  return <span className="tiny-bars" aria-hidden="true"><i /><i /><i /></span>
}
