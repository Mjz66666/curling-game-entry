import {dt} from './config.js'
import {canvas} from './draw.js'
import {newMatch,tick} from './match.js'
import {bindControls} from './input.js'
import {iceSound,clack} from './audio.js'
import {exhibition} from './shots.js'
import {render} from './render.js'

const query=new URLSearchParams(location.search)
const seed=Number(query.get('seed')??Date.now())
const mode=query.get('shot')
let frozen=['cover','play','sweep','end'].includes(mode)
const game=frozen?exhibition(mode,seed):newMatch(seed)
const sweeping=bindControls(canvas,game)
for(const event of ['pointerdown','keydown'])window.addEventListener(event,()=>frozen=false,true)
let previous=performance.now(),elapsed=0
function frame(now){
  elapsed+=Math.min(.1,(now-previous)/1000)
  previous=now
  while(elapsed>=dt){
    if(!frozen)tick(game,sweeping(),clack)
    elapsed-=dt
  }
  iceSound(game)
  render(game)
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
