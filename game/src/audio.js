let ctx,slide,brush
export let muted=false
function voice(type,hz){
  const osc=ctx.createOscillator(),gain=ctx.createGain()
  osc.type=type;osc.frequency.value=hz;gain.gain.value=0
  osc.connect(gain).connect(ctx.destination);osc.start()
  return {osc,gain:gain.gain}
}
export function enableSound(){
  if(ctx||!window.AudioContext)return
  ctx=new AudioContext()
  slide=voice('triangle',62);brush=voice('sawtooth',132)
}
export function toggleSound(){muted=!muted}
export function iceSound(g){
  if(!ctx)return
  const t=ctx.currentTime,s=g.active
  const speed=!muted&&g.phase==='moving'&&g.stones.includes(s)?Math.hypot(s.vx,s.vy):0
  slide.osc.frequency.value=48+speed*.15
  slide.gain.setTargetAtTime(speed*.00021,t,.04)
  brush.osc.frequency.value=190+60*Math.sin(g.time*35)
  brush.gain.setTargetAtTime(!muted&&g.sweeping?.016:0,t,.02)
}
export function clack(force){
  if(!ctx||muted)return
  for(const hz of [360,920,1580]){
    const v=voice('sine',hz),t=ctx.currentTime
    v.gain.setValueAtTime(Math.min(.13,force/1500),t)
    v.gain.exponentialRampToValueAtTime(.0001,t+.11)
    v.osc.stop(t+.12)
  }
}
