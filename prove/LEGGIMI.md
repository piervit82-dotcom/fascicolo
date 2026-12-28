# Prove automatiche di EssereInRegola

`giro.py` apre l'app in un browser vero (Chromium, schermo da iPhone), fa l'accesso su un
finto Firebase locale e visita tutte le schermate e tutti gli enti, prima con il locale vuoto
e poi con il profilo più completo possibile. Se una schermata non si apre o compare un errore
JavaScript, la prova fallisce.

Girano da sole su GitHub (`.github/workflows/prove.yml`) a ogni modifica fuori dal ramo principale.

In locale:

    python3 -m http.server 8080          # nella cartella del sito
    node prove/finto-server.js           # finto Firebase sulla porta 8099
    python3 prove/giro.py
