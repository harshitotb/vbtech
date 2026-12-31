from lib import *
W='/tmp/vb-render/'
def screen(w,h,r,y,img,loc=(0,0),name='screen',es=1.0):
    bz=mat('bezel','#020203',0,.08,1); s=mat('scr_'+img,'#000000',0,.12,0,img=W+img+'.png',es=es)
    x,z=loc
    return [slab(w,h,.03,r,.012,bz,(x,y,z),name='bezel',es=2), slab(w-.34,h-.34,.012,r-.17,.003,s,(x,y-.0165,z),uv=True,name=name,es=1)]
def btns(w,side,items,m): return [slab(.09,l,.26,.04,.03,m,(side*(w/2+.02),0,z),es=2,n=4) for z,l in items]
def iphone_pro(col='#5c1420',met=None,wall='w_gold',hi=1):
    w,h,d=7.19,15.0,.875; body=mat('ipbody'+col,met or col,1,.36); gls=mat('ipglass'+col,col,.25,.33,.15)
    o=[slab(w,h,d,1.35,.3,body,n=14,es=6)]
    o+=screen(w-.24,h-.24,1.24,-d/2-.004,wall)
    o.append(slab(2.0,.58,.012,.29,.003,mat('bezel'),(0,-d/2-.03,6.55),es=1))
    # full-width camera plateau
    o.append(slab(w-.5,4.1,.34,1.12,.15,body,(0,d/2+.1,5.05),n=14))
    o.append(slab(5.55,7.9,.02,.75,.008,gls,(0,d/2+.006,-2.35),es=2,n=10))
    y=d/2+.26
    for x,z in ((-2.05,6.0),(-2.05,4.05),(-.2,5.02)): o+=lens(.86,(-x*-1 if 0 else -x,y,z),body,.26)
    o.append(disc(.3,(-2.5,y,6.0),mat('flash','#f6e8c8',0,.25,1,emit='#fff0d0',es=.15),.03)); o.append(disc(.3,(-2.5,y,4.05),mat('lensblack','#050507',0,.35),.03)); o.append(disc(.09,(-2.5,y,5.02),mat('lensblack'),.03,n=12))
    o+=btns(w,1,[(3.2,1.7)],body)+btns(w,-1,[(3.9,1.05),(2.5,1.05),(5.4,.65)],body)
    return group(o,'iphone')
def iphone_std(col='#cdbfe6',wall='w_violet',cams='v'):
    w,h,d=7.15,14.96,.795; body=mat('isbody'+col,col,1,.33); gls=mat('isglass'+col,col,0,.16,.6)
    o=[slab(w,h,d,1.3,.16,body,n=14),slab(w-.16,h-.16,.03,1.22,.012,gls,(0,d/2,0),n=14,es=2)]
    o+=screen(w-.16,h-.16,1.22,-d/2,wall); o.append(slab(2.0,.58,.012,.29,.003,mat('bezel'),(0,-d/2-.03,6.55),es=1))
    fx,fz=.65,5.0
    if cams=='v':
        o.append(slab(2.0,4.0,.22,1.0,.1,gls,(2.15,d/2+.08,5.0),n=14))
        for z in (5.95,4.05): o+=lens(.8,(2.15,d/2+.18,z),body,.2)
    elif cams=='d':
        o.append(slab(3.2,3.2,.16,.95,.07,gls,(1.75,d/2+.06,5.6),n=14))
        for x,z in ((2.5,6.35),(1.0,4.85)): o+=lens(.74,(x,d/2+.13,z),body,.2)
        fx,fz=1.0,6.4
    elif cams=='1': o+=lens(.85,(2.3,d/2,6.0),body,.26); fx,fz=.9,6.0
    elif cams=='air':
        o.append(slab(w-.6,2.5,.36,1.2,.15,gls,(0,d/2+.12,5.95),n=14)); o+=lens(.86,(2.2,d/2+.28,5.95),body,.22); fx,fz=-1.6,5.95
    elif cams=='pro':
        o.append(slab(3.75,3.85,.2,1.1,.09,gls,(1.5,d/2+.08,5.35),n=14))
        for x,z in ((2.4,6.25),(2.4,4.45),(.75,5.35)): o+=lens(.82,(x,d/2+.17,z),body,.26)
        fx,fz=.75,6.75
    o.append(disc(.24,(fx,d/2+(.31 if cams=='air' else .18 if cams in 'pro' and cams=='pro' else .14 if cams=='d' else .01),fz),mat('flash','#f6e8c8',0,.25,1,emit='#fff0d0',es=.15)))
    o+=btns(w,1,[(3.2,1.7)],body)+btns(w,-1,[(3.9,1.0),(2.5,1.0)],body)
    return group(o,'iphone_std')
