const {chromium}=require(process.env.HOME+'/.local/lib/node_modules/rea-agents/node_modules/playwright-core');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.HOME+'/.local/share/claude-seo/ms-playwright/chromium-1254/chrome-linux64/chrome',args:['--no-sandbox']});
try {
const p=await browser.newPage({viewport:{width:1440,height:900}});
const own='https://dustfactory.dev/blog/wallpapers/';
const measure=()=>p.evaluate(()=>{const rect=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return [r.x,r.y,r.width,r.height].map(Math.round).concat([s.borderRadius,s.fontSize,s.fontWeight,s.backgroundColor,s.columnCount,s.columnGap])};return {url:location.href,text:document.body.innerText.slice(0,550),body:getComputedStyle(document.body).backgroundColor, boxes:[...document.querySelectorAll('header,input,.pins,.art,[data-test-id="pin"]')].filter(e=>e.getBoundingClientRect().height).slice(0,12).map(e=>[e.tagName,e.className,rect(e)]),pins:[...document.querySelectorAll('a[href*="/pin/"]')].slice(0,3).map(e=>[e.href,rect(e)]),actions:[...document.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().height).slice(0,18).map(e=>e.innerText||e.getAttribute('aria-label'))}});
for(const width of [1440,390]){
await p.setViewportSize({width,height:900});
for(const [name,url] of [['pinterest','https://www.pinterest.com/'],['explore','https://www.pinterest.com/ideas/wallpaper/961657449766/'],['before',own]]){
try{await p.goto(url,{waitUntil:'domcontentloaded',timeout:16000});await p.waitForTimeout(750);const data=await measure();console.log(width,name,JSON.stringify(data));await p.screenshot({path:'.wallpaper-review/'+name+'-'+width+'.jpg',timeout:5000});
if(name==='explore'&&data.pins[0]){if(width===1440){await p.locator('a[href*="/pin/"]').first().hover({timeout:3000});console.log('hover',JSON.stringify((await measure()).actions));}await p.goto(data.pins[0][0],{waitUntil:'domcontentloaded',timeout:13000});await p.waitForTimeout(600);console.log(width,'pin',JSON.stringify(await measure()));}
}catch(e){console.log(String(e));}
}}
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
