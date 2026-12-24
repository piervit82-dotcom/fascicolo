import numpy as np, wave
SR=44100; D=20.0; N=int(SR*D)
L=np.zeros(N); R=np.zeros(N)
rng=np.random.default_rng(7)
def add(sig,t,g=1.0,pan=0.0):
    i=int(t*SR); n=min(len(sig),N-i)
    if n<=0: return
    L[i:i+n]+=sig[:n]*g*(1-max(pan,0)); R[i:i+n]+=sig[:n]*g*(1+min(pan,0))
def env(n,a,d):
    t=np.arange(n)/SR; return np.minimum(t/a,1)*np.exp(-t/d)
def lp(x,a): # passa-basso semplice
    y=np.zeros_like(x); s=0
    for i in range(len(x)): s+=a*(x[i]-s); y[i]=s
    return y
# bussata: colpo sordo su legno
def knock():
    n=int(0.25*SR); t=np.arange(n)/SR
    body=np.sin(2*np.pi*(180*np.exp(-t*20)+90)*t)*np.exp(-t*28)
    click=lp(rng.normal(0,1,n),0.25)*np.exp(-t*120)
    return body*0.9+click*0.6
def boom():
    n=int(1.4*SR); t=np.arange(n)/SR
    s=np.sin(2*np.pi*(110*np.exp(-t*6)+38)*t)*np.exp(-t*3.2)
    s+=lp(rng.normal(0,1,n),0.05)*np.exp(-t*6)*0.5
    return s
def whoosh(dur=0.5):
    n=int(dur*SR); t=np.arange(n)/SR
    nz=rng.normal(0,1,n); e=np.sin(np.pi*t/dur)**2
    return lp(nz,0.08)*e*1.2
def tap():
    n=int(0.08*SR); t=np.arange(n)/SR
    return lp(rng.normal(0,1,n),0.5)*np.exp(-t*90)*0.8+np.sin(2*np.pi*1800*t)*np.exp(-t*120)*0.3
def tick(f=1500):
    n=int(0.12*SR); t=np.arange(n)/SR
    return (np.sin(2*np.pi*f*t)+0.4*np.sin(2*np.pi*f*2*t))*np.exp(-t*45)*0.5
def pop():
    n=int(0.3*SR); t=np.arange(n)/SR
    return np.sin(2*np.pi*(240*np.exp(-t*12)+60)*t)*np.exp(-t*14)
def ding():
    n=int(1.2*SR); t=np.arange(n)/SR
    return (np.sin(2*np.pi*1318*t)*0.6+np.sin(2*np.pi*1975*t)*0.35)*np.exp(-t*4)*0.6
for k in [0.04,0.45,0.86]: add(knock(),k,1.0)
add(boom(),1.3,1.0)
add(whoosh(0.45),1.95,0.5); add(whoosh(0.6),3.55,0.5)
for k in [4.75,6.2,7.1]: add(tap(),k,0.9)
for i in range(6): add(tick(1400+i*90),7.9+i*0.38,0.8,pan=0.4)
def timbro():
    n=int(0.35*SR); t=np.arange(n)/SR
    return np.sin(2*np.pi*(150*np.exp(-t*25)+55)*t)*np.exp(-t*16)+lp(rng.normal(0,1,n),0.35)*np.exp(-t*60)*0.7
for k in [11.6,12.15,12.7,13.25]: add(timbro(),k+0.12,1.0)
for k in [11.6,12.15,12.7,13.25]: add(whoosh(0.14),k-0.02,0.25)
# salita prima della chiusura
n=int(0.8*SR); tt=np.arange(n)/SR; nz=rng.normal(0,1,n)
add(lp(nz,0.02)*np.linspace(0,1,n)**2*0.0+ (nz-lp(nz,0.15))*np.linspace(0,1,n)**3*0.5,16.5,0.6)
add(whoosh(0.4),13.6,0.35)
add(ding(),15.6,0.8)
add(whoosh(0.5),16.95,0.4); add(boom()*0.5,17.3,0.7)
# base ritmica leggera da 3.8 a 19.6, 100 bpm
bpm=100; b=60/bpm
def kick():
    n=int(0.4*SR); t=np.arange(n)/SR
    return np.sin(2*np.pi*(120*np.exp(-t*30)+45)*t)*np.exp(-t*9)
def hat():
    n=int(0.06*SR); t=np.arange(n)/SR
    x=rng.normal(0,1,n); x=x-lp(x,0.3); return x*np.exp(-t*70)*0.35
t0=3.8; k=0
while t0+k*b/2<19.4:
    tt=t0+k*b/2
    if k%2==0: add(kick(),tt,0.6)
    else: add(hat(),tt,0.5,pan=-0.3)
    if k%4==2:
        n=int(0.18*SR); t2=np.arange(n)/SR; nz=rng.normal(0,1,n); cl_=(nz-lp(nz,0.2))*np.exp(-t2*30)
        add(cl_,tt,0.28,pan=0.2)
    k+=1
# tappeto armonico (La minore → Fa → Do → Sol), morbido
def pad(freqs,dur):
    n=int(dur*SR); t=np.arange(n)/SR
    s=sum(np.sin(2*np.pi*f*t)+0.3*np.sin(2*np.pi*f*2.003*t) for f in freqs)
    e=np.minimum(t/0.6,1)*np.minimum((dur-t)/0.6,1)
    return s*e/len(freqs)
prog=[[220,261.6,329.6],[174.6,220,261.6],[196,261.6,329.6],[196,246.9,293.7]]
bar=4*b; t=3.8; i=0
while t<19.6:
    d=min(bar,19.9-t); add(pad(prog[i%4],d),t,0.16); t+=bar; i+=1
# basso
def bass(f,dur):
    n=int(dur*SR); t=np.arange(n)/SR
    return (np.sin(2*np.pi*f*t)+0.3*np.sin(2*np.pi*2*f*t))*np.exp(-t*3)*np.minimum(t/0.01,1)
roots=[110,87.3,98,98]; t=3.8; i=0
while t<17.2:
    for h in range(4):
        tb=t+h*b
        if tb<17.2: add(bass(roots[i%4],b*0.9),tb,0.35)
    t+=4*b; i+=1
# fine: accordo luminoso
add(pad([261.6,329.6,392,523.3],2.6),17.3,0.22)
m=np.stack([L,R],1); m=m/np.max(np.abs(m))*0.89
# dissolvenza finale
f=int(0.5*SR); m[-f:]*=np.linspace(1,0,f)[:,None]
with wave.open('/tmp/aud/suono.wav','wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes())
print('ok')