def galaxy(col='#4f4a78',wall='w_violet',kind='ultra'):
    R=.3 if kind=='old' else .95
    w,h,d=7.81,16.36,.79; body=mat('gxbody'+col,col,1,.3)
    if kind=='std': w,h=7.17,14.96
    gls=mat('gxglass'+col,col,.15,.3,.3)
    o=[slab(w,h,d,R,.18,body,n=12),slab(w-.16,h-.16,.03,R-.07,.012,gls,(0,d/2,0),n=12,es=2)]
    o+=screen(w-.14,h-.14,R-.07,-d/2,wall); o.append(disc(.17,(0,-d/2-.02,7.5),mat('lensblack','#050507',0,.35),.02,rot=(pi,0,0)))
    cx=w/2-1.25; cz=h/2-3.43
    if kind!='old': o.append(slab(1.95,6.1,.14,.97,.06,gls,(cx,d/2+.05,cz),n=14))
    for z in (cz+2,cz,cz-2): o+=lens(.83,(cx,d/2+(.02 if kind=='old' else .11),z),mat('gxring','#17181c',1,.25),.22)
    if kind!='std':
      for z in (6.2,4.75): o+=lens(.5,(.75,d/2+.01,z),mat('gxring'),.14)
    o.append(disc(.22,(cx-1.9,d/2+.01,cz+2.5),mat('flash','#f6e8c8',0,.25,1,emit='#fff0d0',es=.15)))
    o+=btns(w,1,[(1.9,1.2),(4.1,2.2)],body)
    return group(o,'galaxy')
def pixel(col='#6d7560',met='#8b9080',wall='w_pixel'):
    w,h,d=7.2,15.28,.85; body=mat('pxbody'+col,met,1,.18); gls=mat('pxglass'+col,col,0,.42,.05)
    o=[slab(w,h,d,1.45,.24,body,n=14),slab(w-.2,h-.2,.04,1.38,.015,gls,(0,d/2,0),n=14,es=2)]
    o+=screen(w-.18,h-.18,1.38,-d/2,wall); o.append(disc(.2,(0,-d/2-.02,6.75),mat('lensblack','#050507',0,.35),.02,rot=(pi,0,0)))
    o.append(slab(6.3,2.3,.3,1.14,.12,body,(0,d/2+.12,4.95),n=16)); y=d/2+.27
    o.append(slab(6.02,2.02,.03,1.0,.012,mat('pxbar','#040506',0,.05,1),(0,y+.005,4.95),n=16,es=2))
    for x in (2.05,.45,-1.15): o+=lens(.7,(x,y+.01,4.95),mat('gxring','#17181c',1,.25),.06)
    o.append(disc(.24,(-2.35,y+.015,5.35),mat('flash','#f6e8c8',0,.25,1,emit='#fff0d0',es=.15),.02)); o.append(disc(.14,(-2.35,y+.015,4.6),mat('thermo','#1c1d22',0,.2,1),.02))
    o+=btns(w,1,[(3.2,1.0),(1.1,2.0)],body)
    return group(o,'pixel')
def half(w,h,d,r,body,back):
    return [slab(w,h,d,r,.12,body,n=8),slab(w-.14,h-.14,.03,r-.06,.012,back,(0,d/2,0),n=8,es=2)]
