// UI loop QA: OUT=/tmp/shots P=/start,/welcome FULL=1 [SKIP=1 skips onboarding first] [WAIT=ms] node scripts/qa/loop-shots.mjs (needs `npm run preview`).
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
const base = "http://localhost:4173"; const out = process.env.OUT; mkdirSync(out,{recursive:true});
const paths = (process.env.P||"/start,/welcome,/nope,/about").split(",");
const b = await chromium.launch();
for (const theme of ["dark","light"]) for (const vp of [{n:"390",w:390,h:844,m:true},{n:"1440",w:1440,h:900,m:false}]) {
  const ctx = await b.newContext({serviceWorkers:"block",viewport:{width:vp.w,height:vp.h},isMobile:vp.m,hasTouch:vp.m,reducedMotion:"reduce",colorScheme:theme});
  await ctx.addInitScript((t)=>localStorage.setItem("dawghwa:settings",JSON.stringify({theme:t})),theme);
  await ctx.route(u=>u.hostname!=="localhost", async r=>{try{const x=await fetch(r.request().url());await r.fulfill({status:x.status,contentType:x.headers.get("content-type")??undefined,body:Buffer.from(await x.arrayBuffer())})}catch{await r.abort()}});
  const p = await ctx.newPage();
  if (process.env.SKIP === "1") { await p.goto(base + "/welcome"); await p.getByRole("button", { name: "Skip" }).click(); await p.waitForURL(/\/$/); }
  for (const path of paths){ await p.goto(base+path); await p.waitForLoadState("networkidle",{timeout:15000}).catch(()=>{}); await p.waitForTimeout(Number(process.env.WAIT || 1500));
    await p.screenshot({path:`${out}/${path.replace(/\W/g,"_")}-${vp.n}-${theme}.png`,fullPage:process.env.FULL==="1"}); }
  await ctx.close();
}
await b.close();
