# original abstract wallpapers for device screens
import numpy as np
from PIL import Image
def flow(w,h,pal,seed,name,sc=1.0):
    rng=np.random.default_rng(seed)
    y,x=np.mgrid[0:h,0:w]; m=min(w,h); u=(x-w/2)/m*sc; v=(y-h/2)/m*sc
    for i in range(5):
        a,b,c,d=rng.uniform(.6,1.5,2).tolist()+rng.uniform(0,6.3,2).tolist()
        u,v=u+.42/(i+1)*np.sin(a*(i+1)*v*1.7+c),v+.42/(i+1)*np.cos(b*(i+1)*u*1.7+d)
    t=(np.sin(u*2.1+v*1.3)+1)/2; s=np.abs(np.sin(u*3.3-v*2.2))**7
    pal=np.array(pal,float); k=t*(len(pal)-1); i=np.clip(k.astype(int),0,len(pal)-2); f=(k-i)[...,None]; f=f*f*(3-2*f)
    c=pal[i]*(1-f)+pal[i+1]*f; c=c*(.55+.45*t[...,None])+s[...,None]*np.array([70,62,48])
    Image.fromarray(np.clip(c,0,255).astype('uint8')).save(f'/tmp/vb-render/{name}.png')
K=[6,6,8]
flow(720,1500,[K,[60,34,8],[226,168,60],[255,232,170],[90,90,98],K],3,'w_gold')
flow(720,1500,[K,[70,10,24],[190,40,60],[255,190,150],[40,12,30],K],8,'w_red')
flow(720,1500,[K,[30,24,80],[110,90,220],[200,190,255],[20,20,50],K],5,'w_violet')
flow(720,1500,[[230,226,216],[120,150,130],[245,200,150],[250,245,235],[90,120,110]],12,'w_pixel')
flow(1600,1000,[K,[10,28,70],[40,110,220],[190,220,255],[210,170,90],K],21,'w_mac')
flow(1000,1400,[K,[14,50,70],[60,150,180],[240,220,180],[200,120,60],K],14,'w_pad')
flow(1400,1300,[K,[40,30,60],[150,120,200],[240,210,220],[40,30,60],K],17,'w_fold')
flow(1920,1080,[K,[10,20,60],[30,80,230],[150,120,255],[250,210,120],K],30,'w_tv')
