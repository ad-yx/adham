const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const sheets=require('./sheets.js');
const css=`
@page{size:A4;margin:7mm}
*{box-sizing:border-box}
html,body{margin:0;background:#fff;color:#000;font-family:"Liberation Sans",Arial,Helvetica,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:196mm;height:283mm;break-after:page;overflow:hidden;position:relative}
.page:last-child{break-after:auto}
.inner{font-size:var(--fs,8pt);line-height:1.22}
h1{margin:0;font-size:15pt;letter-spacing:.02em;border-bottom:1.2pt solid #000;padding-bottom:1mm;display:flex;justify-content:space-between;align-items:baseline}
h1 small{font-size:8.5pt;font-weight:400}
.chap{margin-top:2mm}
.chap>.cn{color:#000;font-weight:700;font-size:1.12em;padding:.8mm 0;border-top:1.2pt solid #000;border-bottom:.6pt solid #000;letter-spacing:.01em}
.cols{column-count:var(--cc,2);column-gap:2.6mm;padding-top:1.4mm}
.box{break-inside:avoid;border:.6pt solid #000;border-radius:1.2mm;margin:0 0 2mm;overflow:hidden}
.box .bt{color:#000;font-weight:700;padding:.5mm 1.8mm;font-size:1em;border-bottom:.6pt solid #000}.box.trap{border-style:dashed}.box.trap .bt{border-bottom-style:dashed}
.box ul{margin:0;padding:1mm 1.6mm 1mm 4.2mm}
.box li{margin:.5mm 0}
.foot{position:absolute;bottom:0;right:0;font-size:6pt}
`;
function html(){
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><style>${css}</style></head><body>`+
  sheets.map((s,i)=>`<div class="page" id="p${i}"><div class="inner" id="in${i}"><h1><span>${s.title}</span><small>${s.sub}</small></h1>`+
   s.chapters.map(c=>`<div class="chap"><div class="cn">${c.name}</div><div class="cols">`+
     c.boxes.map(b=>`<div class="box${b.color?' trap':''}"><div class="bt">${b.t}</div><ul>${b.items.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')+
   `</div></div>`).join('')+`</div></div>`).join('')+`</body></html>`;
}
(async()=>{
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:1200}});
  await p.setContent(html());
  const limit=283*3.7795; // px in a page
  const result=[];
  for(let i=0;i<sheets.length;i++){
    let chosen=null;
    for(const cc of [2,3]){
      for(let fs=9.4;fs>=6.4;fs-=0.1){
        await p.evaluate(({i,fs,cc})=>{const el=document.getElementById('in'+i);el.style.setProperty('--fs',fs+'pt');el.querySelectorAll('.cols').forEach(c=>c.style.setProperty('--cc',cc))},{i,fs,cc});
        const h=await p.evaluate(i=>document.getElementById('in'+i).getBoundingClientRect().height,i);
        if(h<=limit-4){chosen={fs:+fs.toFixed(1),cc,h};break}
      }
      if(chosen&&chosen.fs>=7.4)break; // 2 colonnes lisibles
      if(cc===2){chosen=null;}
    }
    // choisir la meilleure combinaison (police la plus grande)
    let best=null;
    for(const cc of [2,3]){
      for(let fs=9.4;fs>=6.0;fs-=0.1){
        await p.evaluate(({i,fs,cc})=>{const el=document.getElementById('in'+i);el.style.setProperty('--fs',fs+'pt');el.querySelectorAll('.cols').forEach(c=>c.style.setProperty('--cc',cc))},{i,fs,cc});
        const h=await p.evaluate(i=>document.getElementById('in'+i).getBoundingClientRect().height,i);
        if(h<=limit-4){if(!best||fs>best.fs)best={fs:+fs.toFixed(1),cc,h};break}
      }
    }
    await p.evaluate(({i,fs,cc})=>{const el=document.getElementById('in'+i);el.style.setProperty('--fs',fs+'pt');el.querySelectorAll('.cols').forEach(c=>c.style.setProperty('--cc',cc))},{i,fs:best.fs,cc:best.cc});
    result.push({course:sheets[i].title,...best});
  }
  console.log(JSON.stringify(result));
  const out=path.join(__dirname,'fiches_A4_essentiels.pdf');
  await p.pdf({path:out,format:'A4',printBackground:true,margin:{top:'7mm',bottom:'7mm',left:'7mm',right:'7mm'},preferCSSPageSize:true});
  fs.writeFileSync(path.join(__dirname,'fiches_A4_essentiels.html'),await p.content());
  await b.close();
})();
