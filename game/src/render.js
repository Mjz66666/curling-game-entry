import {c,rect,line,disc,poly,label,gradient,cacheLayer,peaks,white,navy,mint,faded} from './draw.js'
import {paintPebbledRink} from './rink.js'
import {graniteStone,brushTrail,sweepPair} from './stones.js'
import {teams,colors,ends,perTeam} from './config.js'
import {deliver,scoreHouse,traceShot} from './physics.js'
import {muted} from './audio.js'

const rink=cacheLayer(paintPebbledRink)
function headline(str,x,y,size,color=white,width=.83){
  label(str,x,y,size,color,'center','italic 1000',width)
}
function hammer(x,y){
  c.save();c.translate(x,y);c.rotate(-.68)
  rect(-2,-4,5,16,mint,1);rect(-10,-9,20,8,mint,1);c.restore()
}
function scoreboard(g){
  rect(930,0,350,800,gradient(930,0,1280,800,'#1a354f','#0e1d31'))
  rect(930,0,4,800,'#07192c')
  peaks(991,55,1.02,mint)
  headline('FROSTLINE',1133,46,43,white,.88)
  label('C U R L I N G',1134,80,16,mint,'center',900,1,3)
  line(957,109,1254,109,'#436079')
  label('END  '+g.end+' / '+ends,959,140,23,white,'left',900)
  hammer(1157,138);label('HAMMER',1176,140,14,mint,'left',900,1,1)
  rect(955,168,300,158,'#0a192b',10)
  for(let i=0;i<4;i++){
    if(g.end===i+1)rect(1067+i*33,172,32,150,'#29425a',4)
    label(i+1,1083+i*33,190,16,g.end===i+1?mint:faded,'center')
  }
  label('TEAM',971,190,13,faded,'left',800,1,1)
  label('TOT',1227,190,13,faded,'center',800,1,1)
  for(let t=0;t<2;t++){
    const y=238+t*56
    line(963,y-28,1246,y-28,'#35495e')
    rect(965,y-15,5,30,colors[t],2)
    label(teams[t].toUpperCase(),978,y,20,colors[t],'left',900,.86)
    if(g.hammer===t)hammer(1050,y-1)
    for(let i=0;i<4;i++)label(g.history[i]?.[t]??'–',1083+i*33,y,21,g.history[i]?white:'#597289','center')
    label(g.scores[t],1227,y,37,white,'center',900)
  }
  for(let t=0;t<2;t++){
    const x=966+t*154
    const used=Math.floor(g.thrown/2)+(g.thrown%2&&t!==g.hammer?1:0)
    for(let i=0;i<perTeam;i++){
      const X=x+i*22
      disc(X,350,8,'#324b60')
      if(i<perTeam-used){disc(X,350,8,colors[t]);rect(X-5,348,10,4,navy,2)}
    }
  }
  line(957,375,1254,375,'#436079')
  const done=g.phase==='result',cpu=g.turn
  label(done?'END COMPLETE':cpu?'LYNX  /  CPU':'FOXES  /  YOU',960,402,18,done?mint:colors[cpu],'left',900,1,1)
  label('STONE  '+Math.min(6,Math.floor((g.thrown-(g.phase==='settle'?1:0))/2)+1)+' / 6',1250,402,15,white,'right',800)
  const leader=scoreHouse(g.stones)
  label(leader.points?teams[leader.team]+' lying '+leader.points:'House is empty',960,431,17,faded,'left',500)
  if(cpu&&g.shot.kind)label(g.shot.kind,1250,431,17,faded,'right')
}
function meters(g){
  const {weight,spin}=g.shot
  label('WEIGHT',961,480,16,white,'left',900,1,1)
  label(Math.round(weight)+'%',1250,480,24,mint,'right',900)
  rect(963,504,286,10,'#42586d',5);rect(963,504,weight*2.86,10,mint,5)
  for(let i=1;i<25;i++)rect(963+i*11.44,504,2,10,navy)
  rect(960+weight*2.86,499,6,20,white,2)
  for(const [str,x] of [['GUARD',987],['DRAW',1114],['HIT',1238]])label(str,x,536,12,faded,'center',900,1,1)
  label('CURL',961,578,16,white,'left',900,1,1)
  label(spin===0?'STRAIGHT':(spin<0?'↶  LEFT':'RIGHT  ↷')+'  '+Math.abs(spin*100)+'%',1250,578,17,mint,'right',900)
  line(963,614,1249,614,'#4a667d',5)
  line(1106,614,1106+spin*143,614,mint,5)
  for(let i=-2;i<=2;i++)disc(1106+i*71.5,614,6,'#7993a7')
  disc(1106+spin*143,614,11,mint);disc(1106+spin*143,614,5,navy)
  const action={menu:'START MATCH',aim:'DELIVER',cpu:'LINING UP',moving:g.turn?'LYNX THROW':g.sweeping?'SWEEPING':'HOLD TO SWEEP',settle:'MEASURING',result:g.end===ends?'PLAY AGAIN':'NEXT END'}[g.phase]
  rect(957,659,298,75,'#07182b',12)
  rect(957,655,298,74,mint,12)
  headline(action,1106,693,29,navy,.9)
  label('M   /   SOUND '+(muted?'OFF':'ON'),1106,767,14,faded,'center',800,1,1)
}
function aimGuide(g){
  const path=traceShot(g.shot,g.stones),p=path.at(-1)
  c.save()
  c.setLineDash([9,9]);c.lineCap='round'
  c.beginPath()
  for(const point of path)c.lineTo(point.x,point.y)
  c.lineWidth=5;c.strokeStyle='#17324b';c.stroke()
  c.setLineDash([])
  disc(p.x,p.y,23,'#15304999');disc(p.x,p.y,20,'#f4ffffac')
  disc(p.x,p.y,7,navy)
  c.restore()
  graniteStone(deliver(g.turn,g.shot))
}
function controls(){
  rect(0,720,930,80,navy)
  let x=20
  for(const [key,w,action,offset] of [['← →',53,'Aim',115],['↑ ↓',46,'Weight',138],['Q E',48,'Curl',117],['SPACE',78,'Deliver',170],['HOLD SPACE',127,'Sweep',210],["DRAG",65,"Aim / set",170]]){
    rect(x,743,w,34,'#314c64',6)
    label(key,x+w/2,761,15,white,'center',800)
    label(action,x+w+9,761,16,white);x+=offset
  }
}
function overlay(g){
  const menu=g.phase==='menu',final=g.end===ends
  rect(0,104,930,585,'#0a23364a')
  rect(72,158,530,474,navy,20)
  peaks(337,212,1.3,mint)
  const row=g.history.at(-1),points=row&&Math.max(...row)
  const winner=final?Math.sign(g.scores[1]-g.scores[0]):points?Math.sign(row[1]-row[0]):0
  const result=!winner?(final?'MATCH DRAW':'BLANK END'):teams[winner>0?1:0].toUpperCase()+(final?' WIN':' +'+points)
  headline(menu?'FROSTLINE':result,337,279,63)
  label(menu?'CURLING   /   ALPINE OPEN':final?'FINAL SCORE   '+g.scores.join('  –  '):'END '+g.end+' COMPLETE',337,328,19,mint,'center',900,1,2)
  const lines=menu?['4 ends  •  6 stones each  •  You play Foxes','Drag on ice to aim. Click the bars to set your shot.','Click Deliver, then hold to sweep farther and straighter.','Clear the hog line. Stay inside the sides and back.','Only stones touching the house can score.']:['Count each stone closer than the nearest rival','in the house. A blank end keeps the hammer.','',final?'Four ends played. Rematch on fresh ice?':teams[g.hammer]+' throw last next end.']
  lines.forEach((text,i)=>label(text,337,378+i*32,i===0?18:17,white,'center',i===0?700:500))
  rect(142,548,390,53,mint,9)
  headline(menu?'ENTER  /  START MATCH':final?'ENTER  /  PLAY AGAIN':'ENTER  /  NEXT END',337,576,23,navy)
}
export function render(g){
  c.drawImage(rink,0,0)
  brushTrail(g.trail)
  if(['aim','cpu'].includes(g.phase))aimGuide(g)
  for(const s of g.stones)graniteStone(s)
  if(g.sweeping){
    c.save();c.beginPath();c.rect(0,105,930,584);c.clip();sweepPair(g);c.restore()
  }
  if(g.phase==='menu'||g.phase==='result')overlay(g)
  scoreboard(g);meters(g);controls()
}
