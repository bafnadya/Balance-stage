import {useState} from 'react'
import {Modal} from './UI'
import {prepare,readRows,type Draft,type Entry} from '../lib/mesh'
import type {Task} from '../data'

export default function Mesh({draft,tasks,close,save}:{draft:Draft|null,tasks:Task[],close:()=>void,save:(items:Entry[])=>void}){
  const [file,setFile]=useState(false)
  const [message,setMessage]=useState(draft?.error||'')
  const [preview,setPreview]=useState<ReturnType<typeof prepare>>()
  const [busy,setBusy]=useState(false)
  return <Modal title="Из Библиотеки МЭШ" wide onClose={close}>
    <div className="mesh-tools">
      <button className={'button '+(!file?'button-dark':'button-secondary')} onClick={()=>{setFile(false);setMessage('');setPreview(undefined)}}>Одно задание</button>
      <button className={'button '+(file?'button-dark':'button-secondary')} onClick={()=>{setFile(true);setMessage('');setPreview(undefined)}}>CSV или JSON</button>
      <a href="https://uchebnik.mos.ru/" target="_blank" rel="noreferrer">Открыть библиотеку ↗</a>
    </div>
    {!file?<form className="manual-task-form" onSubmit={e=>{
      e.preventDefault()
      const result=prepare([Object.fromEntries(new FormData(e.currentTarget))],tasks)
      if(result.errors.length)setMessage(result.errors[0])
      else save(result.valid)
    }}>
      <p>Выделите условие в МЭШ и выберите «В банк заданий „Мелок“» в контекстном меню расширения или вставьте текст и ссылку вручную. Сверьте формулы и ответ с оригиналом.</p>
      <label>Ссылка на материал МЭШ<input name="source" required type="url" defaultValue={draft?.source} placeholder="https://uchebnik.mos.ru/material/…"/></label>
      <label>Условие<textarea name="text" required rows={3} defaultValue={draft?.text}/></label>
      <div className="form-grid-two">
        <label>Предмет<input name="subject" required defaultValue="Математика"/></label>
        <label>Класс<input name="grade" type="number" min="1" max="11" required placeholder="8"/></label>
        <label>Тема<input name="topic" list="mesh-topics" required placeholder="Выберите тему или введите новую"/></label>
        <datalist id="mesh-topics">{[...new Set(tasks.map(t=>t.topic))].map(t=><option key={t} value={t}/>)}</datalist>
        <label>Номер<input name="number" required placeholder="№ 1"/></label>
        <label>Тип ответа<select name="answerType">{['Число','Слово','Вариант','Последовательность'].map(v=><option key={v}>{v}</option>)}</select></label>
        <label>Эталонный ответ<input name="answer" required/></label>
        <label>Сложность<select name="difficulty"><option>Базовый</option><option>Повышенный</option></select></label>
      </div>
      {message&&<p role="alert">{message}</p>}
      <button className="button button-primary">Сохранить в банк</button>
    </form>:<div className="manual-task-form">
      <p>Подготовьте таблицу по шаблону проекта. Одна строка соответствует одному заданию. Нужна ссылка на материал для каждой строки.</p>
      <a className="mesh-link" href="./mesh.csv" download>Скачать шаблон CSV</a>
      <input type="file" accept=".csv,.json" disabled={busy} onChange={async e=>{
        const f=e.target.files?.[0];e.target.value=''
        setPreview(undefined);setMessage('')
        if(!f)return
        setBusy(true)
        try{
          if(f.size>1000000)throw Error('Размер файла превышает 1 МБ.')
          setPreview(prepare(readRows(f.name,await f.text()),tasks))
        }catch(err){setMessage(err instanceof Error?err.message:'Ошибка чтения файла')}
        finally{setBusy(false)}
      }}/>
      {preview&&<>
        <strong>К добавлению — {preview.valid.length}. Пропущено — {preview.errors.length}.</strong>
        <div className="mesh-preview">{preview.errors.map(e=><p key={e} role="alert">{e}</p>)}
        {preview.valid.map((t,i)=><p key={i}><b>{t.number} · {t.topic} · {t.grade} класс</b><br/>{t.text} — {t.answer}</p>)}</div>
        <button disabled={!preview.valid.length} className="button button-primary" onClick={()=>save(preview.valid)}>Добавить проверенные задания</button>
      </>}
      {message&&<p role="alert">{message}</p>}
    </div>}
  </Modal>
}
