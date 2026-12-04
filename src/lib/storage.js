const K = 'festiva_saved'
export const loadSaved = () => { try { return JSON.parse(localStorage.getItem(K)) || [] } catch { return [] } }
const put = a => { try { localStorage.setItem(K, JSON.stringify(a)); return true } catch { return false } }
export const isSaved = id => loadSaved().some(x => x.id === id)
export const toggleSaved = item => { const a = loadSaved(); const has = a.some(x => x.id === item.id); put(has ? a.filter(x => x.id !== item.id) : [item, ...a]); return !has }
export const clearSaved = () => put([])
