(() => {
  const key = 'eastAppearance', root = document.documentElement
  const system = matchMedia('(prefers-color-scheme: dark)')
  let mode = 'system', timer, panel
  function apply(value) {
    mode = ['dark','light','time'].includes(value) ? value : 'system'
    clearTimeout(timer)
    let dark = mode === 'dark'
    if (mode === 'system') dark = system.matches
    if (mode === 'time') {
      const now = new Date(), h = now.getHours()
      dark = h < 7 || h >= 20
      const next = new Date(now)
      next.setHours(h < 7 ? 7 : h < 20 ? 20 : 31, 0, 0, 0)
      timer = setTimeout(refresh, Math.min(60000, next - now + 10))
    }
    root.dataset.theme = dark ? 'dark' : 'light'
    if (panel) panel.querySelector('input[value="'+mode+'"]').checked = true
  }
  function refresh(){apply(mode)}
  function load(){try{apply(localStorage.getItem(key))}catch{refresh()}}
  load()
  if(system.addEventListener) system.addEventListener('change', refresh)
  else system.addListener(refresh)
  addEventListener('storage', e=>{if(!e.key || e.key===key) load()})
  addEventListener('pageshow', refresh)
  addEventListener('eastTheme',load)
  document.addEventListener('visibilitychange', refresh)
  document.addEventListener('DOMContentLoaded',()=>{
    panel = document.getElementById('appearance')
    document.getElementById('appearanceButton').onclick = () => panel.showModal()
    for(const el of panel.querySelectorAll('[data-pref]')){
      const k=el.dataset.pref
      try{el.value=localStorage.getItem('east26-'+k)||el.value}catch{}
      if(!el.value)el.selectedIndex=0
      root.dataset[k]=el.value
      el.onchange=()=>{root.dataset[k]=el.value;try{localStorage.setItem('east26-'+k,el.value)}catch{}}
    }
    const accent=panel.querySelector('[data-pref=accent]')
    const buttons=panel.querySelectorAll('[data-color]')
    const sync=()=>buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color===accent.value)))
    buttons.forEach(b=>b.onclick=()=>{accent.value=b.dataset.color;accent.onchange();sync()})
    sync()
    panel.querySelector('#reset28').onclick=()=>{
      for(const field of panel.querySelectorAll('[data-pref]')){field.selectedIndex=0;field.onchange()}
      panel.querySelector('[value=system]').click();sync()
    }
    panel.onchange = e => {
      if(e.target.name!=='theme')return
      apply(e.target.value)
      try{localStorage.setItem(key,mode)}catch{}
    }
    refresh()
  })
})()
