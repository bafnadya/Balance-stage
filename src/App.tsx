import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { BarChart3, BookOpen, ChevronRight, ClipboardCheck, FileBarChart, FileCheck2, GraduationCap, LayoutDashboard, LogOut, Menu, Target, UsersRound, X } from 'lucide-react'
import { Toaster, toast } from 'sonner'
import Auth, { type Profile } from './components/Auth'
import Dashboard from './components/Dashboard'
import Students from './components/Students'
import Checking from './components/Checking'
import Analytics from './components/Analytics'
import Practice from './components/Practice'
import TaskBank from './components/TaskBank'
import Reports from './components/Reports'
import { Logo } from './components/UI'
import { studentsSeed, tasksSeed, type Student, type Task } from './data'
import './App.css'

import {readDraft} from './lib/mesh'
const initialDraft = readDraft()
type View = 'overview' | 'students' | 'checking' | 'analytics' | 'practice' | 'bank' | 'reports'

const navItems: { id: View; label: string; icon: typeof LayoutDashboard; group?: string }[] = [
  { id: 'overview', label: 'Обзор', icon: LayoutDashboard },
  { id: 'students', label: 'Успеваемость', icon: UsersRound },
  { id: 'checking', label: 'Проверка работ', icon: FileCheck2 },
  { id: 'analytics', label: 'Аналитика', icon: BarChart3 },
  { id: 'practice', label: 'Практика', icon: Target },
  { id: 'bank', label: 'Банк заданий', icon: BookOpen, group: 'Материалы' },
  { id: 'reports', label: 'Отчёты', icon: FileBarChart },
]

const pageNames: Record<View, string> = { overview: 'Обзор', students: 'Успеваемость', checking: 'Проверка работ', analytics: 'Аналитика', practice: 'Практика', bank: 'Банк заданий', reports: 'Отчёты' }

function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) as T : fallback
  } catch {
    return fallback
  }
}

