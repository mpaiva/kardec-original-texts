# Draws www/img/sky.webp. Needs numpy, scipy and Pillow. Run from this app's folder: python3 scripts/sky.py
import numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import gaussian_filter, zoom, map_coordinates
rng=np.random.default_rng(7); W,H=3600,900
def noise(h,w,cell,oct=6,p=.5,sx=1):
    o=np.zeros((h,w));a=1;t=0
    for i in range(oct):
        c=cell/2**i; gh,gw=int(h/c)+4,int(w/(c*sx))+4
        g=rng.random((gh,gw)); yy=np.arange(h)/c+1; xx=np.arange(w)/(c*sx)+1
        o+=a*map_coordinates(g,np.meshgrid(yy,xx,indexing='ij'),order=3 if c>6 else 1,mode='wrap'); t+=a;a*=p
        if c<2: break
    return o/t
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
X=np.linspace(0,1,W)[None,:]; Y=np.linspace(0,1,H)[:,None]
def key(stops):
    xs=[s[0] for s in stops]; return np.stack([np.interp(X[0],xs,[s[1][i] for s in stops]) for i in range(3)],-1)[None]
top=key([(0,(4,4,22)),(.2,(4,8,52)),(.45,(5,18,78)),(.65,(18,36,98)),(.82,(42,48,120)),(1,(58,60,138))])
hor=key([(0,(20,8,40)),(.2,(14,28,92)),(.42,(16,70,128)),(.6,(70,96,150)),(.75,(196,120,128)),(.88,(246,160,104)),(1,(255,196,120))])
g=ss(0,.66,Y)[...,None]**1.25
sky=top*(1-g)+hor*g
# nebula
n1=noise(H,W,420,7,.55); n2=noise(H,W,300,7,.55); wy=(noise(H,W,500,4)-.5)*340; wx=(noise(H,W,500,4)-.5)*340
yy,xx=np.mgrid[0:H,0:W]; m=map_coordinates(n1,[yy+wy,xx+wx],order=1,mode='reflect'); m2=map_coordinates(n2,[yy+wx,xx+wy],order=1,mode='reflect')
fade=(1-ss(.10,.34,X)); cloud=np.clip((m-.46)*4.2,0,1)**1.5; c2=np.clip((m2-.5)*4.6,0,1)**1.6; dust=np.clip((m2-.38)*3.2,.12,1)
core=np.exp(-(((X-.045)*W/360)**2+((Y-.30)*H/230)**2))
sky+= fade[...,None]*(cloud[...,None]*np.array([190,44,96])+c2[...,None]*np.array([40,80,220])*.9)*dust[...,None]
sky+= (fade*core*(.35+.9*m))[...,None]*np.array([255,190,120])*.95
# milky way / aurora in the night part
band=np.exp(-((Y-(.34+.16*np.sin(X*9)+.05*np.sin(X*23)))/.13)**2)*ss(.16,.3,X)*(1-ss(.52,.7,X))
sky+= (band*(.25+1.1*np.clip(m-.35,0,1)))[...,None]*np.array([70,190,190])*.9
# clouds at dawn
cl=noise(H,W,150,6,.52,4.5); cl=np.clip((cl-.5)*5,0,1)*ss(.58,.78,X)*np.exp(-((Y-.36)/.2)**2)
sky=sky*(1-.55*cl[...,None])+cl[...,None]*.55*np.array([255,172,150])
# stars
st=np.zeros((H,W)); dens=(1-ss(.55,.85,X[0])); 
for k,(cnt,s,b) in enumerate([(5200,0,.55),(900,.8,3.2),(130,1.5,16)]):
    l=np.zeros((H,W)); x=(rng.random(cnt)*W).astype(int); y=(rng.random(cnt)**1.3*H*.72).astype(int); keep=rng.random(cnt)<dens[x]; l[y[keep],x[keep]]=(.3+.7*rng.random(keep.sum()))*b
    st+=gaussian_filter(l,s) if s else l
big=gaussian_filter(np.where(st>1.2,st,0),5)*5
sky+=(st*(1-.7*cl)*235)[...,None]*np.array([.95,.97,1])+(big*120)[...,None]*np.array([.6,.8,1])
# sun
sx,sy=.955,.60; r=np.hypot((X-sx)*W,(Y-sy)*H)
sky+=(np.exp(-r/210)*1.0+np.exp(-(r/30)**2)*1.3)[...,None]*np.array([255,214,150])
img=np.clip(sky,0,255)
# mountains
def ridge(base,amp,cell,seed,p=.5):
    global rng; rng=np.random.default_rng(seed); r=noise(4,W,cell,8,p)[1]; r=1-np.abs(r-.5)*2.6; return base-amp*(r-.5)*2
rise=ss(.07,.24,X[0]); haze=hor*.72+np.array([10,18,60])*.28
lay=[(.60,.16,620,3,.66),(.655,.12,420,11,.42),(.70,.085,300,21,.22),(.755,.06,220,33,.08)]
deep=key([(0,(3,4,24)),(.5,(3,12,52)),(.75,(20,20,62)),(1,(44,26,66))])
for b,a,c,s,hz in lay:
    yr=(ridge(b,a,c,s)+(1-rise)*.5)*H
    tex=noise(H,W,90,6,.6); gx=np.gradient(gaussian_filter(tex,1.2),axis=1)*26
    mask=np.clip(np.arange(H)[:,None]-yr[None,:]+.5,0,1)[...,None]
    col=deep*(1-hz)+haze*hz
    d=np.clip((np.arange(H)[:,None]-yr[None,:])/(H*.16),0,1)[...,None]
    sh=(1+np.clip(gx,-.5,.7)*(1-.6*d[...,0]))[...,None]
    c_=col*sh; c_=c_*(1-.5*d*hz*1.6)+haze*(.5*d*hz*1.6)
    img=img*(1-mask)+c_*mask
# lake with reflection
wl=int(H*.775); dep=H-wl; rows=np.arange(dep); src=np.clip(wl-1-(rows*1.55).astype(int),0,H-1)
ref=img[src]; ref=gaussian_filter(ref,(2.2,.6,0)); rp=noise(dep,W,26,4,.6,7); off=((rp-.5)*(8+rows[:,None]*.16)*2.2)
cx=np.clip(xx[:dep]+off,0,W-1).astype(int); ref=np.take_along_axis(ref,cx[...,None].repeat(3,2),1)
ref=ref*(.74+.22*(rp-.5)[...,None]*2)+np.array([0,6,34])*.25
lk=ss(.16,.30,X[0])[None,:,None]; img[wl:]=img[wl:]*(1-lk)+ref*lk
mist=np.exp(-((np.arange(H)-wl)/20.)**2)[:,None]*(.15+.85*noise(H,W,240,4,.5,5))*rise[None]; img=img*(1-.45*mist[...,None])+haze*1.15*.45*mist[...,None]
img+=rng.normal(0,2.2,(H,W,1)); im=Image.fromarray(np.clip(img,0,255).astype('uint8')); im.save('www/img/sky.webp',quality=84,method=6)