def fold(col='#5a5470',ang=62,wall='w_fold'):
    w,h,d=7.4,15.8,.42; body=mat('fdbody'+col,col,1,.3); gls=mat('fdglass'+col,col,.15,.28,.3); obj=[]
    sm=mat('scr_'+wall,'#000000',0,.12,0,img=W+wall+'.png',es=1.0); bz=mat('bezel','#020203',0,.08,1)
    for s in (-1,1):
        P=half(w,h,d,.6,body,gls); P.append(slab(w-.02,h-.12,.03,.5,.012,bz,(0,-d/2,0),es=2,n=8))
        sc=slab(w-.14,h-.4,.012,.35,.003,sm,(-s*.08,-d/2-.0165,0),uv=True,es=1,n=8)
        for l in sc.data.uv_layers[0].data: l.uv[0]=l.uv[0]*.5+(.5 if s>0 else 0)
        P.append(sc)
        if s>0:
            P.append(slab(1.9,5.6,.16,.95,.07,gls,(2.4,d/2+.06,4.6),n=12))
            for z in (6.3,4.6,2.9): P+=lens(.76,(2.4,d/2+.13,z),mat('gxring','#17181c',1,.25),.18)
        g=group(P,'half'); 
        for c in g.children: c.location.x+=s*w/2; c.location.y+=d/2
        g.rotation_euler=(0,0,s*-math.radians((180-ang*2)/2 if 0 else -28)); obj.append(g)
    obj.append(lathe([(0,-h/2+.1),(.34,-h/2+.1),(.34,h/2-.1),(0,h/2-.1)],body,(0,.32,0),(pi/2,0,0),n=24))
    e=bpy.data.objects.new('fold',None); bpy.context.scene.collection.objects.link(e)
    for o in obj:o.parent=e
    return e
def flip(col='#e8b4c0',wall='w_red'):
    w,h,d=7.5,8.35,.6; body=mat('flbody'+col,col,1,.28); gls=mat('flglass'+col,col,.05,.22,.5); obj=[]
    sm=mat('scr_'+wall,'#000000',0,.12,0,img=W+wall+'.png',es=1.0); bz=mat('bezel','#020203',0,.08,1)
    for s in (-1,1):
        P=half(w,h,d,.9,body,gls); P.append(slab(w-.16,h-.02,.03,.8,.012,bz,(0,-d/2,0),es=2,n=8))
        sc=slab(w-.42,h-.16,.012,.65,.003,sm,(0,-d/2-.0165,-s*.08),uv=True,es=1,n=8)
        for l in sc.data.uv_layers[0].data: l.uv[1]=l.uv[1]*.5+(.5 if s>0 else 0)
        P.append(sc)
        if s>0:
            P.append(slab(w-.5,h-.5,.03,.65,.012,bz,(0,d/2+.012,0),es=2,n=8))
            for z in (2.9,1.0): P+=lens(.72,(2.4,d/2+.02,z),mat('gxring','#17181c',1,.25),.14)
        g=group(P,'half')
        for c in g.children: c.location.z+=s*h/2; c.location.y+=d/2
        g.rotation_euler=(math.radians(-38 if s>0 else 0),0,0); obj.append(g)
    obj.append(lathe([(0,-w/2+.2),(.4,-w/2+.2),(.4,w/2-.2),(0,w/2-.2)],body,(0,.42,0),(0,0,pi/2),n=24))
    e=bpy.data.objects.new('flip',None); bpy.context.scene.collection.objects.link(e)
    for o in obj:o.parent=e
    return e
def duo(col='#e9e8e4',wall='w_gold'):
    w,h,d=16.46,11.78,.52; b=mat('duo'+col,col,1,.28)
    return group([slab(w,h,d,1.15,.16,b,n=12)]+screen(w-.16,h-.16,1.07,-d/2,wall),'duo')
