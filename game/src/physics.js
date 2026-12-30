import {buttonX,centerY,house,hog,back,radius,dt} from './config.js'

const drag=71
export const distance=s=>Math.hypot(s.x-buttonX,s.y-centerY)
export function scoreHouse(stones){
  const ranked=stones.filter(s=>distance(s)<=house+radius).sort((a,b)=>distance(a)-distance(b))
  const team=ranked[0]?.team ?? null
  const cutoff=distance(ranked.find(s=>s.team!==team) || {x:Infinity,y:0})
  const counting=ranked.filter(s=>distance(s)<cutoff)
  return {team:counting.length?team:null,points:counting.length,counting}
}
export function stone(team,x,y,angle=0){
  return {team,x,y,angle,vx:0,vy:0,spin:0}
}
export function deliver(team,{aim,weight,spin}){
  const direction=Math.atan2(aim,buttonX-48)
  const speed=Math.sqrt(2*drag*(245+weight*5.35+(Math.max(weight-75,0)**2)*.8))
  return {...stone(team,48,centerY),vx:speed*Math.cos(direction),vy:speed*Math.sin(direction),spin}
}
function glide(s,swept){
  const speed=Math.hypot(s.vx,s.vy)
  if(!speed)return
  const next=Math.max(0,speed-drag*(swept?.78:1)*dt)
  // Rotate velocity without adding kinetic energy. Late curl grows as speed falls.
  const turn=s.spin*.22*(swept?.16:1)*Math.min(1,speed/48)/(1+speed/190)
  const heading=Math.atan2(s.vy,s.vx)+turn*dt
  const vx=next*Math.cos(heading),vy=next*Math.sin(heading)
  s.x+=(s.vx+vx)*dt/2
  s.y+=(s.vy+vy)*dt/2
  s.angle+=s.spin*speed*dt*.009
  s.vx=vx;s.vy=vy
}
function collide(a,b){
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)
  if(d>=2*radius||!d)return 0
  const nx=dx/d,ny=dy/d,push=radius-d/2
  a.x-=nx*push;a.y-=ny*push;b.x+=nx*push;b.y+=ny*push
  const impulse=.97*((a.vx-b.vx)*nx+(a.vy-b.vy)*ny)
  if(impulse<=0)return 0
  a.vx-=nx*impulse;a.vy-=ny*impulse
  b.vx+=nx*impulse;b.vy+=ny*impulse
  a.spin*=.45;b.spin*=.45
  return impulse
}
export function stepIce(stones,swept,clack){
  for(const s of stones)glide(s,s===swept)
  for(let i=0;i<stones.length;i++)for(let j=0;j<i;j++){
    const hit=collide(stones[i],stones[j])
    if(hit>5)clack?.(hit)
  }
  for(let i=stones.length-1;i>=0;i--){
    const s=stones[i]
    if(s.x>back+radius||s.x<0||Math.abs(s.y-centerY)>271||(!s.vx&&!s.vy&&s.x<hog+radius))stones.splice(i,1)
  }
  return stones.some(s=>s.vx||s.vy)
}
export function traceShot(settings,obstacles=[]){
  const rock=deliver(0,settings),path=[{x:rock.x,y:rock.y}]
  const stones=[rock,...obstacles.map(s=>({...s}))]
  let hit=false
  for(let i=0;i<1000;i++){
    const moving=stepIce(stones,null,()=>hit=true)
    if(i%4===0||hit||!moving)path.push({x:rock.x,y:rock.y})
    if(hit||!moving)break
  }
  return path
}
