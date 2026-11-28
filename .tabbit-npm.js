const text = await page.evaluate(() => document.body.innerText);
const i = text.indexOf("Trusted Publisher");
const shot = await page.screenshot({fullPage: false});
return {url: page.url(), section: text.slice(i, i + 1000), shot: shot.path};