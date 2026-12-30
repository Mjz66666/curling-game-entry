export const buttonX=625, centerY=397, house=248, hog=278, back=873, radius=22
export const ends=4, perTeam=6, dt=1/120
export const teams=['Foxes','Lynx'], colors=['#ff514b','#ffca37']
export const clamp=(x,min,max)=>Math.max(min,Math.min(max,x))
export function randomStream(seed){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}