export default function App() {
  const [profile, setProfile] = useState<Profile | null>(() => readStorage<Profile | null>('balance-stage-session', null))
  const [view, setView] = useState<View>(initialDraft?'bank':'overview')
  const [draft,setDraft]=useState(initialDraft)
  const [students, setStudents] = useState<Student[]>(() => readStorage('balance-stage-students', studentsSeed))
  const [tasks, setTasks] = useState<Task[]>(() => readStorage('balance-stage-tasks', tasksSeed))
  const [selectedStudentId, setSelectedStudentId] = useState('s3')
  const [practiceStudentId, setPracticeStudentId] = useState('s3')
  const [practiceTopic, setPracticeTopic] = useState<string | undefined>()
  const [reportTarget, setReportTarget] = useState('class')
  const [mobileMenu, setMobileMenu] = useState(false)

  useEffect(() => localStorage.setItem('balance-stage-students', JSON.stringify(students)), [students])
  useEffect(() => {
    const refresh = (event: StorageEvent) => {
      if(event.key==='balance-stage-tasks') setTasks(readStorage('balance-stage-tasks',tasksSeed))
    }
    window.addEventListener('storage',refresh)
    return ()=>window.removeEventListener('storage',refresh)
  }, [])
  const saveTasks=(next:Task[])=>{
    localStorage.setItem('balance-stage-tasks',JSON.stringify(next))
    setTasks(next)
  }

  const login = (nextProfile: Profile) => {
    localStorage.setItem('balance-stage-session', JSON.stringify(nextProfile))
    setProfile(nextProfile)
  }

  const logout = () => {
    localStorage.removeItem('balance-stage-session')
    setProfile(null)
    setView('overview')
    setMobileMenu(false)
  }

  const navigate = (next: View) => {
    const update = () => flushSync(() => setView(next))
    const documentWithTransitions = document as Document & { startViewTransition?: (callback: () => void) => void }
    if (documentWithTransitions.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      documentWithTransitions.startViewTransition(update)
    } else {
      update()
    }
    setMobileMenu(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openAnalytics = (id: string) => {
    setSelectedStudentId(id)
    navigate('analytics')
  }

  const openReport = (id: string) => {
    setReportTarget(id)
    navigate('reports')
  }

  const openPractice = (id: string, topic?: string) => {
    setPracticeStudentId(id)
    setPracticeTopic(topic)
    navigate('practice')
  }

  const saveResult = (studentId: string, score: number) => {
    setStudents((current) => current.map((student) => student.id === studentId ? {
      ...student,
      lastScore: score,
      average: Math.round(student.average * 0.7 + score * 0.3),
      progress: score - student.lastScore,
      status: score < 60 ? 'attention' : score > student.lastScore ? 'growth' : 'stable',
      history: student.history.map((item, index) => index === student.history.length - 1 ? { ...item, score } : item),
    } : student))
    toast.success('Результат сохранён в успеваемости')
  }

  if (!profile) return <><Auth onSuccess={login} /><Toaster position="bottom-right" /></>

  const renderView = () => {
    switch (view) {
      case 'overview': return <Dashboard profileName={profile.fullName} students={students} onNavigate={navigate} onStudent={openAnalytics} />
      case 'students': return <Students students={students} onAnalytics={openAnalytics} onReport={openReport} />
      case 'checking': return <Checking students={students} onSave={saveResult} onPractice={openPractice} />
      case 'analytics': return <Analytics students={students} selectedStudentId={selectedStudentId} onSelectStudent={setSelectedStudentId} onPractice={openPractice} />
      case 'practice': return <Practice key={`${practiceStudentId}-${practiceTopic || ''}`} students={students} tasks={tasks} studentId={practiceStudentId} initialTopic={practiceTopic} onStudentChange={setPracticeStudentId} onNotify={(message) => toast.success(message)} />
      case 'bank': return <TaskBank draft={draft} clearDraft={()=>setDraft(null)} tasks={tasks} onChange={saveTasks} onNotify={(message) => toast.success(message)} />
      case 'reports': return <Reports students={students} initialStudentId={reportTarget} onTargetChange={setReportTarget} onNotify={(message) => toast.success(message)} />
    }
  }

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">Перейти к содержимому</a>
      {mobileMenu && <button className="mobile-nav-backdrop" onClick={() => setMobileMenu(false)} aria-label="Закрыть меню" />}
      <aside className={`sidebar ${mobileMenu ? 'mobile-open' : ''}`}>
        <div className="sidebar-top"><Logo /><button className="icon-button mobile-menu-close" onClick={() => setMobileMenu(false)} aria-label="Закрыть меню"><X size={20} /></button></div>
        <div className="class-switcher"><span className="class-emblem"><GraduationCap size={20} /></span><div><strong>8‑А класс</strong><span>Алгебра · 26 учеников</span></div></div>
        <nav className="main-nav" aria-label="Основная навигация">
          {navItems.map((item) => {
            const Icon = item.icon
            return <div key={item.id}>{item.group && <span className="nav-group-label">{item.group}</span>}<button className={view === item.id ? 'active' : ''} onClick={() => navigate(item.id)} aria-current={view === item.id ? 'page' : undefined}><Icon size={19} /><span>{item.label}</span>{item.id === 'checking' && <i className="nav-count">2</i>}</button></div>
          })}
        </nav>
        <div className="sidebar-note"><ClipboardCheck size={19} /><div><strong>Демонстрационный режим</strong><span>Данные хранятся в этом браузере</span></div></div>
        <div className="sidebar-profile"><span className="profile-avatar">{profile.fullName.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</span><div><strong>{profile.fullName}</strong><span>{profile.position}</span></div><button className="icon-button" onClick={logout} aria-label="Выйти из кабинета" title="Выйти"><LogOut size={18} /></button></div>
      </aside>

      <div className="app-workspace">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-button mobile-menu-button" onClick={() => setMobileMenu(true)} aria-label="Открыть меню"><Menu size={22} /></button><div className="mobile-logo"><Logo compact /><span>Balance Stage</span></div><div className="breadcrumbs"><span>Balance Stage</span><ChevronRight size={14} /><strong>{pageNames[view]}</strong></div></div>
          <div className="topbar-right"><span className="sync-status"><i />Все изменения сохранены</span><span className="demo-chip">Прототип</span></div>
        </header>
        <main id="main-content" className="main-content" key={view}>{renderView()}</main>
      </div>
      <Toaster position="bottom-right" toastOptions={{ style: { background: '#2b2926', color: '#fcfbfa', border: '1px solid #4b4943', borderRadius: '14px' } }} />
    </div>
  )
}
