import {advance} from './match.js'
import {clamp,centerY} from './config.js'
import {toggleSound,enableSound} from './audio.js'
export function bindControls(canvas,g){
  let space=false,pointer=false,drag=''
  const sweep=()=>space||pointer
  window.onblur=()=>{space=pointer=false;drag=''}
  window.onkeyup=e=>{if(e.code==='Space')space=false}
  window.onkeydown=e=>{
    enableSound()
    const key=e.code
    if(key==='KeyM'&&!e.repeat)toggleSound()
    if(key==='Space'||key==='Enter'){
      e.preventDefault()
      if(e.repeat)return
      if(key==='Space'&&g.phase==='moving')space=true
      else advance(g)
      return
    }
    if(g.phase!=='aim')return
    const s=g.shot
    const sign=['ArrowRight','ArrowUp','KeyE'].includes(key)?1:-1
    if(['ArrowLeft','ArrowRight'].includes(key))s.aim=clamp(s.aim+sign*(e.shiftKey?1:6),-440,440)
    if(['ArrowUp','ArrowDown'].includes(key))s.weight=clamp(s.weight+sign,5,100)
    if(['KeyQ','KeyE'].includes(key))s.spin=clamp(s.spin+sign*.5,-1,1)
  }
  function coordinates(e){
    const b=canvas.getBoundingClientRect()
    return [(e.clientX-b.left)*1280/b.width,(e.clientY-b.top)*800/b.height]
  }
  function adjust(x,y){
    if(g.phase!=='aim')return
    if(drag==='aim')g.shot.aim=clamp((y-centerY)*577/Math.max(110,x-48),-440,440)
    if(drag==='weight')g.shot.weight=clamp(Math.round((x-963)/2.86),5,100)
    if(drag==='spin')g.shot.spin=clamp(Math.round((x-1106)/71.5)/2,-1,1)
  }
  canvas.onpointerdown=e=>{
    enableSound();canvas.setPointerCapture(e.pointerId)
    const [x,y]=coordinates(e)
    if(x>930&&y>746){toggleSound();return}
    if(['menu','result'].includes(g.phase)){advance(g);return}
    if(g.phase==='moving'){pointer=true;return}
    if(g.phase!=='aim')return
    if(x>940&&y>650&&y<742){advance(g);return}
    drag=x<930?'aim':y>450&&y<549?'weight':y>=549&&y<650?'spin':''
    adjust(x,y)
  }
  canvas.onpointermove=e=>adjust(...coordinates(e))
  canvas.onpointerup=canvas.onpointercancel=()=>{drag='';pointer=false}
  return sweep
}