def macbook(col='#2b2c30',ang=108,wall='w_mac'):
    w,dp=31.2,22.1; al=mat('mb'+col,col,1,.36); key=mat('mbkey','#08080a',0,.5); well=mat('mbwell','#101013',.4,.5); o=[]
    base=slab(w,dp,1.05,1.0,.22,al,(0,0,0),(-pi/2,0,0),n=10); o.append(base)   # y=depth,z up
    top=.525
    o.append(slab(27.6,10.9,.02,.45,.006,well,(0,3.6,top+.004),(-pi/2,0,0),es=1))
    o.append(slab(12.9,8.0,.02,.5,.006,mat('mbpad'+col,col,1,.28),(0,-6.6,top+.006),(-pi/2,0,0),es=2))
    rows=[14,14,14,13,12]; U=27.1
    ks=[]
    for r in range(6):
        y=8.55-r*1.8+(-.0 if r else .12); 
        ws=[1]*14 if r<1 else [[1]*13+[1.55],[1.55]+[1]*13,[1.8]+[1]*11+[1.8],[2.35]+[1]*10+[2.35],[1,1,1,1.25,5.6,1.25,1,1,1,1]][r-1]
        tot=sum(ws); x=-U/2
        for q in ws:
            kw=q/tot*U; ks.append(slab(kw-.22,1.58 if r else 1.4,.09,.2,.035,key,(x+kw/2,y,top+.05),(-pi/2,0,0),n=3,es=2)); x+=kw
    o+=ks
    for s in (-1,1): o.append(slab(1.0,10.6,.02,.1,.005,mat('spk','#060607',0,.8),(s*14.65,3.6,top+.002),(-pi/2,0,0),es=1,n=3))
    lid=[slab(w,21.6,.5,1.0,.16,al,(0,0,10.8),n=10)]
    lid+= [slab(w-.3,21.3,.03,.9,.012,mat('bezel','#020203',0,.08,1),(0,-.25,10.8),es=2), slab(w-1.0,20.3,.012,.55,.003,mat('scr_'+wall,'#000000',0,.12,0,img=W+wall+'.png',es=1.0),(0,-.267,10.85),uv=True,es=1)]
    lid.append(slab(2.6,.62,.012,.2,.003,mat('bezel'),(0,-.275,20.75),es=1))
    L=group(lid,'lid'); L.location=(0,dp/2-.1,.55); L.rotation_euler=(math.radians(-(ang-90)),0,0)
    o.append(lathe([(0,-13),(.38,-13),(.38,13),(0,13)],mat('hinge','#0b0b0d',.3,.4),(0,dp/2-.1,.4),(0,0,pi/2),n=16))
    e=group(o,'macbook'); L.parent=e; return e
def ipad(col='#b9bcc4',wall='w_pad'):
    w,h,d=17.75,24.97,.53; b=mat('pd'+col,col,1,.38); o=[slab(w,h,d,1.8,.1,b,n=12)]
    o+=[slab(w-.14,h-.14,.03,1.73,.012,mat('bezel','#020203',0,.08,1),(0,-d/2,0),es=2,n=12),slab(w-1.5,h-1.5,.012,1.0,.003,mat('scr_'+wall,'#000000',0,.12,0,img=W+wall+'.png',es=1.0),(0,-d/2-.0165,0),uv=True,es=1,n=12)]
    o.append(slab(3.0,3.0,.16,.95,.06,b,(6.6,d/2+.05,10.3),n=10)); o+=lens(.85,(6.6,d/2+.12,10.3),b,.12)
    return group(o,'ipad')
