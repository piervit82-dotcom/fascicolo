import asyncio
from playwright.async_api import async_playwright
V={'feed':dict(h=1350,pt=46,g1=26,chi='38px',h1='92px',g2=22,g3=26,th='560px',tw='270px',ew='300px',ef='29px',lw='26px',sf='30px',g4=22,cb='118px',ub='58px'),
   'storia':dict(h=1920,pt=150,g1=40,chi='42px',h1='112px',g2=34,g3=50,th='760px',tw='350px',ew='300px',ef='31px',lw='24px',sf='38px',g4=40,cb='270px',ub='210px')}
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for n,v in V.items():
      pg=await b.new_page(viewport={'width':1080,'height':v['h']})
      await pg.goto('file:///tmp/ad/ad3.html');await pg.wait_for_timeout(500)
      css=';'.join(f'--{k}:{x}px' if isinstance(x,int) else f'--{k}:{x}' for k,x in v.items())
      await pg.evaluate(f"document.body.style.cssText='{css}'");await pg.wait_for_timeout(200)
      await pg.screenshot(path=f'/tmp/ad/EssereInRegola-pubblicita-C-{n}.jpg',type='jpeg',quality=90)
    await b.close()
asyncio.run(m())
