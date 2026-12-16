import { useState } from 'react'
import { ArrowRight, CheckCircle2, Lightbulb, Target, TrendingUp, UsersRound } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { classTopics, type Student } from '../data'
import { Avatar, PageTitle, ProgressBar, StatusPill } from './UI'

type AnalyticsProps = {
  students: Student[]
  selectedStudentId: string
  onSelectStudent: (id: string) => void
  onPractice: (id: string, topic?: string) => void
}

const tooltipStyle = { background: '#fffefd', border: '1px solid #e5e2da', borderRadius: '12px', color: '#21221f', fontSize: '13px' }
const errorData = [{ name: 'Знаки', value: 34 }, { name: 'Алгоритм', value: 28 }, { name: 'Вычисления', value: 23 }, { name: 'Дроби', value: 15 }]
const errorColors = ['#ea4467', '#2b2926', '#c6b3a2', '#9dc96d']

export default function Analytics({ students, selectedStudentId, onSelectStudent, onPractice }: AnalyticsProps) {
  const [mode, setMode] = useState<'student' | 'class'>('student')
  const student = students.find((item) => item.id === selectedStudentId) || students[0]

  return (
    <div className="page analytics-page">
      <PageTitle eyebrow="По результатам контрольной №3" title="Аналитика" description="Сильные стороны, устойчивые ошибки и темы, которым нужно уделить внимание." action={<div className="segmented-control" role="tablist" aria-label="Режим аналитики"><button role="tab" aria-selected={mode === 'student'} className={mode === 'student' ? 'active' : ''} onClick={() => setMode('student')}>Ученик</button><button role="tab" aria-selected={mode === 'class'} className={mode === 'class' ? 'active' : ''} onClick={() => setMode('class')}>Весь класс</button></div>} />

      {mode === 'student' ? (
        <>
          <section className="panel analytics-student-bar">
            <div className="analytics-student"><Avatar initials={student.initials} /><div><label>Аналитика ученика<select value={student.id} onChange={(e) => onSelectStudent(e.target.value)}>{students.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label><StatusPill status={student.status} /></div></div>
            <div className="analytics-kpi"><span>Средний результат</span><strong>{student.average}%</strong></div>
            <div className="analytics-kpi"><span>Динамика</span><strong className={student.progress < 0 ? 'negative' : 'positive'}>{student.progress > 0 ? '+' : ''}{student.progress}%</strong></div>
            <button className="button button-primary" onClick={() => onPractice(student.id, student.weak[0])}><Target size={17} />Подобрать практику</button>
          </section>

          <section className="analytics-grid">
            <article className="panel student-history-panel">
              <div className="panel-heading"><div><h2>Динамика результатов</h2><p>От диагностики к текущей работе</p></div><TrendingUp size={21} /></div>
              <div className="analytics-chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={student.history} margin={{ top: 16, right: 36, left: -24, bottom: 0 }}><CartesianGrid vertical={false} stroke="#e9e6de" strokeDasharray="4 5" /><XAxis dataKey="work" axisLine={false} tickLine={false} tick={{ fill: '#6d6e67', fontSize: 11 }} interval={0} dy={9} /><YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#6d6e67', fontSize: 12 }} /><Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, 'Результат']} /><Line isAnimationActive={false} type="monotone" dataKey="score" stroke="#2b2926" strokeWidth={3} dot={{ fill: '#e7fec7', stroke: '#2b2926', strokeWidth: 2, r: 5 }} activeDot={{ r: 6 }} /></LineChart></ResponsiveContainer></div>
            </article>

            <article className="panel student-topics-panel">
              <div className="panel-heading"><div><h2>Карта освоения тем</h2><p>Результат по каждому направлению</p></div></div>
              <div className="analytics-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={student.topics} layout="vertical" margin={{ top: 4, right: 24, left: 6, bottom: 0 }}><CartesianGrid horizontal={false} stroke="#e9e6de" strokeDasharray="4 5" /><XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#6d6e67', fontSize: 12 }} unit="%" /><YAxis type="category" dataKey="name" axisLine={false} tickLine={false} width={85} tick={{ fill: '#3f413b', fontSize: 12 }} /><Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, 'Освоение']} /><Bar isAnimationActive={false} dataKey="value" radius={[0, 7, 7, 0]} barSize={20}>{student.topics.map((topic) => <Cell key={topic.name} fill={topic.value < 60 ? '#ea4467' : '#b8e788'} />)}</Bar></BarChart></ResponsiveContainer></div>
            </article>

            <article className="panel observations-panel strengths-panel">
              <span className="observation-icon"><CheckCircle2 size={22} /></span><h2>Опорные навыки</h2><p>Эти темы ученик решает уверенно и может использовать их как опору.</p>
              <div className="skill-tags">{student.strong.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </article>
            <article className="panel observations-panel gaps-panel">
              <span className="observation-icon"><Lightbulb size={22} /></span><h2>Зоны роста</h2><p>Начните с короткой серии заданий, затем проведите повторную диагностику.</p>
              <div className="gap-list">{student.weak.map((skill) => <button key={skill} onClick={() => onPractice(student.id, skill)}><span>{skill}</span><ArrowRight size={16} /></button>)}</div>
            </article>
          </section>
        </>
      ) : (
        <>
          <section className="class-summary-banner"><div><UsersRound size={28} /><span><strong>8‑А класс</strong><small>26 учеников · 24 работы проверено</small></span></div><p>Класс увереннее решает уравнения, но дроби и функции остаются общими зонами роста.</p><button className="button button-dark" onClick={() => onPractice('class', 'Дроби')}>Практика для класса<ArrowRight size={17} /></button></section>
          <section className="class-analytics-grid">
            <article className="panel class-topics-chart"><div className="panel-heading"><div><h2>Освоение тем классом</h2><p>Средний процент верных решений</p></div></div><div className="analytics-chart tall"><ResponsiveContainer width="100%" height="100%"><BarChart data={classTopics} margin={{ top: 16, right: 12, left: -24, bottom: 18 }}><CartesianGrid vertical={false} stroke="#e9e6de" strokeDasharray="4 5" /><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6d6e67', fontSize: 11 }} interval={0} angle={-12} textAnchor="end" /><YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#6d6e67', fontSize: 12 }} unit="%" /><Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, 'Освоение']} /><Bar isAnimationActive={false} dataKey="value" radius={[7, 7, 0, 0]} barSize={35}>{classTopics.map((topic) => <Cell key={topic.name} fill={topic.value < 60 ? '#ea4467' : '#b8e788'} />)}</Bar></BarChart></ResponsiveContainer></div></article>
            <article className="panel errors-chart"><div className="panel-heading"><div><h2>Структура ошибок</h2><p>По всем проверенным работам</p></div></div><div className="donut-wrap"><div className="donut-chart"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie isAnimationActive={false} data={errorData} dataKey="value" innerRadius={57} outerRadius={78} paddingAngle={4} stroke="none">{errorData.map((item, index) => <Cell key={item.name} fill={errorColors[index]} />)}</Pie><Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, 'Доля']} /></PieChart></ResponsiveContainer><div><strong>74</strong><span>ошибки</span></div></div><div className="donut-legend">{errorData.map((item, index) => <div key={item.name}><i style={{ background: errorColors[index] }} /><span>{item.name}</span><b>{item.value}%</b></div>)}</div></div></article>
            <article className="panel class-attention-list"><div className="panel-heading"><div><h2>Персональные маршруты</h2><p>Ученики с наибольшим числом пробелов</p></div></div>{students.filter((item) => item.status === 'attention').map((item) => <div className="route-student" key={item.id}><Avatar initials={item.initials} small /><div><strong>{item.shortName}</strong><span>{item.weak.join(' · ')}</span><ProgressBar value={item.average} tone="coral" /></div><button className="button button-small button-secondary" onClick={() => { onSelectStudent(item.id); setMode('student') }}>Подробнее</button></div>)}</article>
          </section>
        </>
      )}
    </div>
  )
}
