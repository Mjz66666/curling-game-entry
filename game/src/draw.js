export const canvas=document.querySelector('canvas')
export let c=canvas.getContext('2d')
export const navy='#11243b',mint='#63f1ce',white='#f4f7ef',faded='#a5bed0'
export function rect(x,y,w,h,color,r=0){
  c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
export function disc(x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
}
export function line(x,y,X,Y,color,w=1){
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=w;c.strokeStyle=color;c.stroke()
}
export function poly(points,color){
  c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  c.closePath();c.fillStyle=color;c.fill()
}
export function label(str,x,y,size,color=white,align='left',weight=700,stretch=1,spacing=0){
  c.save();c.translate(x,y);c.scale(stretch,1)
  c.font=weight+' '+size+'px Arial, sans-serif';c.textAlign=align;c.textBaseline='middle'
  c.letterSpacing=spacing+'px';c.fillStyle=color;c.fillText(str,0,0);c.restore()
}
export function gradient(x,y,X,Y,...colors){
  const g=c.createLinearGradient(x,y,X,Y)
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  return g
}
export function cacheLayer(draw){
  const layer=document.createElement('canvas')
  layer.width=1280;layer.height=800
  const old=c;c=layer.getContext('2d');draw();c=old
  return layer
}
export function peaks(x,y,s,color){
  c.save();c.translate(x,y);c.scale(s,s)
  poly([-36,15,-13,-14,-6,-6,5,-24,36,15,22,15,5,-10,-9,15,-20,15,-13,4,-14,0,-26,15],color)
  poly([-4,15,5,1,16,15],color)
  c.restore()
}
