const assert=require('node:assert/strict');
const {chromium}=require(process.env.HOME+'/.local/lib/node_modules/rea-agents/node_modules/playwright-core');
(async()=>{const b=await chromium.launch({executablePath:process.env.HOME+'/.local/share/claude-seo/ms-playwright/chromium-1254/chrome-linux64/chrome',args:['--no-sandbox']});
try{const ctx=await b.newContext({permissions:['clipboard-read','clipboard-write']});const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
const url='https://dustfactory.dev/blog/wallpapers/';
for(const width of [1440,390]){
await page.setViewportSize({width,height:900});
assert.equal((await page.goto(url+'?review=20261128',{waitUntil:'domcontentloaded'})).status(),200);
const field=page.locator('#wall-search'), tile=page.locator('.pin:visible .tile').first();
await page.locator('.search-icon').waitFor();
assert.equal(await page.locator('.pin').count(),334);
await page.screenshot({path:'.wallpaper-review/after-'+width+'.jpg'});
await field.fill('풍');
await page.locator('.suggestion-list button').getByText('풍경',{exact:true}).click();
assert.equal(await field.inputValue(),'풍경');
assert.ok(await page.locator('.pin:visible').count()<334);
await page.locator('.clear').click();
assert.equal(await page.locator('.pin:visible').count(),334);
await field.press('Escape');
await tile.click();
assert.equal(await page.locator('dialog').evaluate(e=>e.open),width===390);
assert.equal(await page.locator('.preview-dock').isVisible(),width===1440);
await page.locator('.options [data-key="desktop"]').click();
assert.equal(await page.locator('.options [data-key="desktop"]').getAttribute('aria-pressed'),'true');
await page.locator('.copy-link').click();
await page.waitForFunction(()=>document.querySelector('.copy-status').textContent.includes('복사했어요'));
const expected=await tile.getAttribute('data-pick');
assert.ok((await page.evaluate(()=>navigator.clipboard.readText())).endsWith('#'+expected));
await page.locator('.related-list button').first().click();
assert.notEqual(await page.locator('.detail:visible').getAttribute('data-detail'),expected);
await page.screenshot({path:'.wallpaper-review/detail-'+width+'.jpg'});
await page.keyboard.press('Escape');
assert.equal(await page.locator('.detail:visible').count(),0);
if(width===1440){
await tile.hover();
const quick=page.locator('.pin:visible').first().locator('.quick-dl');
assert.ok(await quick.evaluate(e=>getComputedStyle(e).opacity)>0 || await quick.isVisible());
assert.equal((await page.request.get(await quick.evaluate(e=>e.href),{headers:{Range:'bytes=0-31'}})).ok(),true);
}
const first=await tile.getAttribute('data-pick');
await page.reload({waitUntil:'networkidle',timeout:20000});
assert.notEqual(await tile.getAttribute('data-pick'),first);
console.log(width,'search, overlay, preview, device, copy, related, close, shuffle passed');
}
assert.deepEqual(errors,[]);
}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1});
