const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const svg=fs.readFileSync(path.join(__dirname,'../icons/icon.svg'),'utf8');
const jobs=[['icon-512.png',512,24],['icon-192.png',192,24],['maskable-512.png',512,0],['maskable-192.png',192,0],['apple-touch-icon.png',180,0],['favicon-32.png',32,12]];
for(const[n,s,rad]of jobs){await p.setViewportSize({width:s,height:s});
await p.setContent(`<html><body style="margin:0;background:transparent"><div style="width:${s}px;height:${s}px;border-radius:${rad*s/100}px;overflow:hidden">${svg.replace('width="512" height="512"',`width="${s}" height="${s}"`)}</div></body></html>`);
await p.screenshot({path:path.join(__dirname,'../icons',n),omitBackground:true});}
await b.close()})();
