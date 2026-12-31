const fs=require('fs'),file='outputs/index.html'
let html=fs.readFileSync(file,'utf8'),css='/* TeX Gyre Heros https://ctan.org/pkg/tex-gyre\n'+fs.readFileSync('work/license.txt','utf8')+'*/\n'
for(const style of ['regular','bold']){
const buf=fs.readFileSync('work/'+style+'.otf'),u=i=>buf.readUInt16BE(i),l=i=>buf.readUInt32BE(i)
let t=12;while(buf.toString('ascii',t,t+4)!=='cmap')t+=16
let c=l(t+8),p=c+l(c+8)
for(let j=0;j<u(c+2);j++){p=c+l(c+8+j*8);if(u(p)===4)break}
if(u(p)!==4)throw Error('cmap')
let n=u(p+6)/2
for(let ch of new Set(html.match(/[^\x00-\x7F]/g))){
let x=ch.charCodeAt(0),a=p+14
while(u(a)<x)a+=2
if(u(a+2*n+2)>x)throw Error(ch)
}
css+='@font-face{font-family:"TeX Gyre Heros";font-weight:'+(style==='regular'?400:700)+';src:url(data:font/otf;base64,'+buf.toString('base64')+') format("opentype")}\n'
}
html=html.replace('<style>','<style>\n'+css).replace('"Helvetica Việt Hóa","Helvetica Neue","Helvetica","Arial"','"Neue Helvetica World","Helvetica Việt Hóa","TeX Gyre Heros","Arial"')
fs.writeFileSync(file,html)