def airpods(tips=True):
    wh=mat('apwhite','#f1f1ef',0,.16,.7); inn=mat('apinner','#dcdcd9',0,.4); blk=mat('apgrille','#1a1a1c',.6,.5); sil=mat('apsil','#c8c8cc',1,.2); o=[]
    cw,ch,cd=6.0,4.6,2.2; cut=.75
    outer=lambda X,Y,Z: rbox(X,Y,Z,(0,0,0),(cw/2,cd/2,ch/2),1.08)
    def low(X,Y,Z):
        holes=np.minimum(capsule(X,Y,Z,(-1.35,0,.55),(-1.35,0,3),.62),capsule(X,Y,Z,(1.35,0,.55),(1.35,0,3),.62))
        return np.maximum(np.maximum(outer(X,Y,Z),Z-cut),-holes)
    bd=((-3.2,3.2),(-1.3,1.3),(-2.5,2.6))
    o.append(sdfmesh(low,bd,wh,.055,name='case'))
    lid=sdfmesh(lambda X,Y,Z:np.maximum(np.maximum(outer(X,Y,Z),cut+.03-Z),-(outer(X,Y,Z)+.22)),bd,wh,.055,name='lid'); L=group([lid],'lidg')
    lid.location=(0,-.95,-cut); L.location=(0,.95,cut); L.rotation_euler=(math.radians(-78),0,0)
    o.append(lathe([(0,-1.6),(.13,-1.6),(.13,1.6),(0,1.6)],mat('apsil'),(0,1.0,cut),(0,0,pi/2),n=16))
    o.append(disc(.09,(0,-cd/2-.0,-.1),mat('led','#aaffbb',emit='#7dffa0',es=2),.02,rot=(pi,0,0)))
    def bud(s,loc,rot):
        f=lambda X,Y,Z: smin(smin(ell(X,Y,Z,(0,0,0),(.78,.72,.86)),capsule(X,Y,Z,(.1*s,-.35,-.2),(.12*s,-.42,-2.15),.36,.3),.35),capsule(X,Y,Z,(-.2*s,.4,.12),(-.42*s,.85,.2),.5,.42),.3)
        q=[sdfmesh(f,((-1.6,1.6),(-1.6,1.8),(-2.8,1.3)),wh,.07)]
        if not tips: return place(group([sdfmesh(lambda X,Y,Z: smin(ell(X,Y,Z,(0,0,0),(.8,.78,.84)),capsule(X,Y,Z,(.1*s,-.3,-.2),(.12*s,-.42,-2.35),.36,.3),.35),((-1.6,1.6),(-1.6,1.8),(-3,1.3)),wh,.07),slab(.3,.62,.05,.15,.02,blk,(.35*s,-.5,.42),(.55,0,s*.5),es=2,n=6),slab(.45,.6,.06,.2,.02,blk,(-.5*s,.55,.1),(0,0,s*.8),es=2,n=6),lathe([(.29,0),(.31,.05),(.25,.1),(0,.1)],sil,(.12*s,-.42,-2.62),(pi/2,0,0),n=24)],'bud'),loc,rot)
        tip=lathe([(.42,0),(.62,.12),(.58,.42),(.36,.62),(.2,.55),(0,.5)],mat('aptip','#fafafa',0,.5),(-.38*s,.85,.2),(0,0,s*.35))
        q+=[tip, slab(.3,.62,.05,.15,.02,blk,(.35*s,-.5,.42),(.55,0,s*.5),es=2,n=6), lathe([(.29,0),(.31,.05),(.25,.1),(0,.1)],sil,(.12*s,-.42,-2.4),(pi/2,0,0),n=24)]
        return place(group(q,'bud'),loc,rot)
    B=[bud(-1,(-2.35,-.6,4.6),(6,12,-150)),bud(1,(2.15,-.9,5.7),(-8,-14,150))]
    e=group(o,'airpods'); L.parent=e
    for b in B:b.parent=e
    return e
