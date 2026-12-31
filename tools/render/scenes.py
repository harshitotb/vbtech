import sys; sys.path.insert(0,'/tmp/vb-render')
from rend import *
Q=float(__import__('os').environ.get('Q','1')); SP=int(40*Q+24)
D=(1920,1080); M=(900,1350)
def sc(sz,**k): reset(); return scene(int(sz[0]*(Q if Q<1 else 1)),int(sz[1]*(Q if Q<1 else 1)),SP,**k)
def camera_macro(sz,m):
    sc(sz,transparent=False); wallp(60,'#070608'); place(iphone_pro(),rot=(0,0,158) if not m else (0,0,168))
    studio(9,k=1.5,front=30); cam((-5.5,-21,8.5) if not m else (-2,-30,8),(-.4 if not m else 0,0,4.6 if not m else 3.2),75,dof=(21.5 if not m else 30,1.4 if not m else 2.8))
def keyboard(sz,m):
    sc(sz,transparent=False); wallp(120,'#060608'); mb=place(macbook('#2b2c30'),rot=(0,0,-24))
    U=27.1; wh=mat('legend','#ffffff',emit='#ffffff',es=.9)
    for r,(ws,t) in enumerate([([1]*13+[1.55],'`1234567890-='),([1.55]+[1]*13,' QWERTYUIOP[]\\'),([1.8]+[1]*11+[1.8]," ASDFGHJKL;'"),([2.35]+[1]*10+[2.35],' ZXCVBNM,./')],1):
        x=-U/2; tot=sum(ws)
        for i,q in enumerate(ws):
            kw=q/tot*U
            if i<len(t) and t[i]!=' ':
                c=bpy.data.curves.new('t','FONT'); c.body=t[i]; c.size=.72; c.align_x='CENTER'; c.align_y='CENTER'; o=bpy.data.objects.new('t',c); bpy.context.scene.collection.objects.link(o); c.materials.append(wh); o.location=(x+kw/2,8.55-r*1.8,.525+.1); o.parent=mb
            x+=kw
    area((-20,14,30),(0,0,0),30,14,52000,'#bcd4ff'); area((40,-10,18),(0,0,0),8,50,52000,'#ffcf8a'); cam((-9,-33,11) if not m else (-8,-40,20),(2.5,4,2.2) if not m else (0,4,3),62 if not m else 50,dof=(30 if not m else 38,1.6))
def eco(sz,m):
    sc(sz,transparent=False); floor(0); wallp(90,'#08080a')
    if not m:
        place(macbook('#2b2c30'),(0,8,.55),(0,0,0)); place(ipad('#b9bcc4'),(-29,2,12.4),(-8,0,16)); place(iphone_pro('#9fb6c6',wall='w_gold'),(21.5,-4,7.45),(-6,0,-14)); place(watch('#1c1c1f','#20201f'),(31.5,-5,2.75),(0,0,-22)); place(airpods(),(-15,-13,2.35),(0,0,12))
        cam((1,-92,17),(1,0,10.5),41)
    else:
        place(macbook('#2b2c30'),(0,16,.55),(0,0,0)); place(ipad('#b9bcc4'),(-9.5,0,12.4),(-8,0,12)); place(iphone_pro('#9fb6c6',wall='w_gold'),(7,-6,7.45),(-6,0,-12)); place(watch('#1c1c1f','#20201f'),(12.6,-13,2.75),(0,0,-20)); place(airpods(),(-5,-19,2.35),(0,0,10))
        cam((0,-108,34),(0,0,9),62)
    area((-60,-10,50),(0,0,8),14,60,90000,'#cfe0ff'); area((60,0,45),(0,0,8),14,60,90000,'#ffd9a0'); area((0,40,60),(0,0,6),90,14,110000); area((0,60,30),(0,90,20),80,8,30000,'#ffcf8a')
def galaxy_s(sz,m):
    sc(sz,transparent=False); floor(0); wallp(80,'#0a0812')
    k=0 if not m else 1
    place(fold('#38343f'),(-13,2,7.95) if not k else (-6.5,8,7.95),(0,0,14)); place(galaxy('#4a4684'),(4,-2,8.2) if not k else (7.5,-1,8.2),(0,0,158)); place(flip('#e8b4c0'),(17,0,4.25) if not k else (-6,-9,4.25),(0,0,-22))
    area((-40,-10,35),(0,0,8),10,50,38000,'#b9a8ff'); area((40,0,30),(0,0,8),10,40,38000,'#ffd9b0'); area((0,30,40),(0,0,6),60,10,42000,'#cfc4ff'); area((0,62,-6),(0,80,14),70,6,30000,'#7a5cff'); cam((0,-62,11) if not k else (0,-78,19),(1,0,8.6) if not k else (0,0,7.2),46 if not k else 62)
