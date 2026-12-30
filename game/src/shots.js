import {stone} from './physics.js'
import {newMatch,release,tick,finishEnd} from './match.js'

export function exhibition(mode,seed){
  const g=newMatch(seed)
  Object.assign(g,{phase:'aim',end:3,history:[[2,0],[0,1]],scores:[2,1],turn:0,thrown:9})
  const layout=[[1,644,417],[0,570,339],[1,723,324],[0,694,508],[1,533,544],[0,794,420],[1,442,208],[0,628,223],[1,385,494]]
  g.stones=layout.map(([team,x,y])=>stone(team,x,y,g.random()*Math.PI))
  g.shot={aim:-83,weight:68,spin:1}
  if(mode==='play'){
    g.stones.splice(5);g.thrown=5;g.shot.aim=-76
  }else if(mode==='end'){
    g.stones.push(stone(0,617,401,.32),stone(0,747,555,2),stone(1,504,379,1))
    g.stones[0].x=674
    g.thrown=12;finishEnd(g)
  }else{
    if(mode==='sweep'){g.stones.splice(3);g.thrown=3;g.shot.aim=10;g.shot.spin=-1}
    release(g)
    while(g.phase==='moving'&&g.active.x<(mode==='cover'?448:331))tick(g,true)
  }
  return g
}
