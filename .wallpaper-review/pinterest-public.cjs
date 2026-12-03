const {chromium}=require(process.env.HOME+'/.local/lib/node_modules/rea-agents/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({executablePath:process.env.HOME+'/.local/share/claude-seo/ms-playwright/chromium-1254/chrome-linux64/chrome',args:['--no-sandbox','--remote-debugging-port=19337']});
try{const p=await b.newPage({viewport:{width:1440,height:900}});for(const url of ['https://www.pinterest.com/ideas/','https://www.pinterest.com/ideas/art/961238559656/','https://www.pinterest.com/search/pins/?q=wallpaper']){
await p.goto(url,{waitUntil:'domcontentloaded',timeout:15000});await p.waitForTimeout(1600);
console.log(await p.evaluate(()=>({url:location.href,text:document.body.innerText.slice(0,750),inputs:[...document.querySelectorAll('header input')].map(e=>[e.placeholder,e.getAttribute('aria-label'),getComputedStyle(e.parentElement).backgroundColor]),pins:[...document.querySelectorAll('a[href*="/pin/"]')].slice(0,4).map(e=>e.href),heroBackground:getComputedStyle(document.querySelector('header')).backgroundColor})).catch(()=>p.url()));
if(await p.locator('header input:visible').count()){
await p.locator('header input:visible').first().click({timeout:2500}).catch(()=>{});
console.log('focus', (await p.locator('body').innerText()).slice(0,430));
await p.locator('header input:visible').first().fill('wallpaper',{timeout:2500}).catch(()=>{});
await p.waitForTimeout(700);console.log('type', (await p.locator('body').innerText()).slice(0,500));}
}}finally{await b.close();}})().catch(e=>{console.error(e.message);process.exitCode=1});
