const html=require('fs').readFileSync('outputs/index.html','utf8')
const assert=require('assert')
class El{
children=[];set innerHTML(v){this.children=[]}append(b){this.children.push(b)}querySelectorAll(){return this.children}setAttribute(){}
}
const els={},document={querySelector:s=>els[s]??=new El(),createElement:()=>new El(),querySelectorAll:()=>[]}
eval(html.split('<script>')[1].split('</script>')[0]+`
function play(...nums){$('#clear').onclick();for(const n of nums)board.children.find(b=>b.value===n).onclick();assert(!$('#submit').disabled);$('#submit').onclick()}
assert.equal(board.children.length,16)
play(0,1,2,4);play(4,2,1,0);assert.equal(lives,3)
for(let i=5;i<8;i++)play(0,1,2,i)
assert.equal(lives,0);assert.equal(solved.length,4)
$('#again').onclick()
for(let i of [8,4,12,0])play(i,i+1,i+2,i+3)
assert.equal(lives,4);assert.equal(left.length,0);console.log('OK')
`)
