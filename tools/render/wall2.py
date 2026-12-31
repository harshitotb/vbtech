"""Original wallpapers: folded silk, path traced, so device screens carry real photographic detail."""
import sys; sys.path.insert(0,'/tmp/vb-render')
from rend import *
from PIL import Image, ImageDraw, ImageFont
def silk(name,w,h,base,a,b,seed,rim='#ffffff',k=1):
    reset(); s=scene(w,h,24,transparent=False); rng=np.random.default_rng(seed)
    asp=w/h; H=20; W=H*asp; n=620; X,Y=np.meshgrid(np.linspace(-W*.8,W*.8,n),np.linspace(-H*.8,H*.8,n),indexing='ij')
    th=rng.uniform(.5,1.1)*rng.choice([-1,1]); U=X*math.cos(th)+Y*math.sin(th); V=-X*math.sin(th)+Y*math.cos(th)
    p=rng.uniform(0,6.3,8); U=U+1.9*np.sin(V*.19+p[0])+.9*np.sin(V*.41+p[1]); 
    Z=1.7*np.sin(U*.42+p[2])+.95*np.sin(U*.93+.10*V+p[3])+.42*np.sin(U*1.9-.16*V+p[4])*(.5+.5*np.sin(V*.2+p[5]))
    Z=Z+.6*np.sqrt(np.sin(U*.5+.05*V+p[6])**2+.03)
    vs=np.stack([X,Y,Z],-1).reshape(-1,3); I=np.arange(n*n).reshape(n,n); f=np.stack([I[:-1,:-1],I[1:,:-1],I[1:,1:],I[:-1,1:]],-1).reshape(-1,4)
    me=bpy.data.meshes.new('silk'); me.from_pydata(vs.tolist(),[],f.tolist()); m=mat('silk'+name,base,.35,.34); bs=m.node_tree.nodes['Principled BSDF']
    bs.inputs['Sheen Weight'].default_value=.5; bs.inputs['Anisotropic'].default_value=.6
    link(me,m,ang=180)
    c=cam((0,0,60),(0,0,0),50); c.data.type='ORTHO'; c.data.ortho_scale=max(W,H); c.rotation_euler=(0,0,0)
    area((-W*1.3,H*.4,9),(0,0,0),6,26,5200*k,a); area((W*1.4,-H*.5,7),(0,0,0),5,24,4600*k,b); area((0,H*1.3,14),(0,0,0),20,3,1500*k,rim)
    s.view_settings.exposure=.55; s.cycles.adaptive_threshold=.08; out('../'+name); print(name,flush=True)
def ui(name,out_,light=True,t='9:41',d='Thursday 31 December'):
    im=Image.open(f'{name}.png').convert('RGB'); w,h=im.size; F='/usr/share/fonts/opentype/inter/InterDisplay-%s.otf'
    ov=Image.new('RGBA',im.size,(0,0,0,0)); g=ImageDraw.Draw(ov); col=(255,255,255,235) if light else (20,22,20,235)
    g.text((w/2,h*.112),d,font=ImageFont.truetype(F%'Medium',int(w*.052)),fill=col,anchor='mm')
    g.text((w/2,h*.185),t,font=ImageFont.truetype(F%'SemiBold',int(w*.25)),fill=col,anchor='mm')
    g.rounded_rectangle((w*.32,h*.983,w*.68,h*.988),20,fill=col)
    # status icons
    x,y=w*.80,h*.037
    for i in range(4): g.rounded_rectangle((x+i*w*.013,y-(i+2)*w*.0055,x+i*w*.013+w*.008,y),2,fill=col)
    g.rounded_rectangle((x+w*.065,y-w*.027,x+w*.12,y),7,outline=col,width=3); g.rounded_rectangle((x+w*.07,y-w*.022,x+w*.108,y-w*.005),4,fill=col)
    for s in (-1,1):
        cx=w*(.5+s*.36); cy=h*.93; r=w*.058; g.ellipse((cx-r,cy-r,cx+r,cy+r),fill=(20,20,24,120) if light else (255,255,255,120))
    # torch and camera
    cx,cy=w*.14,h*.93; q=w*.02; g.rounded_rectangle((cx-q*.55,cy-q*.4,cx+q*.55,cy+q*1.3),4,fill=col); g.polygon([(cx-q*.8,cy-q*1.3),(cx+q*.8,cy-q*1.3),(cx+q*.55,cy-q*.5),(cx-q*.55,cy-q*.5)],fill=col)
    cx=w*.86; g.rounded_rectangle((cx-q*1.3,cy-q*.8,cx+q*1.3,cy+q),6,fill=col); g.rounded_rectangle((cx-q*.55,cy-q*1.15,cx+q*.55,cy-q*.5),4,fill=col); g.ellipse((cx-q*.55,cy-q*.45,cx+q*.55,cy+q*.65),fill=(60,60,66,255))
    Image.alpha_composite(im.convert('RGBA'),ov).convert('RGB').save(f'{out_}.png')
