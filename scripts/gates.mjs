import {buildDossier,sourceImports,resolveGamePath,readGameTree} from '../vendor/makefun-game.ts'
import {readdirSync,readFileSync,statSync,lstatSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {join} from 'node:path'

const root=process.argv[2]||'out',game=join(root,'game')
const caps={text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:50331648,game_path_max_bytes:1000}
const list=readdirSync(game,{recursive:true})
const js=list.filter(f=>/\.m?js$/.test(f))
function check(name,fn){
  try{fn();console.log(name,'PASS')}
  catch(e){console.log(name,'FAIL',e.message);process.exitCode=1}
}
check('game_files',()=>{
  readGameTree(game,caps)
  assert(list.length<=993&&statSync(join(game,'index.html')).size<=1048576)
  for(const f of list)assert(!lstatSync(join(game,f)).isSymbolicLink())
})
check('references',()=>{
  for(const f of ['index.html',...js]){
    const code=readFileSync(join(game,f),'utf8')
    assert(!/https?:|serviceWorker|document\.cookie|\beval\(|\bFunction\(/i.test(code))
    const refs=f==='index.html'?[...code.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>m[1]):sourceImports(code)
    for(const ref of refs){
      const resolved=resolveGamePath(ref,f)
      assert(resolved&&statSync(join(game,resolved)).isFile(),ref)
    }
  }
})
check('screenshots',()=>{
  const dir=join(root,'screenshots')
  assert.deepEqual(readdirSync(dir).sort(),['1-cover.jpg','2-play.jpg','3-sweep.jpg','4-end.jpg'])
  for(const f of readdirSync(dir)){
    const data=readFileSync(join(dir,f))
    assert(data.length<=262144&&data.readUInt16BE(0)===0xffd8&&data.readUInt16BE(data.length-2)===0xffd9)
    const sof=data.indexOf(Buffer.from([255,192]))
    assert(sof>0&&data.readUInt16BE(sof+5)===800&&data.readUInt16BE(sof+7)===1280)
  }
})
check('dossier_matches',()=>{
  const expected=Buffer.from(buildDossier(root,caps))
  assert(expected.length<=1572864&&expected.equals(readFileSync(join(root,'dossier.json'))))
})
check('js_parses',()=>{
  for(const f of js)execFileSync(process.execPath,['--check',join(game,f)],{stdio:'inherit'})
})