def watch(col='#1c1c1f',band='#1a1b1f',wall='w_gold',ultra=False):
    al=mat('wc'+col,col,1,.24); bd=mat('wb'+band,band,0,.55); gl=mat('wglass','#010102',0,.03,1); o=[]
    if ultra: o+=[slab(4.4,4.9,1.15,1.2,.16,al,n=16,es=4),slab(3.7,4.25,.1,1.0,.03,gl,(0,-.56,0),n=16,es=3),slab(.1,1.1,.36,.05,.03,mat('orange','#ff6a1a',0,.4),(-2.24,0,0),n=4,es=2)]
    else: o+=[slab(3.9,4.6,1.0,1.15,.42,al,n=16,es=8),slab(3.62,4.32,.24,1.05,.2,gl,(0,-.45,0),n=16,es=6)]
    # original watch face
    ink=lambda n,c:mat(n,c,emit=c,es=1.6)
    for r,c,f in ((1.45,'#e2b34f',.78),(1.2,'#d9d9de',.55),(.95,'#4a8cff',.66)):
        bm=bmesh.new(); N=60; v=[]
        for k in range(int(N*f)+1):
            a=pi/2-2*pi*k/N; v.append([bm.verts.new((q*math.cos(a),0,q*math.sin(a))) for q in (r,r-.17)])
        for a,b in zip(v,v[1:]): bm.faces.new((a[0],a[1],b[1],b[0]))
        me=bpy.data.meshes.new('arc'); bm.to_mesh(me); bm.free(); a=link(me,ink('arc'+c,c),False); a.location=(0,-.62 if ultra else -.58,0); o.append(a)
    for ang,l,wd in ((60,.55,.1),(-55,.75,.07)): 
        h=slab(wd,l,.01,.03,.003,ink('hand','#ffffff'),(0,0,0),n=3,es=1); a=math.radians(ang); h.rotation_euler=(0,a,0); h.location=(math.sin(a)*l/2,-.63 if ultra else -.59,math.cos(a)*l/2); o.append(h)
    o.append(lathe([(0,0),(.36,0),(.4,.05),(.4,.28),(.34,.34),(0,.34)],al,(2.18 if ultra else 1.92,.02,.95),(0,0,-pi/2),n=36)); o.append(slab(.08,1.35,.36,.04,.03,al,(1.95,.02,-.85),n=4,es=2))
    # band loop
    bm=bmesh.new(); rings=[]; N=64
    for k in range(N+1):
        t=k/N; a=math.radians(41)+t*math.radians(360-82)
        cy,cz=2.9*-math.cos(a)+2.45, 2.95*math.sin(a); 
        nrm=Vector((0,-math.cos(a),math.sin(a))); wd=2.55-.5*math.sin(t*pi)**.6; th=.13
        ring=[]
        for (px,pt) in [(-1,-1),(-.92,-1.25),(.92,-1.25),(1,-1),(1,1),(.92,1.25),(-.92,1.25),(-1,1)]:
            p=Vector((px*wd/2,cy,cz))+nrm*(pt*th); ring.append(bm.verts.new(p))
        rings.append(ring)
    for a,b in zip(rings,rings[1:]):
        for k in range(8): bm.faces.new((a[k],a[(k+1)%8],b[(k+1)%8],b[k]))
    bm.faces.new(rings[0]); bm.faces.new(rings[-1]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    me=bpy.data.meshes.new('band'); bm.to_mesh(me); bm.free(); o.append(link(me,bd,name='band'))
    return group(o,'watch')
def ps5():
    wh=mat('pswhite','#eceef2',0,.42); blk=mat('psblack','#08090b',0,.12,.8); lt=mat('pslight','#2f6bff',emit='#3d7bff',es=9); o=[]
    H,D=35.8,21.6
    o.append(slab(D-2.6,H-2.4,5.4,2.0,.5,blk,(0,0,0),(0,0,pi/2)))
    for s in (-1,1):
        for (z0,z1) in ((-H/2,1.9),(2.15,H/2)):
            nz,ny=36,30; bm=bmesh.new(); G=[[],[]]
            for j in range(nz+1):
                rows=[[],[]]
                for i in range(ny+1):
                    v=i/ny*2-1; z=z0+(z1-z0)*j/nz; zz=z/(H/2)
                    y=v*(D/2-.5*abs(zz)**4*2)
                    fl=.9*max(0,-v)**2.2+.75*abs(zz)**3+.25*max(0,v)**3
                    x=s*(2.95+.35+fl-.55*(1-v*v)*(1-zz*zz)*.6)
                    rows[0].append(bm.verts.new((x+s*.22,y,z))); rows[1].append(bm.verts.new((x-s*.22,y,z)))
                for q in (0,1): G[q].append(rows[q])
            for q in (0,1):
                for j in range(nz):
                    for i in range(ny): bm.faces.new((G[q][j][i],G[q][j][i+1],G[q][j+1][i+1],G[q][j+1][i]))
            for j in range(nz):
                for i in (0,ny): bm.faces.new((G[0][j][i],G[0][j+1][i],G[1][j+1][i],G[1][j][i]))
            for i in range(ny):
                for j in (0,nz): bm.faces.new((G[0][j][i],G[0][j][i+1],G[1][j][i+1],G[1][j][i]))
            bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('fin'); bm.to_mesh(me); bm.free()
            f=link(me,wh if z0<0 else wh,name='fin',ang=50); b=f.modifiers.new('b','BEVEL'); b.width=.12; b.segments=3; b.limit_method='ANGLE'; o.append(f)
        o.append(slab(.12,H-6,.18,.05,.04,lt,(s*2.78,-D/2+1.0,1),n=3,es=1))
    o.append(slab(.35,12.5,.12,.17,.04,mat('slot','#000000',0,.6),(1.2,-D/2+1.27,-8),es=2,n=6))
    o.append(slab(.5,.16,.1,.07,.03,mat('port','#303238',.8,.3),(-.8,-D/2+1.27,-3),es=1,n=4)); o.append(slab(.5,.16,.1,.07,.03,mat('port'),(-.8,-D/2+1.27,-4.2),es=1,n=4))
    o.append(slab(12,9,.7,3,.2,blk,(0,0,-H/2-.2),(-pi/2,0,0)))
    return group(o,'ps5')
def dualsense(shell='#eef0f4'):
    wh=mat('dswhite'+shell,shell,0,.45); blk=mat('dsblack','#0b0c0f',0,.35,.2); o=[]
    def F(X,Y,Z,inner=0):
        X=np.abs(X)
        b=rbox(X,Y,Z,(0,0,1.2),(5.6,1.75,2.55),1.5); 
        g=capsule(X,Y,Z,(5.3,.1,1.2),(6.35,1.0,-3.5),2.0,1.42)
        return smin(b,g,1.6)
    bd=((-9.5,9.5),(-3.2,3.6),(-7.6,4.8))
    # white shell minus centre lower region; black core slightly smaller
    def cut(X,Z): 
        A=np.abs(X); return np.maximum(A-(3.85+.42*np.clip(1.2-Z,-3,9)*.42),Z-1.1)
    o.append(sdfmesh(lambda X,Y,Z:np.maximum(F(X,Y,Z),-cut(X,Z)),bd,wh,.085))
    o.append(sdfmesh(lambda X,Y,Z:F(X,Y,Z)+.12,bd,blk,.11))
    f=-1.75
    o.append(slab(6.3,3.1,.3,.55,.12,wh,(0,f-.0,2.1),(math.radians(-4),0,0),n=8))
    for s in (-1,1): o.append(slab(.12,2.7,.08,.05,.03,mat('pslight','#2f6bff',emit='#3d7bff',es=9),(s*3.32,f-.06,2.15),(0,s*.08,0),n=3,es=1))
    for s in (-1,1):
        o.append(lathe([(1.42,.35),(1.42,0),(1.33,-.1),(1.2,-.05),(1.12,.35)],blk,(s*2.55,f+.1,-.85)))
        o.append(lathe([(0,-.62),(.62,-.64),(.8,-.74),(.88,-.7),(.9,-.62),(.85,-.5),(.42,-.38),(.42,.2)],mat('stick','#121317',0,.6),(s*2.55,f+.1,-.85)))
        o.append(slab(2.6,.9,.9,.42,.35,blk,(s*5.0,-.1,3.62),(0,s*.12,0),n=8)); o.append(slab(2.6,1.0,1.7,.4,.35,blk,(s*5.0,1.25,3.55),(0,s*.12,0),n=8))
    def ys(x,z):
        Y=np.linspace(-3,1,400); v=F(np.full(400,x),Y,np.full(400,z)); return float(Y[np.argmax(v<0)])
    ic=mat('btnclear','#dfe2e8',0,.12,1)
    for a in range(4):
        x,z=math.cos(a*pi/2),math.sin(a*pi/2)
        o.append(lathe([(0,-.42),(.42,-.4),(.5,-.28),(.5,.3)],ic,(5.2+.98*x,ys(5.2+.98*x,1.9+.98*z)+.3,1.9+.98*z),n=48))
        o.append(slab(.72 if a%2==0 else .62,.62 if a%2==0 else .72,.35,.18,.1,ic,(-5.2+.7*x,ys(-5.2+.7*x,1.9+.7*z)+.02,1.9+.7*z),n=6,es=3))
    o.append(slab(.7,.45,.08,.2,.03,mat('stick'),(0,f+.12,-.35),es=2))
    return group(o,'dualsense')
def tv(wall='w_tv'):
    b=mat('tvb','#0e0f12',.8,.35); w,h=122,70
    o=[slab(w,h,2,1,.3,b),slab(w-.6,h-.6,.1,.8,.03,mat('bezel','#020203',0,.08,1),(0,-1,0),es=2),slab(w-1.6,h-1.6,.05,.4,.01,mat('scr_'+wall,'#000000',0,.12,0,img=W+wall+'.png',es=1.0),(0,-1.07,0),uv=True,es=1)]
    for s in (-1,1): o.append(slab(1.2,24,1.2,.5,.3,b,(s*42,-4,-h/2-2.6),(pi/2-.12,0,0),n=5)); 
    return group(o,'tv')

def headphones(col='#2a2d38'):
    al=mat('hp'+col,col,1,.35); cu=mat('hpc'+col,col,0,.85); st=mat('hps','#c9cbd2',1,.18); o=[]
    for s in (-1,1):
        o.append(slab(6.6,8.6,2.6,3.2,1.0,al,(s*7.6,0,0),(0,0,pi/2),n=16,es=8)); o.append(slab(6.2,8.2,1.9,3.0,.9,cu,(s*5.7,0,0),(0,0,pi/2),n=16,es=6))
        o.append(lathe([(0,0),(.22,0),(.22,4.2),(0,4.2)],st,(s*7.7,0,3.9),(pi/2,0,0),n=16))
    N=48; bm=bmesh.new(); R=[]
    for k in range(N+1):
        a=pi*(.02+.96*k/N); c=Vector((7.7*math.cos(a),0,7.8+4.6*math.sin(a))); R.append([bm.verts.new(c+Vector((.34*math.cos(a)*math.cos(t),(.34+1.1*math.sin(a)**2)*math.sin(t),.34*math.sin(a)*math.cos(t)))) for t in [2*pi*q/14 for q in range(14)]])
    for a,b in zip(R,R[1:]):
        for q in range(14): bm.faces.new((a[q],a[(q+1)%14],b[(q+1)%14],b[q]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('hb'); bm.to_mesh(me); bm.free(); o.append(link(me,cu))
    return group(o,'headphones')
def speaker():
    bk=mat('spb','#17161a',0,.75); gd=mat('spg','#c79a45',1,.25); gr=mat('spgr','#2b2826',.2,.7); o=[slab(26,16,14,1.2,.5,bk)]
    o.append(slab(24,14,.3,.7,.1,gr,(0,-7,0))); o.append(slab(24.3,14.3,.22,.8,.08,gd,(0,-6.98,0)))
    for i in range(-22,23): o.append(slab(.12,13.4,.12,.05,.04,mat('spbk','#0a0a0b',0,.6),(i*.52,-7.18,0),n=2,es=1))
    o.append(slab(14,3.4,.1,.4,.03,gd,(0,0,8.02),(-pi/2,0,0)))
    for x in (-5,-2.5,0): o.append(lathe([(0,0),(.75,0),(.8,.1),(.75,.8),(.6,.9),(0,.9)],gd,(x,0,8.05),(pi/2,0,0),n=32))
    return group(o,'speaker')
