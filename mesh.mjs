import assert from 'node:assert/strict'
import {cleanLink,prepare,readRows} from '../src/lib/mesh.ts'
const source='https://uchebnik.mos.ru/material_view/atomic_objects/123'
assert.equal(cleanLink(source+'?q=x#abc'),source)
assert.equal(cleanLink('https://uchebnik.mos.ru.example.org/material/8'),'')
assert.equal(cleanLink('https://uchebnik.mos.ru/material/abc-888'),'https://uchebnik.mos.ru/material/abc-888')
const sample={source,number:1,subject:'Математика',grade:8,topic:'Тест',text:'7 − 7',answerType:'Число',answer:0}
const json=readRows('a.json', JSON.stringify({tasks:[sample,sample,{...sample,answer:''}]}))
const r=prepare(json,[])
assert.equal(r.valid.length,1);assert.equal(r.errors.length,2)
assert.equal(r.valid[0].answer,'0')
const csv='Номер;Предмет;Класс;Тема;Условие;Тип ответа;Ответ;Сложность;Ссылка\n1;Математика;8;Тест;"1; 2";Число;4;Базовый;'+source
assert.equal(prepare(readRows('a.csv',csv),[]).valid[0].text,'1; 2')
assert.equal(prepare([sample],r.valid).valid.length,0)
let click
globalThis.chrome={runtime:{onInstalled:{addListener(){}}},contextMenus:{onClicked:{addListener(fn){click=fn}}},tabs:{create({url}){globalThis.transfer=url}}}
await import('../../mesh-extension/menu.js')
click({menuItemId:'melok-selection',pageUrl:source+'?foo=bar',selectionText:'7 − 7'})
assert.deepEqual(JSON.parse(decodeURIComponent(transfer.split('#mesh=')[1])),{source,text:sample.text})
console.log('OK',transfer)
