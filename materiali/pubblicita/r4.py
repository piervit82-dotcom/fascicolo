import asyncio
from playwright.async_api import async_playwright
V={'feed':dict(h=1350,pt=46,g1=24,chi='34px',h1='96px',g2=20,g2b=14,g3=30,th='600px',tw='290px',ew='380px',ef='31px',lg=18,sf='38px',cb='118px',ub='58px',bx=48,by=440,bs='190px',bf='26px'),
   'storia':dict(h=1920,pt=170,g1=40,chi='40px',h1='118px',g2=34,g2b=20,g3=60,th='800px',tw='380px',ew='400px',ef='33px',lg=26,sf='46px',cb='290px',ub='225px',bx=40,by=690,bs='220px',bf='30px')}
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for n,v in V.items():
      pg=await b.new_page(viewport={'width':1080,'height':v['h']})
      await pg.goto('file:///tmp/ad/ad4.html');await pg.wait_for_timeout(500)
      css=';'.join(f'--{k}:{x}px' if isinstance(x,int) else f'--{k}:{x}' for k,x in v.items())
      await pg.evaluate(f"document.body.style.cssText='{css}'");await pg.wait_for_timeout(300)
      await pg.screenshot(path=f'/tmp/ad/EssereInRegola-pubblicita-D-{n}.jpg',type='jpeg',quality=90)
    await b.close()
asyncio.run(m())