def pixel_s(sz,m):
    sc(sz,transparent=False); bpy.context.scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.7,.7,.68,1); floor(0,'#e9e6df',.45); wallp(70,'#e9e6df')
    C=[('#6d7560','#8b9080'),('#c99a86','#d8b09c'),('#c4d6a8','#b4c49c')]
    for i,(c,mm) in enumerate(C): place(pixel(c,mm),((-10.5+10.5*i,abs(i-1)*3,7.65) if not m else (-5.6+5.6*i,(i)*6-3,7.65)),(0,0,160+i*10 if not m else 160))
    area((-40,-30,50),(0,0,6),30,30,46000,'#fff3e0'); area((50,-10,40),(0,0,6),20,40,26000); cam((0,-62,12) if not m else (0,-74,16),(0,0,8),58 if not m else 66)
def gaming(sz,m):
    sc(sz,transparent=False); floor(0,'#04050a',.14); wallp(95,'#070a18')
    if not m: place(tv(),(8,60,46)); place(ps5(),(-42,8,18.6),(0,0,-38)); place(dualsense(),(16,-26,9.6),(-24,8,14)); cam((0,-140,27),(0,0,34),35)
    else: place(tv(),(0,62,62),s=.8); place(ps5(),(-12,14,18.6),(0,0,-34)); place(dualsense(),(8,-30,9.6),(-24,8,12)); cam((0,-150,36),(0,0,29),50)
    area((-90,-10,60),(-10,0,15),20,90,220000,'#4a7dff'); area((90,-20,50),(0,0,15),20,80,150000,'#7a5cff'); area((-10,-60,90),(0,0,10),60,30,60000,'#e8f0ff'); area((0,70,3),(0,95,40),130,6,90000,'#2f6bff')
def tv_s(sz,m):
    sc(sz,transparent=False); floor(0,'#0a0908',.25); wallp(26,'#15120e'); place(tv(),(0,10,56),s=1 if not m else .62)
    if not m: place(speaker(),(-82,2,8),(0,0,18)); cam((0,-260,58),(0,0,52),48)
    else: place(speaker(),(0,-10,8)); cam((0,-250,60),(0,0,46),62)
    area((0,18,56),(0,26,56),130 if not m else 80,80 if not m else 46,420000,'#ffb45a'); area((0,-120,150),(0,0,30),90,60,500000,'#fff0dc')
def universe(sz,m):
    sc(sz,transparent=False); wallp(120,'#07070a')
    L=[(lambda:iphone_pro(),(0,0,0),(8,10,158),1.25),(lambda:macbook('#2b2c30'),(-27,26,2),(14,0,24),.95),(lambda:watch('#e0c79c','#20201f'),(13,-4,8.5),(8,6,-26),1.15),(lambda:airpods(),(-13.5,-4,-6),(12,-10,14),1.1),(lambda:pixel(),(27,16,-5),(-6,-14,150),1.1),(lambda:dualsense(),(16.5,0,-9),(-26,10,22),.75),(lambda:galaxy('#4a4684'),(-13.5,10,14),(10,24,155),.8),(lambda:ps5(),(41,50,13),(0,10,-38),.75)]
    P=None if not m else [(0,0,0),(-4,32,15),(8.5,-4,9),(-7.5,-6,-9),(10.5,16,-13),(7,-6,-10.5),(-10,8,12),(13,52,22)]
    for i,(f,l,r,s) in enumerate(L): place(f(),l if not m else P[i],r,s*(1 if not m else .8 if i==1 else .85))
    area((-50,-20,30),(0,0,0),10,60,60000,'#cfe0ff'); area((50,-15,25),(0,0,0),10,60,60000,'#ffcf8a'); area((0,-10,60),(0,0,0),60,20,45000); area((0,70,-30),(0,120,10),120,10,70000,'#c79a45')
    cam((0,-78,3),(0,0,0),50 if not m else 58,dof=(76,2.2))
S=dict(macro=camera_macro,keyboard=keyboard,ecosystem=eco,galaxy=galaxy_s,pixel=pixel_s,gaming=gaming,living=tv_s,universe=universe)
if __name__=='__main__':
    for n in sys.argv[1:] or S:
        for m,sz in ((0,D),(1,M)): S[n](sz,m); out(f's_{n}_{"m" if m else "d"}')
    print('done')
