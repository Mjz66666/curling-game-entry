import {c,rect,line,disc,poly,label,navy,gradient,peaks} from './draw.js'
import {buttonX,centerY,house,hog,back,randomStream} from './config.js'

function alpineSky(rand){
  rect(0,0,930,100,gradient(0,0,0,90,'#f38e76','#ffcf92','#ffecba'))
  disc(349,53,43,'#fff3bc')
  for(let i=0;i<34;i++)rect(rand()*930,rand()*45,rand()*96,1+rand()*2,'#fff6ce55',2)
  for(const [x,y,w] of [[76,14,158],[230,32,130],[396,46,102],[524,7,163],[620,28,134],[798,12,173],[940,32,106]]){
    poly([x-w,94,x-w*.45,y+28,x-w*.32,y+32,x,y,x+w*.16,y+16,x+w*.26,y+15,x+w,94],'#567394')
    poly([x,y,x+w*.16,y+16,x+w*.26,y+15,x+w,94,x+w*.33,72,x+w*.07,y+26,x+6,y+34],'#304f72')
    poly([x-w*.53,y+39,x-w*.32,y+32,x,y,x+w*.16,y+16,x+w*.26,y+15,x+w*.55,y+46,x+w*.25,y+25,x+w*.22,y+34,x+4,y+10,x-11,y+31,x-10,y+18,x-w*.28,y+44,x-w*.28,y+37],'#ffe6cc')
  }
  for(let i=0;i<2;i++)for(let x=-8;x<935;x+=3+rand()*6){
    const y=84-i*3,h=10+rand()*32+Math.cos(x/40)*9-i*9
    for(let j=0;j<3;j++)poly([x,y-h+j*h*.21,x-h*(.12+.04*j),y-h*.42+j*h*.25,x+h*(.12+.04*j),y-h*.42+j*h*.25],i?navy:'#23425d')
  }
}
function rail(y){
  rect(0,y,930,31,navy);rect(0,y+3,930,23,'#f9ebce')
  for(let i=0;i<5;i++){
    const x=92+i*186
    if(i%2===0){
      peaks(x-61,y+15,.35,navy);label('FROSTLINE',x+12,y+15,15,navy,'center','italic 900',.96,1)
    }else label('◆   ALPINE  OPEN   ◆',x,y+15,14,'#a43a39','center',900,.94,1)
    line(x+92,y+4,x+92,y+25,'#c4bda9',2)
  }
}
export function paintPebbledRink(){
  const rand=randomStream(121)
  alpineSky(rand)
  rect(0,102,930,590,gradient(0,102,0,692,'#b1cfdc','#e6f4f6','#f2f9f6','#d4eaf1','#aacbdb'))
  for(const [r,color] of [[house+2,'#184876'],[house,'#2267ad'],[house-6,'#297ac2'],[174,'#f3f8f6'],[105,'#ce343e'],[101,'#ec4848'],[42,'#fcfaf0']])disc(buttonX,centerY,r,color)
  for(let i=0;i<1500;i++){
    const x=rand()*930,y=rand()*587+104
    line(x,y,x+rand()*115,y+rand()*25-12,rand()<.6?'#ffffff30':'#567e9a13',rand()*1.4)
  }
  for(let i=0;i<68000;i++){
    rect(rand()*930,rand()*587+104,rand()*2+.5,rand()*1.8+.4,rand()<.6?'#ffffff38':'#18477915')
  }
  line(0,397,930,397,'#193b5990',1.8)
  for(const x of [buttonX,back])line(x,104,x,690,'#163f5f88',2)
  disc(buttonX,397,5,navy)
  rect(hog-4,104,8,586,'#c6444bd9')
  for(const y of [149,645]){
    for(const [x,t] of [[hog-15,'HOG'],[back+17,'BACK']]){
      c.save();c.translate(x,y);c.rotate(-Math.PI/2);label(t,0,0,13,'#47677c','center',900,1,2);c.restore()
    }
    for(let i=0;i<3;i++){
      const x=33+i*16
      poly([x,y-10,x+8,y-10,x+16,y,x+8,y+10,x,y+10,x+8,y],'#7fa7b9')
    }
  }
  for(const y of [225,570]){
    c.save();c.globalAlpha=.39;peaks(142,y-10,1.36,'#426d89')
    label('ALPINE OPEN',142,y+31,17,'#426d89','center',900,.89,2);c.restore()
  }
  for(let i=0;i<15;i++)rect(910,centerY-210+i*30,i%7?10:19,2,'#658ba0')
  rail(74);rail(689)
}
