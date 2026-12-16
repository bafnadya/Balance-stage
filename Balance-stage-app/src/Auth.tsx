import { useState, type FormEvent } from 'react'
import { ArrowRight, BarChart3, Check, Eye, EyeOff, ShieldCheck, Sparkles } from 'lucide-react'

export type Profile = {
  fullName: string
  school: string
  position: string
  login: string
}

type AuthProps = {
  onSuccess: (profile: Profile) => void
}

type Account = Profile & { passwordHash: string }

async function hashPassword(value: string) {
  const bytes = new TextEncoder().encode(value)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

function getAccounts(): Account[] {
  try {
    return JSON.parse(localStorage.getItem('balance-stage-accounts') || '[]') as Account[]
  } catch {
    return []
  }
}

export default function Auth({ onSuccess }: AuthProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState({ fullName: '', school: '', position: 'Учитель математики', login: '', password: '' })

  const update = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
    setError('')
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      if (mode === 'register') {
        if (form.password.length < 6) {
          setError('Пароль должен содержать не менее 6 символов.')
          return
        }
        const accounts = getAccounts()
        if (accounts.some((account) => account.login.toLowerCase() === form.login.trim().toLowerCase()) || form.login.trim().toLowerCase() === 'demo') {
          setError('Такой логин уже используется. Выберите другой.')
          return
        }
        const account: Account = {
          fullName: form.fullName.trim(),
          school: form.school.trim(),
          position: form.position.trim(),
          login: form.login.trim(),
          passwordHash: await hashPassword(form.password),
        }
        localStorage.setItem('balance-stage-accounts', JSON.stringify([...accounts, account]))
        onSuccess({ fullName: account.fullName, school: account.school, position: account.position, login: account.login })
        return
      }

      if (form.login.trim() === 'demo' && form.password === 'demo123') {
        onSuccess({ fullName: 'Елена Сергеевна', school: 'Школа № 1254', position: 'Учитель математики', login: 'demo' })
        return
      }
      const account = getAccounts().find((item) => item.login.toLowerCase() === form.login.trim().toLowerCase())
      if (!account || account.passwordHash !== await hashPassword(form.password)) {
        setError('Не удалось войти. Проверьте логин и пароль.')
        return
      }
      onSuccess({ fullName: account.fullName, school: account.school, position: account.position, login: account.login })
    } finally {
      setBusy(false)
    }
  }

  const switchMode = (next: 'login' | 'register') => {
    setMode(next)
    setError('')
    setForm({ fullName: '', school: '', position: 'Учитель математики', login: '', password: '' })
  }

  return (
    <main className="auth-page">
      <section className="auth-story" aria-label="Возможности Balance Stage">
        <div className="auth-brand"><span>Balance Stage</span></div>
        <div className="auth-story-copy">
          <span className="auth-kicker"><Sparkles size={15} /> Больше времени на обучение</span>
          <h1>От ответа ученика<br />к понятному<br /><em>следующему шагу.</em></h1>
          <p>Проверка работ, аналитика пробелов и персональная практика — в одном спокойном рабочем пространстве.</p>
        </div>
        <div className="auth-preview" aria-hidden="true">
          <div className="auth-preview-top">
            <div><span>8‑А класс</span><strong>Динамика за месяц</strong></div>
            <span className="auth-preview-badge">+13%</span>
          </div>
          <div className="auth-chart">
            {[42, 49, 47, 61, 66, 78].map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}
          </div>
          <div className="auth-preview-bottom"><Check size={17} /><span>Рекомендации готовы для 3 учеников</span></div>
        </div>
        <div className="auth-story-foot"><BarChart3 size={17} /> Данные на экране — демонстрационные</div>
      </section>

      <section className="auth-form-side">
        <div className="auth-mobile-brand"><span>Balance Stage</span></div>
        <div className="auth-form-wrap">
          <div className="auth-tabs" role="tablist" aria-label="Вход или регистрация">
            <button role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'active' : ''} onClick={() => switchMode('login')}>Вход</button>
            <button role="tab" aria-selected={mode === 'register'} className={mode === 'register' ? 'active' : ''} onClick={() => switchMode('register')}>Регистрация</button>
          </div>
          <div className="auth-heading">
            <h2>{mode === 'login' ? 'С возвращением!' : 'Создадим ваш кабинет'}</h2>
            <p>{mode === 'login' ? 'Войдите, чтобы продолжить работу с классом.' : 'Заполните данные — это займёт меньше минуты.'}</p>
          </div>
          <form onSubmit={submit} className="auth-form">
            {mode === 'register' && (
              <>
                <label>Фамилия, имя и отчество<input required autoFocus autoComplete="name" value={form.fullName} onChange={(e) => update('fullName', e.target.value)} placeholder="Иванова Анна Сергеевна" /></label>
                <label>Школа<input required autoComplete="organization" value={form.school} onChange={(e) => update('school', e.target.value)} placeholder="Название или номер школы" /></label>
                <label>Должность<input required value={form.position} onChange={(e) => update('position', e.target.value)} placeholder="Учитель математики" /></label>
              </>
            )}
            <label>Логин<input required autoFocus={mode === 'login'} autoComplete="username" value={form.login} onChange={(e) => update('login', e.target.value)} placeholder={mode === 'login' ? 'Ваш логин' : 'Придумайте логин'} /></label>
            <label>Пароль
              <span className="password-field">
                <input required minLength={6} type={showPassword ? 'text' : 'password'} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={form.password} onChange={(e) => update('password', e.target.value)} placeholder="Не менее 6 символов" />
                <button type="button" className="icon-button password-toggle" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}>{showPassword ? <EyeOff size={19} /> : <Eye size={19} />}</button>
              </span>
            </label>
            {error && <div className="form-error" role="alert">{error}</div>}
            <button className="button button-primary auth-submit" disabled={busy} type="submit">
              {busy ? 'Проверяем…' : mode === 'login' ? 'Войти в кабинет' : 'Зарегистрироваться'}<ArrowRight size={18} />
            </button>
          </form>
          {mode === 'login' && (
            <div className="demo-access">
              <span>Хотите сначала осмотреться?</span>
              <button onClick={() => onSuccess({ fullName: 'Елена Сергеевна', school: 'Школа № 1254', position: 'Учитель математики', login: 'demo' })}>Открыть демо без регистрации</button>
              <small>Логин: <b>demo</b> · Пароль: <b>demo123</b></small>
            </div>
          )}
          <div className="prototype-note"><ShieldCheck size={16} /><span>Интерактивный прототип. Данные сохраняются только в этом браузере; не используйте настоящий пароль.</span></div>
        </div>
      </section>
    </main>
  )
}