def desk(name):
    im=Image.open(f'{name}.png').convert('RGBA'); w,h=im.size; ov=Image.new('RGBA',im.size,(0,0,0,0)); g=ImageDraw.Draw(ov); F='/usr/share/fonts/opentype/inter/Inter-%s.otf'
    g.rectangle((0,0,w,h*.034),fill=(8,8,12,110)); f=ImageFont.truetype(F%'Medium',int(h*.0165)); x=w*.03
    for t in ('Finder','File','Edit','View','Go','Window','Help'): g.text((x,h*.017),t,font=f,fill=(255,255,255,230),anchor='lm'); x+=g.textlength(t,font=f)+w*.014
    g.text((w*.985,h*.017),'Thu 31 Dec  9:41 AM',font=f,fill=(255,255,255,230),anchor='rm')
    n=9; s=h*.062; gp=h*.014; W=n*s+(n+1)*gp; x0=(w-W)/2; y0=h*.905; g.rounded_rectangle((x0,y0,x0+W,y0+s+2*gp),h*.026,fill=(235,235,245,70),outline=(255,255,255,70),width=2)
    P=['#2f7cf6','#f4f4f6','#33c759','#ff9f0a','#ff453a','#8e5bf0','#1c1c1e','#64d2ff','#d1d1d6']
    for i,c in enumerate(P):
        X=x0+gp+i*(s+gp); Y=y0+gp; g.rounded_rectangle((X,Y,X+s,Y+s),s*.24,fill=c); d='#ffffff' if c not in('#f4f4f6','#d1d1d6') else '#55565c'; cx,cy=X+s/2,Y+s/2; r=s*.24
        [lambda:g.ellipse((cx-r,cy-r,cx+r,cy+r),outline=d,width=5),lambda:g.rectangle((cx-r,cy-r,cx+r,cy+r),outline=d,width=5),lambda:g.rounded_rectangle((cx-r,cy-r*.8,cx+r,cy+r*.6),9,fill=d),lambda:g.polygon([(cx-r*.7,cy-r),(cx+r,cy),(cx-r*.7,cy+r)],fill=d)][i%4]()
    Image.alpha_composite(im,ov).convert('RGB').save(f'{name}.png')
if __name__=='__main__':
    P=(1000,2080)
    silk('w_goldr',*P,'#1a1410','#ffb347','#fff0d8',3,k=1.1); silk('w_violetr',*P,'#1b1730','#7a6bff','#ffd0e8',5); silk('w_redr',1000,2200,'#2a0a10','#ff5a48','#ffc890',8)
    silk('w_pixelr',*P,'#c9c4b4','#fff2d8','#9fc4b0',12,k=.55); silk('w_mac',2200,1400,'#10131c','#4a86ff','#ffc27a',21,k=1.1); silk('w_pad',1500,2130,'#10201f','#4ad0d8','#ffb27a',14); silk('w_fold',1700,1600,'#1a1626','#9a7cff','#ffc9a8',17); silk('w_tv',2200,1240,'#0a1024','#3a6bff','#ff8a4a',30,k=1.2)
    for a,b,l in (('w_goldr','w_gold',1),('w_violetr','w_violet',1),('w_pixelr','w_pixel',0)): ui(a,b,bool(l))
    import shutil; shutil.copy('w_redr.png','w_red.png'); desk('w_mac')
