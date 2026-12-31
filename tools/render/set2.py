"""Every still on the site with the second-generation devices: cards, category heroes and scenes. Usage: set2.py cards|heroes|scenes [names]"""
import sys,os; sys.path.insert(0,'/tmp/vb-render')
import rend; from rend import *; import m2; from m2 import *
B=lambda f,*a,**k:(lambda:place(f(*a,**k),rot=(0,0,152)))
F=lambda f,r,*a,**k:(lambda:place(f(*a,**k),rot=r))
src=open('/tmp/vb-render/cards.py').read(); a=src.index('C={}'); b=src.index("if __name__"); exec(src[a:b])
C['iphone-pro-burgundy']=(B(m2.iphone_pro,'#521822'),7.7)
C['iphone-duo']=(F(duo,(0,0,-20),wall='w_goldr'),8.2); C['galaxy-fold']=(F(fold,(0,0,-18),'#a79cc4',wall='w_goldr'),9.2)
WIDE=('macbook','ipad','galaxy-tab','tv','speaker','iphone-duo','galaxy-fold','galaxy-flip','airpods-max','dualsense','ps5')
def still(n,w,h,spp,pre):
    f,S=C[n]; reset(); scene(w,h,spp); f(); light=n in('airpods','airpods-pro','ps5','dualsense','galaxy-ultra-white','iphone-pro-silver')
    phone=n.startswith(('iphone-','galaxy-ultra','galaxy-s','galaxy-a','galaxy-old','pixel'))
    if 'ps5' in n: studio(S,k=.8,front=5,top=40,warm='#e8eeff')
    else: studio(S,k=1.0 if light else 1.35,front=10 if phone else 0 if "macbook" in n else 3,top=0 if 'watch' in n else 42)
    if 'macbook' in n: L=[o for o in bpy.data.objects if o.type=='LIGHT' and o.location.x<-2*S]; [bpy.data.objects.remove(o) for o in L]; area((-3.2*S,.2*S,1.2*S),(0,0,0),.6*S,3*S,80*S*S,'#cfe0ff')
    if phone: p=S*S; area((3.0*S,-6.2*S,1.6*S),(0,0,0),2.2*S,4.6*S,62*p*(.6 if light else 1),'#fff3e6')
    wide=n.startswith(WIDE); cam((0,-7*S,1.3*S),(0,0,0),92 if wide else 108); out(pre+n)
H=['iphone-pro-burgundy','iphone-pro-glacier','iphone-pro-silver','iphone-pro-black','macbook-black','macbook-silver','macbook-sky','ipad-air','airpods-pro','watch-gold','watch-series','watch-ultra','galaxy-ultra-violet','galaxy-ultra-black','galaxy-ultra-sky','galaxy-ultra-white','pixel-olive','pixel-canyon','pixel-fog','pixel-obsidian','ps5','dualsense','tv','galaxy-fold-ultra','galaxy-flip']
if __name__=='__main__':
    k=sys.argv[1]; L=sys.argv[2:]
    for n in L or (C if k!='heroes' else H):
        pre={'cards':'c_','heroes':'h_','try':'y_'}[k]
        if k!='try' and not L and os.path.exists(f'/tmp/vb-render/out/{pre}{n}.png'): continue
        still(n,*((640,740,18) if k!='heroes' else (1000,1150,20)),pre); print('S',n,flush=True)
    print('CARDS-DONE')
