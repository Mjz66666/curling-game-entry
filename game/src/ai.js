import {scoreHouse,traceShot} from './physics.js'
import {centerY,clamp} from './config.js'

export function planGuardDrawOrTakeout(g){
  const {team,counting}=scoreHouse(g.stones),rand=g.random
  const hit=team===0&&(g.thrown>=9||rand()<.73)
  const guard=!hit&&g.thrown<9&&(team===1||(!g.thrown&&rand()<.5))
  const target=hit?counting[0]:{x:guard?348:620,y:centerY+(rand()-.5)*(guard?180:100)}
  const weight=hit?95:(Math.hypot(target.x-48,target.y-centerY)-245)/5.35
  let best,cost=Infinity
  // Compare open lanes on both turns, including the first point of contact.
  for(const spin of [-1,1,-.5,.5]){
    let aim=(target.y-centerY)*577/(target.x-48)
    for(let pass=0;pass<4;pass++){
      const path=traceShot({aim,weight,spin})
      const point=path.find(p=>p.x>=target.x)||path.at(-1)
      aim=clamp(aim+(target.y-point.y)*577/(target.x-48),-420,420)
    }
    const end=traceShot({aim,weight,spin},g.stones).at(-1)
    const error=Math.hypot(end.x-target.x,end.y-target.y)+rand()*6
    if(error<cost){cost=error;best={aim,weight,spin}}
  }
  best.aim+=(rand()-.5)*45
  best.weight=clamp(best.weight+(rand()-.5)*8,5,100)
  return {...best,kind:hit?'Takeout':guard?'Guard':'Draw'}
}
