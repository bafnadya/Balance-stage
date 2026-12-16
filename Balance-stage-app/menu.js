const id = 'melok-selection'
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id, title: 'В банк заданий «Мелок»', contexts: ['selection'],
    documentUrlPatterns: ['https://uchebnik.mos.ru/*']
  })
})
chrome.contextMenus.onClicked.addListener(info => {
  if (info.menuItemId !== id || !info.pageUrl || !info.selectionText?.trim()) return
  const page = new URL(info.pageUrl)
  if (page.origin !== 'https://uchebnik.mos.ru') return
  const source = page.origin + page.pathname
  const text = info.selectionText.trim()
  const draft = text.length > 5000 ? {error:'Выделено более 5000 символов. Скопируйте одно задание.'} : {source,text}
  chrome.tabs.create({url:'http://localhost:3000/#mesh=' + encodeURIComponent(JSON.stringify(draft))})
})
