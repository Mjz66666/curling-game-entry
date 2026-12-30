import assert from 'node:assert/strict'
import {advance,newMatch,tick} from '../game/src/match.js'
import {deliver,scoreHouse,stepIce,stone,traceShot} from '../game/src/physics.js'
import {exhibition} from '../game/src/shots.js'

const draw={weight:62,aim:-86,spin:1}
function slide(sweep){
  const rock=deliver(0,draw),ice=[rock]
  for(let i=0;i<1200;i++)if(!stepIce(ice,sweep?rock:null))return rock
  throw Error('failed to stop')
}
const regular=slide(false),brushed=slide(true)
assert.deepEqual(traceShot(draw).at(-1),{x:regular.x,y:regular.y})
assert(brushed.x>regular.x+90&&brushed.y<regular.y-40)
assert.equal(scoreHouse([stone(0,625,397),stone(0,680,397),stone(1,550,397)]).points,2)
assert.equal(scoreHouse([stone(0,625,397),stone(1,625,397)]).points,0)
assert.equal(scoreHouse([stone(1,330,397)]).points,0)
const takeout=[stone(1,625,397),deliver(0,{weight:100,spin:0,aim:0})]
for(let i=0;i<1200&&stepIce(takeout);i++);
assert.equal(takeout.length,1)
assert.equal(takeout[0].team,0)
const game=newMatch(1)
advance(game)
let hits=0,throws=0
for(let end=1;end<=4;end++){
  const hammer=game.hammer
  for(let n=0;n<12;n++){
    assert.equal(game.turn,(1-hammer+n)%2)
    assert.equal(game.thrown,n)
    if(game.turn===0){
      game.shot.aim+=n*4-24
      advance(game)
    }
    for(let i=0;i<2200&&game.thrown===n;i++)tick(game,false,()=>hits++)
    assert.equal(game.phase,'settle')
    assert(game.stones.every(s=>s.vx===0&&s.vy===0&&Number.isFinite(s.x+s.y)))
    while(game.phase==='settle')tick(game,false)
    throws++
  }
  assert.equal(game.phase,'result')
  const result=scoreHouse(game.stones)
  assert.equal(game.hammer,result.points?1-result.team:hammer)
  assert.equal(Math.max(...game.history.at(-1)),result.points)
  console.log('End',end,game.history.at(-1),'total',game.scores)
  advance(game)
}
assert(hits>0&&game.end===1&&game.thrown===0)
assert.deepEqual(game.scores,[0,0])
console.log('PASS',throws,'throws,',hits,'collisions, scoring, hammer, restart, sweep, takeout')
// Exercise drawing paths without producing images or requiring a browser.
const noop=()=>{}
const context=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{get:(obj,key)=>obj[key]??noop})
const canvas=()=>({getContext:()=>context})
globalThis.document={querySelector:canvas,createElement:canvas}
const {render}=await import('../game/src/render.js')
render(newMatch(1))
for(const mode of ['cover','play','sweep','end']){
  const g=exhibition(mode,1)
  assert.equal(JSON.stringify(g),JSON.stringify(exhibition(mode,1)))
  if(mode==='cover'||mode==='sweep')assert(g.sweeping&&g.trail.length>40)
  render(g)
}
console.log('PASS deterministic scenes and render calls (mock canvas)')
