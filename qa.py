from playwright.sync_api import sync_playwright
import json
with sync_playwright() as pw:
 b=pw.chromium.launch(args=['--no-sandbox','--no-proxy-server'])
 for width in [390,1280]:
  p=b.new_page(viewport={'width':width,'height':860});p.set_default_timeout(2200)
  errors=[]
  p.on('pageerror',lambda e: (errors.append(e),print('ERROR',e)))
  p.goto('http://127.0.0.1:8021/')
  p.evaluate('localStorage.east92=JSON.stringify({done:[4,6],tries:2,hits:1,bad:["1-0"]})')
  p.reload()
  def click(x):p.locator(x).first.click()
  def txt(x):return p.locator(x).inner_text()
  assert '2 из 92' in txt('#meter')
  click('.tick');click('.open');click('.pick');click('#reset')
  for i in [2,3,4,5,6,7,8,9,10,11,1]:
   click('#tabs button:nth-child(%s)'%i)
   print(i,txt('#body')[:36],p.evaluate('document.body.scrollWidth'))
   assert p.evaluate('document.body.scrollWidth')<=width
   if i==2:click('.flash');click('#rate .outline')
   if i==3:click('.option');assert len(txt('#result'))>40
   if i==4:click('[data-l]');click('[data-r]')
   if i in [6,7]:click('#choices button');assert len(txt('#feedback'))>10
   if i==8:
    for j in range(2):
     click('#body section:nth-of-type(%s) summary'%(j+1));click('[data-ticket="%s"]'%j)
    assert 'разобран' in txt('#ticketEnd')
   if i==9:
    for j in range(4):click('[data-opt="%s"]'%j)
    click('#verify');click('#goNext')
   if i in [10,11]:click('[data-opt]');click('#goNext')
  click('#tabs button:nth-child(12)');click('.strands button:nth-child(3)');assert '1 из 12' in txt('#body')
  click('[data-opt]');assert len(txt('#check'))>30
  click('#cab');p.get_by_text('Изменить профиль',exact=True).click();click('.picker label:nth-of-type(4) input');click('#editProfile button');assert p.evaluate('localProfile().avatar')==3
  assert p.evaluate('document.querySelector("dialog").scrollWidth<=document.querySelector("dialog").clientWidth+1')
  click('#close');click('#cab');print(txt('#detail')[:142]);click('#close')
  click('#appearanceButton');click('input[value=dark]');click('#appearance button');p.reload()
  assert p.evaluate('document.documentElement.dataset.theme')=='dark'
  assert p.evaluate('state.done.includes(4)')
  assert not errors
 print('PASS')
