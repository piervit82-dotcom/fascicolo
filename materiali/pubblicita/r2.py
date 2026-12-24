import asyncio
from playwright.async_api import async_playwright
V={'feed':dict(h=1350,top=700,g1=30,h1='80px',tw='300px',bp='60px',cb='120px',ub='56px',ttop='560px',th='530px'),
   'storia':dict(h=1920,top=1080,g1=140,h1='104px',tw='370px',bp='110px',cb='290px',ub='220px',ttop='800px',th='690px')}
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for n,v in V.items():
      pg=await b.new_page(viewport={'width':1080,'height':v['h']})
      await pg.goto('file:///tmp/ad/ad2.html');await pg.wait_for_timeout(500)
      css=';'.join(f'--{k}:{x}' for k,x in v.items() if k not in('h','ttop','th'))+f";--h:{v['h']}px"
      await pg.evaluate(f"document.body.style.cssText='{css}';document.querySelector('.tel').style.cssText+=';top:{v['ttop']};height:{v['th']}'")
      await pg.wait_for_timeout(200);await pg.screenshot(path=f'/tmp/ad/EssereInRegola-pubblicita-B-{n}.jpg',type='jpeg',quality=90)
    await b.close()
asyncio.run(m())
