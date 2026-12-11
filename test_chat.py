import os
from playwright.sync_api import sync_playwright
BASE = os.environ.get('FEYDA_BASE_URL', 'http://127.0.0.1:3000/')
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,args=['--no-sandbox']); pg=b.new_page(viewport={'width':1280,'height':900});err=[];pg.on('pageerror',lambda e:err.append(str(e)));pg.goto(BASE);pg.evaluate('localStorage.clear()');pg.reload();pg.locator('.landing-nav [data-lang=ar]').click();pg.locator('#botFab').click()
 def say(s):
  pg.locator('#botInput').fill(s);pg.locator('#botInput').press('Enter');return pg.locator('#botMessages .bot-msg.bot').last.inner_text()
 out=say('بغيت ندير فورماسيو');print('CASE:',out);assert 'تتعلّم' in out and 'تقدّم' in out
 assert pg.locator('#botChips [data-action="query:learn"]').count()==1;pg.locator('#botChips [data-action="query:learn"]').click();assert 'المجال' in pg.locator('#botMessages .bot-msg.bot').last.inner_text();pg.locator('#botChips [data-action="domain:design"]').click();out=pg.locator('#botMessages .bot-msg.bot').last.inner_text();print('DOMAIN:',out);assert '5 أسئلة' in out;pg.locator('#botChips [data-action="comp:design:learn"]').click();assert pg.evaluate('COMP.domainId')=='design' and pg.evaluate('COMP.goal')=='learn';assert pg.locator('#appShell').is_visible();print('TRAINING FLOW success')
 pg.locator('#botFab').click();cases=[('واش هو SEO','نتائج البحث العضوية'),('كيفاه نخرج كارت المقاول الذاتي','ANAE'),('كيفاش ندير portfolio','المشكلة'),('كيف نختار مورد','قارن'),('نحب نفتح متجر','تكلفة المنتج'),('شحال سعر اشتراك','4,500'),('بغيت نعطي فورماسيو','تقدّم تكوين'),('what is Google Analytics','GA4')]
 for question,term in cases:
  out=say(question);print(question,'=>',out[:160]);assert term in out,(question,term,out)
 # separate browser, start direct with explicit course field
 pg2=b.new_page();pg2.goto(BASE);answer=pg2.evaluate("botReply('je veux apprendre le design')");print('fr ready:',answer['html']);assert 'diagnostic' in answer['html'];
 print('errors',err);assert not err;b.close()
