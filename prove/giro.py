import asyncio,sys,os
QUI=os.path.dirname(os.path.abspath(__file__))
PROBLEMI=[]
from playwright.async_api import async_playwright
FINTO=open(os.path.join(QUI,'finto-client.js')).read()
IPH='Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1'
async def m():
  async with async_playwright() as pw:
    b=await pw.chromium.launch()
    c=await b.new_context(viewport={'width':390,'height':844},user_agent=IPH,service_workers='block')
    await c.add_init_script(FINTO+"\nwindow.PROVA_UID='giro"+(sys.argv[1] if len(sys.argv)>1 else 'ci')+"';")
    await c.route('**/www.gstatic.com/**',lambda r:r.abort())
    p=await c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8080/app.html');await p.wait_for_timeout(1500)
    await p.click('.acc-google');await p.wait_for_timeout(2500)
    await p.evaluate("S.avvisoChiuso=1;S.discOk=true;S.benvenutoFatto=true;document.getElementById('layer').innerHTML='';")
    for fase in ['vuoto','tutti-si']:
      if fase=='tutti-si':
        await p.evaluate("Object.assign(prof(),{tipo:'bar',lavoratori:5,funghi:true,interrati:true,ascensore:true,minori:true,gravidanza:true,stranieri:true,giochi:true,tabacchi:true,acqua:'pozzo'})")
      scr=await p.evaluate("Object.keys({home:1,documenti:1,altro:1,scadenze:1,registri:1,etichette:1,profilo:1,bollettino:1,ispezioni:1,rischi:1,richiami:1,cassetta:1,link:1,settings:1,personale:1,persona:1})")
      for s in scr:
        ok=await p.evaluate(f"(()=>{{try{{go('{s}');return document.getElementById('app').innerHTML.length}}catch(e){{return 'ERR '+e.message}}}})()")
        if not isinstance(ok,int) or ok<200: print(fase,s,ok);PROBLEMI.append(s)
      for e in ['nas','vvf','itl','plq','gdf','gen']:
        ok=await p.evaluate(f"(()=>{{try{{go('ente','{e}');return document.getElementById('app').innerHTML.length}}catch(er){{return 'ERR '+er.message}}}})()")
        if not isinstance(ok,int) or ok<200: print(fase,'ente',e,ok);PROBLEMI.append(e)
      tot=await p.evaluate("ENTI.map(e=>e.id+':'+enteStats(e.id).total).join(' ')")
      print(fase,'voci per ente:',tot)
    print('errori:',errs)
    PROBLEMI.extend(errs)
    await b.close()
asyncio.run(m())
sys.exit(1 if PROBLEMI else 0)
