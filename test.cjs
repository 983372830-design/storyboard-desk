const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').split('<script>')[1].split('</script>')[0];
new vm.Script(src);
const api=vm.runInNewContext(src.split('// UI')[0]+'\n;({samples,build,readPlan,compare,tc,csvText})');
const {samples,build,readPlan,compare,tc,csvText}=api;
const main=build(samples.mini.script,12),full=build(samples.full.script,60);
assert.equal(main.length,3);assert.equal(full.length,12);assert.equal(full[11].start,55);assert.equal(full[11].end,60);
assert.equal(tc(60),'01:00');assert.equal(tc(180),'03:00');assert.equal(full.reduce((a,n)=>a+n.frames,0),1440);
assert.equal(build(samples.mini.script,11).map(s=>s.len).join(','),'4,4,3');
assert.equal(compare(build(samples.mini.script.replace('茶水','热茶'),12),main).join(','),',文字改动,');
assert.equal(compare(main.slice(0,2),main).filter(Boolean).length,0);
assert.equal(build('杯子｜盛水｜固定｜seed=0',5)[0].seed,'0');
assert.equal(build('杯子 | 盛水 | 固定 | seed=2147483647',5)[0].seed,'2147483647');
assert.throws(()=>build('a|b|c|seed=2147483648',3));assert.throws(()=>build('a|b|seed=7',3));
assert.throws(()=>build('a||c',3));assert.throws(()=>build('',12));assert.throws(()=>build(samples.mini.script,16));
assert.throws(()=>build(samples.mini.script,5));assert.throws(()=>build(samples.mini.script,9.5));
assert.throws(()=>readPlan({nodes:[]}));assert.throws(()=>readPlan({nodes:[{type:'T2MovieInput'},{type:'T2MoviePlanner',widgets_values:['auto']}]}));
assert.equal(readPlan({...samples.mini,format:'shotdesk-1'}).script,samples.mini.script);
assert.equal(csvText(main).split('\r\n').length,4);
assert.ok(csvText(build('=1+2 | @text | -test',3)).includes("'=1+2"));
assert.ok(csvText(full).includes('"1320","1439","120"'));
let total=0;
for(let n=1;n<=90;n++){const txt=Array(n).fill('甲 | 乙 | 丙').join('\n');for(let t=n*2;t<=Math.min(180,n*5);t++){const s=build(txt,t);assert(s.every((x,i)=>x.len>=2&&x.len<=5&&x.start===(i?s[i-1].end:0)));assert.equal(s.at(-1).end,t);assert.equal(s.reduce((v,x)=>v+x.frames,0),24*t);total++}}
console.log('Valid shot and duration combinations verified:',total);
if(process.argv.length>=4){
 const workflow=JSON.parse(fs.readFileSync(process.argv[2],'utf8').replace(/^\uFEFF/,''));
 const timeline=JSON.parse(fs.readFileSync(process.argv[3],'utf8').replace(/^\uFEFF/,''));
 const p=readPlan(workflow),s=build(p.script,p.seconds);
 assert.equal(s.length,timeline.length);
 for(let i=0;i<s.length;i++){const a=s[i],b=timeline[i];assert.deepEqual([a.number,a.start,a.end,a.len,a.frames],[b.scene_index,b.start_seconds,b.end_seconds,b.duration_seconds,b.frames])}
 console.log('Timeline matches:',s.length,'shots,',p.seconds,'seconds,',s.reduce((a,n)=>a+n.frames,0),'frames. Seeded shots:',s.filter(x=>x.seed).map(x=>x.number));
}
