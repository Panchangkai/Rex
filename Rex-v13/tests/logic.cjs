const vm=require('node:vm'),assert=require('node:assert/strict')
const src=require('fs').readFileSync('dist/portrait.js','utf8')
const range={value:0,max:9600,setAttribute(){}},button={setAttribute(){}}
const ctx={localStorage:{getItem(){return 'bad'},setItem(){throw Error('full')}},
  active:0,playing:false,interval:null,names:['a'],movie:()=>false,art:()=>'',orb:()=>'',btn:()=>'',
  D:{open:true,querySelector:s=>s.includes('input')?range:button},S:{open:false},
  document:{addEventListener:(k,f)=>ctx.key=f},$:()=>({}),
  clearInterval(){},setInterval:f=>ctx.tick=f}
vm.runInNewContext('const '+src.slice(src.indexOf('store=(()'),src.indexOf('return fallback\n}')+17)+'\nvar saved=restore("times",{})\n'+src.slice(src.indexOf('function play('),src.indexOf('D.oncancel')),ctx)
ctx.play(1)
ctx.tick()
assert.equal(ctx.saved['0-1'],1)
ctx.pauseDemo()
ctx.tick()
assert.equal(range.value,1)
ctx.key({key:'ArrowRight',preventDefault(){}})
assert.equal(range.value,11)
range.value=9599
ctx.pauseDemo()
ctx.tick()
assert.equal(ctx.playing,false)
ctx.pauseDemo()
assert.equal(ctx.playing,true)
assert.equal(ctx.restore('times',{})['0-1'],0)
console.log('OK')
