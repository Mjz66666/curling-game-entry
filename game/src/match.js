import {ends,perTeam,dt,randomStream} from './config.js'
import {deliver,scoreHouse,stepIce} from './physics.js'
import {planGuardDrawOrTakeout} from './ai.js'

export function newMatch(seed){
  return {phase:'menu',end:1,hammer:0,history:[],scores:[0,0],stones:[],thrown:0,turn:1,
    shot:{weight:62,spin:1,aim:-86},random:randomStream(seed),trail:[],time:0}
}
export function nextThrow(g){
  g.turn=(1-g.hammer+g.thrown)%2
  g.active=null;g.trail=[];g.sweeping=false
  g.phase=g.turn?'cpu':'aim'
  g.shot=g.turn?planGuardDrawOrTakeout(g):{weight:62,spin:1,aim:-86}
  g.delay=1.05
}
export function release(g){
  g.active=deliver(g.turn,g.shot)
  g.stones.push(g.active)
  g.phase='moving';g.trail=[]
}
export function advance(g){
  if(g.phase==='aim')release(g)
  else if(g.phase==='menu'||g.phase==='result'){
    if(g.phase==='result'){
      if(g.end===ends)Object.assign(g,newMatch(Date.now()))
      else g.end++
    }
    g.stones=[];g.thrown=0
    nextThrow(g)
  }
}
export function finishEnd(g){
  const {team,points}=scoreHouse(g.stones)
  const row=[0,0]
  if(points){
    row[team]=points;g.scores[team]+=points
    g.hammer=1-team
  }
  g.history.push(row);g.phase='result'
}
export function tick(g,held,clack){
  g.time+=dt
  if(g.phase==='cpu'||g.phase==='settle'){
    if((g.delay-=dt)<=0){
      if(g.phase==='cpu')release(g)
      else if(g.thrown===perTeam*2)finishEnd(g)
      else nextThrow(g)
    }
    return
  }
  if(g.phase!=='moving')return
  const s=g.active
  g.sweeping=!g.turn&&held&&g.stones.includes(s)&&Math.hypot(s.vx,s.vy)>5
  if(g.stones.includes(s)&&Math.hypot(s.vx,s.vy)>0){
    const last=g.trail.at(-1)
    if(!last||Math.hypot(last.x-s.x,last.y-s.y)>4)g.trail.push({x:s.x,y:s.y,swept:g.sweeping})
  }
  if(!stepIce(g.stones,g.sweeping?s:null,clack)){
    g.phase='settle';g.sweeping=false;g.delay=.7;g.thrown++
  }
}
