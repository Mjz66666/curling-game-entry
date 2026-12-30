import {c,rect,disc,line,gradient,poly,navy,white} from './draw.js'
import {colors,randomStream} from './config.js'

export function graniteStone(s){
  c.save();c.translate(s.x,s.y)
  c.shadowColor='#09193388';c.shadowBlur=7;c.shadowOffsetY=5
  disc(0,1,22,'#101c2d');c.shadowColor='transparent'
  disc(0,-1,21,gradient(-6,-22,8,19,'#fafdf9','#abb7bd','#475669','#233142'))
  disc(0,-2,18,'#455468')
  const rand=randomStream(2)
  for(let i=0;i<75;i++){
    const a=rand()*6.28,r=16+rand()*4
    disc(Math.sin(a)*r,Math.cos(a)*r-1,.65,rand()<.5?'#ffffff73':'#00061978')
  }
  disc(0,-3,16.5,navy)
  disc(0,-3,15.5,s.team?'#c47c0a':'#ad1d30')
  disc(0,-5,14.5,gradient(-8,-17,5,8,...(s.team?['#fffa93','#ffd228','#fba800']:['#ff9a74','#ff393a','#e91430'])))
  c.translate(0,-5);c.rotate(s.angle)
  rect(-11,-3,23,9,'#4817288a',5)
  rect(-11,-5,22,8,navy,4)
  rect(-9,-4,18,5,s.team?'#ffef76':'#ff7561',4)
  rect(-7,-4,13,1.5,'#ffffffc9',2);c.restore()
}
export function brushTrail(trail){
  for(let i=1;i<trail.length;i++){
    const p=trail[i],q=trail[i-1]
    if(p.swept){
      line(q.x,q.y,p.x,p.y,'#74d7e650',61)
      for(let j=-2;j<=2;j++)line(q.x,q.y+10*j,p.x,p.y+10*j,'#ffffff86',5)
      if(i%3===0)line(p.x-4,p.y-29,p.x+5,p.y+29,'#ffffffc9',3)
      disc(p.x,p.y+Math.sin(i*38)*34,i%3+1,'#fff')
    }else line(q.x,q.y,p.x,p.y,'#fff9',16)
  }
}
function skater(x,y,side,phase,team){
  c.save();c.translate(x,y);c.scale(1,side)
  const stroke=Math.sin(phase),kit=colors[team]
  c.lineCap='round'
  for(const k of [-1,1]){
    const foot=-23+k*stroke*10
    line(foot-9,k*12+4,foot+6,k*12+4,'#17314b55',15)
    line(foot,k*12,0,k*9,navy,13)
    line(foot-8,k*12,foot+3,k*12,'#243954',11)
    line(foot-7,k*12,foot,k*12,'#8094aa',3)
  }
  c.shadowColor='#17324b77';c.shadowOffsetY=5;c.shadowBlur=5
  rect(-16,-23,34,46,navy,14);c.shadowColor='transparent'
  rect(-15,-21,30,42,kit,12);rect(-10,-20,5,40,white,2)
  const bx=16+stroke*6,by=69+stroke*18
  line(bx-13,by,bx+13,by,navy,9);line(bx-11,by,bx+11,by,kit,5)
  line(29,-28,bx,by,navy,5);line(29,-28,bx,by,'#dce7e8',2)
  for(const k of [-1,1]){
    line(5,k*15,24,k*19+8,navy,15)
    line(5,k*15,24,k*19+8,kit,11)
    disc(24,k*19+8,6,navy)
  }
  disc(5,1,14,'#102137');disc(10,0,12,'#f9b18a')
  disc(7,-2,12,navy);rect(9,-13,5,22,white,2);disc(5,-3,5,kit)
  c.restore()
}
export function sweepPair(g){
  const s=g.active
  for(const k of [-1,1])skater(s.x+48+k*17,s.y-k*78,k,g.time*25+(k===1?0:Math.PI),s.team)
}
