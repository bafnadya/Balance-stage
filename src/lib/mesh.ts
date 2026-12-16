import Papa from 'papaparse'
import type {Task} from '../data'

export type Entry = Omit<Task,'id'>
export type Draft = {source:string,text:string,error?:string}
export function readDraft(): Draft | null {
  if (!location.hash.startsWith('#mesh=')) return null
  const value = location.hash.slice(6)
  history.replaceState(null,'',location.pathname + location.search)
  try {
    const data = JSON.parse(decodeURIComponent(value))
    if (data.error || typeof data.source !== 'string' || typeof data.text !== 'string' || data.text.length > 5000) throw Error()
    return {source:data.source,text:data.text}
  } catch {
    return {source:'',text:'',error:'Не удалось перенести выделение. Выберите до 5000 символов или вставьте задание вручную.'}
  }
}

export function cleanLink(s:string) {
  let url:URL
  try {url=new URL(s)} catch {return ''}
  if (url.origin !== 'https://uchebnik.mos.ru' || url.username || url.password ||
    !/^\/(material|material_view)\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*\/?$/.test(url.pathname)) return ''
  return url.origin + url.pathname.replace(/\/$/,'')
}
const key = (item:Entry) => JSON.stringify([item.source || '',item.text.trim().toLowerCase().replace(/\s+/g,' ')])
export function prepare(rows:unknown[],existing:Task[]) {
  const valid:Entry[]=[]
  const errors:string[]=[]
  const known = new Set(existing.map(key))
  if (!rows.length || rows.length>500) throw Error('Выберите от 1 до 500 заданий.')
  rows.forEach((v,i)=>{
    const row = new Map(Object.entries(v && typeof v==='object'?v:{}).map(([k,val])=>[k.trim().toLowerCase(), typeof val==='string'||typeof val==='number'?String(val).trim():'']))
    const field=(...keys:string[])=>keys.map(k=>row.get(k)).find(Boolean)||''
    const number=field('номер','number'),topic=field('тема','topic'),text=field('условие','text','задание','формулировка','task'),answer=field('ответ','answer')
    const subject=field('предмет','subject'),grade=field('класс','grade'),answerType=field('тип ответа','answertype'), raw=field('ссылка','источник','source','url','ссылка мэш')
    const source=cleanLink(raw)
    const error=(msg:string)=>errors.push('Запись '+(i+1)+' — '+msg)
    if(!source) return error('укажите ссылку на материал uchebnik.mos.ru/material/… или /material_view/…')
    const missing=Object.entries({номер:number,тема:topic,условие:text,ответ:answer,предмет:subject,класс:grade,'тип ответа':answerType}).filter(([,v])=>!v).map(([k])=>k)
    if(missing.length) return error('заполните поля «'+missing.join('», «')+'»')
    if(!/^(?:[1-9]|1[01])$/.test(grade))return error('класс должен быть от 1 до 11')
    const level=field('сложность','difficulty').toLowerCase()
    if(level && !['базовый','повышенный'].includes(level))return error('проверьте уровень сложности')
    const task:Entry={number,topic,text,answer,source,subject,grade,answerType,difficulty:level==='повышенный'?'Повышенный':'Базовый'}
    if(known.has(key(task)))return error('такое условие из этого материала уже добавлено')
    known.add(key(task)); valid.push(task)
  })
  return {valid,errors}
}
export function readRows(name:string,raw:string):unknown[] {
  const s=raw.replace(/^\uFEFF/,'').trim()
  if(name.toLowerCase().endsWith('.json')){
    const data=JSON.parse(s)
    const list=Array.isArray(data)?data:data?.tasks
    if(!Array.isArray(list))throw Error('Нужен массив заданий JSON или объект с полем tasks.')
    return list
  }
  const parsed=Papa.parse(s,{header:true,skipEmptyLines:'greedy',delimitersToGuess:[';',',','\t']})
  if(parsed.errors.length)throw Error('Проверьте разделитель, кавычки и количество столбцов в CSV.')
  return parsed.data
}
