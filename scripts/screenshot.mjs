import {createRequire} from 'node:module'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {homedir} from 'node:os'
import {readdirSync,writeFileSync,existsSync,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const require=createRequire(import.meta.url)
let engine
try{engine=require('playwright-core')}catch{engine=require('/opt/hatch/skills/spaces/ts-runtime/dist/node_modules/playwright-core')}
const cache=homedir()+'/.cache/ms-playwright/'
function cachedChromium(){
  const builds=readdirSync(cache).filter(name=>name.startsWith('chromium')).sort().reverse()
  for(const build of builds){
    for(const bin of ['chrome-headless-shell-linux64/chrome-headless-shell','chrome-linux/headless_shell','chrome-linux64/chrome','chrome-linux/chrome']){
      const file=cache+build+'/'+bin
      if(existsSync(file))return file
    }
  }
  throw Error('No cached Chromium. Set CHROMIUM_PATH.')
}
const executablePath=process.env.CHROMIUM_PATH||cachedChromium()
mkdirSync('screenshots',{recursive:true})
const port=18623,host='http://127.0.0.1:'+port
const offline=process.argv.includes('--offline')
const server=offline?null:spawn(process.execPath,['serve.ts','--port',String(port)],{stdio:['ignore','pipe','inherit']})
let browser
try{
  if(server)await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('server stopped')})])
  browser=await engine.chromium.launch({executablePath,headless:true,args:['--no-sandbox']})
  const page=await browser.newPage({viewport:{width:1280,height:800}})
  const errors=[]
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())})
  page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
  page.on('pageerror',e=>errors.push(e.message))
  page.on('requestfailed',r=>errors.push(r.url()))
  await page.route('**/*',route=>{
    const url=route.request().url()
    if(new URL(url).origin===host){
      if(!offline)return route.continue()
      const path=new URL(url).pathname
      return route.fulfill({path:'game'+(path==='/'?'/index.html':path)})
    }
    errors.push(url);return route.abort()
  })
  for(const [i,mode] of ['cover','play','sweep','end','menu'].entries()){
    await page.goto(host+'/?shot='+mode+'&seed=1')
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
    assert.deepEqual(errors,[])
    let data
    for(const quality of [92,88,84,80]){
      data=await page.screenshot({type:'jpeg',quality})
      if(data.length<=262144)break
    }
    assert(data.length<=262144&&data.length>10000)
    writeFileSync(i===4?'/tmp/frost-menu.jpg':'screenshots/'+(i+1)+'-'+mode+'.jpg',data)
    console.log(mode,data.length)
  }
  await page.keyboard.press('Enter')
  await page.waitForTimeout(5700)
  await page.mouse.click(1100,509)
  await page.keyboard.press('Space')
  await page.mouse.down()
  await page.waitForTimeout(900)
  await page.mouse.up()
  assert.deepEqual(errors,[])
  console.log('PASS 0 errors, 0 external requests')
}finally{await browser?.close();server?.kill()}
