import asyncio,sys,subprocess,os
from playwright.async_api import async_playwright
D=20.0
async def m():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page(viewport={'width':1080,'height':1920})
    await p.goto('file:///tmp/vid2/v2.html');await p.wait_for_timeout(1200)
    await p.evaluate("Promise.all(['800 40px A','700 40px A','500 40px A','40px AB','40px M'].map(f=>document.fonts.load(f)))");await p.wait_for_timeout(300)
    async def fr(t):
      await p.evaluate(f'disegna({t})');return await p.screenshot(type='jpeg',quality=92)
    if sys.argv[1]=='fermi':
      for t in sys.argv[2].split(','): open(f'/tmp/vid2/f-{t}.jpg','wb').write(await fr(float(t)))
    else:
      out='/tmp/vid2/video.tmp.mp4';n=int(D*30)
      ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','fade=t=out:st=%.2f:d=0.4,format=yuv420p'%(D-0.4),'-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
      for i in range(n): ff.stdin.write(await fr(i/30))
      ff.stdin.close();ff.wait();print('video ok')
    await b.close()
asyncio.run(m())
