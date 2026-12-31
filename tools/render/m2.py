"""Second-generation models: real optical stacks, unibody fillets, anodised metal, seams and ports."""
import sys; sys.path.insert(0,'/tmp/vb-render')
import models as M
from models import *
def N(m,t,**k):
    n=m.node_tree.nodes.new(t)
    for a,v in k.items(): setattr(n,a,v)
    return n
def bsdf(m): return m.node_tree.nodes['Principled BSDF']
def grain(m,scale=70,strength=.05,dist=.004,rough=.06):
    """bead-blasted micro texture and slight roughness variation"""
    L=m.node_tree.links; b=bsdf(m); tc=N(m,'ShaderNodeTexCoord'); n=N(m,'ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=3
    L.new(tc.outputs['Object'],n.inputs['Vector']); bp=N(m,'ShaderNodeBump'); bp.inputs['Strength'].default_value=strength; bp.inputs['Distance'].default_value=dist
    L.new(n.outputs['Fac'],bp.inputs['Height']); L.new(bp.outputs['Normal'],b.inputs['Normal'])
    n2=N(m,'ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=.55; n2.inputs['Detail'].default_value=6; L.new(tc.outputs['Object'],n2.inputs['Vector'])
    r=b.inputs['Roughness'].default_value; mr=N(m,'ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.3; mr.inputs['From Max'].default_value=.7; mr.inputs['To Min'].default_value=r-rough/2; mr.inputs['To Max'].default_value=r+rough/2
    L.new(n2.outputs['Fac'],mr.inputs['Value']); L.new(mr.outputs['Result'],b.inputs['Roughness'])
def metal(name,col,rough=.3,spec=None,g=True):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m=mat(name,col,1,rough); b=bsdf(m); b.inputs['Specular Tint'].default_value=hexc(spec or '#ffffff')
    if g: grain(m)
    return m
def satin_glass(name,col,rough=.32):
    """matte ceramic glass: coloured body under a frosted dielectric"""
    if name in bpy.data.materials: return bpy.data.materials[name]
    m=mat(name,col,.35,rough); b=bsdf(m); b.inputs['IOR'].default_value=1.52; b.inputs['Coat Weight'].default_value=.35; b.inputs['Coat Roughness'].default_value=.22; grain(m,55,.03,.003,.05); return m
def coatglass(name,tint,strength=1.0,film=380):
    """cover glass that is clear head on and picks up a coloured coating at an angle"""
    if name in bpy.data.materials: return bpy.data.materials[name]
    m=bpy.data.materials.new(name); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); o=t.nodes.new('ShaderNodeOutputMaterial'); mx=t.nodes.new('ShaderNodeMixShader'); tr=t.nodes.new('ShaderNodeBsdfTransparent'); tr.inputs[0].default_value=(.93,.95,.98,1)
    gl=t.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.004; gl.inputs['Color'].default_value=hexc(tint); f=t.nodes.new('ShaderNodeFresnel'); f.inputs['IOR'].default_value=1.45
    k=t.nodes.new('ShaderNodeMath'); k.operation='MULTIPLY'; k.inputs[1].default_value=strength; t.links.new(f.outputs[0],k.inputs[0]); t.links.new(k.outputs[0],mx.inputs[0]); t.links.new(tr.outputs[0],mx.inputs[1]); t.links.new(gl.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],o.inputs[0]); return m
def blk(name='lensblack',c='#040405',r=.42): return mat(name,c,0,r)
def _dim():
    m=blk('lensmask','#020203',.05); bsdf(m).inputs['Specular IOR Level'].default_value=.12
def lens2(r,loc,ringm,h=.2,n=96,tint=0,proud=True,look=1):
    """stacked camera: polished ring, sapphire window, stepped barrel, two coated elements, iris"""
    _dim(); x,y,z=loc; o=[]; A=lambda p,m,ang=30:o.append(lathe(p,m,(x,y,z),n=n,ang=ang))
    pol=mat('pol_'+ringm.name,'#888888',1,.12)
    bsdf(pol).inputs['Base Color'].default_value=bsdf(ringm).inputs['Base Color'].default_value
    b=.035
    A([(r*1.0,-.02),(r,h-b*1.6),(r-b*.25,h-b*.7),(r-b,h-b*.15),(r-b*1.8,h),(r*.885,h),(r*.875,h-.012),(r*.87,h-.05)],pol,50)
    A([(r*.885,h-.028),(r*.66,h-.028),(r*.655,h-.04)],blk('lensmask','#020203',.05))
    # barrel steps, each with a catch-light edge
    p=[]; q=r*.655; y0=h-.04
    for i in range(5): p+=[(q,y0),(q-.004,y0-.03),(q-r*.032,y0-.036)]; q-=r*.034; y0-=.038
    p+=[(q,y0),(q,y0-.2)]
    A(p,mat('barrel','#0c0c0e',.6,.3),20)
    C=[('#7fa8ff','#b07cff','#48e0b0'),('#a88bff','#5fd0ff','#ff9a6a'),('#6fd8c0','#8c8cff','#ffb060')][tint%3]
    e=q+.004; yb=y0-.02
    A([(e*.0,yb+e*.34)]+[(e*math.sin(t*.95),yb+e*.34-e*.62*(1-math.cos(t*.95))) for t in [k/14*1.1 for k in range(1,15)]],coatglass('el1_%d'%(tint%3),C[0],1.5),180)
    e2=q*.72; A([(q,yb-.06),(e2,yb-.07),(e2*.98,yb-.12)],mat('barrel2','#101014',.7,.25),20)
    A([(0,yb-.13)]+[(e2*k/10,yb-.13+.06*(k/10)**2) for k in range(1,11)],coatglass('el2_%d'%(tint%3),C[1],3.2),180)
    A([(e2,yb-.12),(e2*.5,yb-.155),(e2*.42,yb-.165)],mat('iris','#0a0a0d',.5,.35),20); A([(e2*.43,yb-.165),(0,yb-.165)],coatglass('el3_%d'%(tint%3),C[2],4.0),180); A([(e2*.5,yb-.18),(0,yb-.18)],mat('void','#000000',0,.9))
    A([(r*.88,h-.006),(0,h-.006)],coatglass('sapphire','#cfdcff',.16),180)
    return o
def flash2(r,loc,n=64):
    x,y,z=loc; o=[]
    o.append(lathe([(r,-.02),(r,.012),(r*.93,.016)],mat('flashrim','#1a1a1c',.8,.25),loc,n=n))
    p=[(r*.93,.004)]
    for i in range(7): q=r*(.9-.09*i); p+=[(q,.012),(q-r*.075,.003)]
    p+=[(0,.006)]
    m=mat('flashlens','#d9cfae',0,.12,.6); o.append(lathe(p,m,loc,n=n,ang=8))
    for i,(a,b) in enumerate(((-1,-1),(1,-1),(-1,1),(1,1))): o.append(slab(r*.42,r*.42,.012,.03,.003,mat('led%d'%(i%2),('#f7d774','#f4ead0')[i%2],0,.3,emit=('#f7c040','#fff0cc')[i%2],es=.12),(x+a*r*.27,y+.008,z+b*r*.27),es=1,n=3))
    return o
def seam(w,h,r,y,wd=.02): return slab(w,h,.012,r,.002,mat('seam','#010101',0,.8),(0,y,0),n=14,es=1)
def plateau(w,h,r,H,m,loc,fil=.3,n=16):
    """raised camera housing that flows out of the body"""
    bm=bmesh.new(); R=[]; pr=[]
    for k in range(9): t=k/8*pi/2; pr.append((-fil*(1-math.sin(t)),H*.5*(1-math.cos(t))))
    for k in range(1,11): t=k/10*pi/2; pr.append((H*.62*(1-math.cos(t)),H*.5+H*.5*math.sin(t)))
    for i,y in pr: R.append([bm.verts.new((x,y,z)) for x,z in outline(w-2*i,h-2*i,max(r-i,.01),n)])
    k=len(R[0])
    for a,b in zip(R,R[1:]):
        for j in range(k): bm.faces.new((a[j],a[(j+1)%k],b[(j+1)%k],b[j]))
    bm.faces.new(R[-1]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('plateau'); bm.to_mesh(me); bm.free(); o=link(me,m,name='plateau',ang=60); o.location=loc; return o
def bands(w,h,d,col,zs=(5.9,-6.2),xs=(2.3,)):
    m=mat('band'+col,col,0,.45); o=[]
    for z in zs:
        for s in (-1,1): o.append(slab(.02,.07,d*.8,.01,.002,m,(s*(w/2-.004),0,z),es=1,n=2))
    for x in xs:
        for s in (-1,1): o.append(slab(.07,.02,d*.8,.01,.002,m,(x*s,0,s*(h/2-.004)),es=1,n=2))
    return o
def bottom(w,h,d):
    k=mat('hole','#000000',0,.8); t=mat('tongue','#1b1b1d',.6,.4); sc=mat('screw','#7d7d80',1,.3); o=[]; z=-h/2-.002; R=(-pi/2,0,0)
    o.append(slab(.9,.3,.02,.15,.004,k,(0,0,z),R,es=1)); o.append(slab(.64,.08,.03,.03,.004,t,(0,0,z),R,es=1))
    for s in (-1,1):
        o.append(lathe([(.075,-.01),(.075,.008),(0,.008)],sc,(s*.72,0,z),(-pi/2,0,0),n=20))
        for i in range(5): o.append(lathe([(.07,-.01),(.07,.006),(0,.006)],k,(s*(1.15+i*.23),0,z),(-pi/2,0,0),n=18))
    return o
def display(w,h,r,y,img,loc=(0,0),es=1.0,b=.24,uv=None):
    """edge-to-edge cover glass over a lit panel, with an even thin border"""
    bz=mat('bezel','#010102',0,.03,0); s=mat('scr_'+img,'#000000',0,.03,0,img=W+img+'.png',es=es); bsdf(s).inputs['Base Color'].default_value=(.0,.0,.0,1)
    x,z=loc; return [slab(w,h,.04,r,.02,bz,(x,y+.005,z),name='bezel',es=4,n=14), slab(w-b,h-b,.008,r-b/2,.002,s,(x,y-.0165,z),uv=True,name='screen',es=1,n=14)]
W='/tmp/vb-render/'
def island(y,z=6.6):
    o=[slab(1.95,.56,.012,.28,.003,mat('isl','#000000',0,.06),(0,y-.024,z),es=1,n=12)]
    o.append(lathe([(.17,0),(.15,.008),(0,.01)],coatglass('isl_c','#7f9cff',5),(.62,y-.03,z),(pi,0,0),n=32)); o.append(lathe([(.09,0),(.07,.012),(0,.014)],mat('isl_e','#0a1020',.2,.05,1),(.62,y-.03,z),(pi,0,0),n=24)); return o
def btn(w,side,items,m,d=.875):
    k=mat('hole','#000000',0,.8); o=[]
    for z,l in items:
        o.append(slab(.02,l+.05,.35,.17,.004,k,(side*(w/2-.006),0,z),es=1,n=6)); o.append(slab(.11,l,.3,.05,.035,m,(side*(w/2+.008),0,z),es=4,n=4))
    return o
def shade(h,k):
    c=[int(h[i:i+2],16) for i in (1,3,5)]; return '#%02x%02x%02x'%tuple(max(0,min(255,int(v*k))) for v in c)
def iphone_pro(col='#5c1420',met=None,wall='w_gold',hi=1,es=1.0):
    w,h,d=7.19,15.0,.875; body=metal('ipbody'+col,met or col,.29); gls=satin_glass('ipglass'+col,shade(col,.72),.22)
    o=[slab(w,h,d,1.35,.24,body,n=20,es=10)]+display(w-.13,h-.13,1.285,-d/2-.004,wall,es=es,b=.26)+island(-d/2-.004)
    o.append(plateau(w-.62,4.0,1.12,.3,body,(0,d/2-.004,5.12),n=20))
    o.append(slab(5.62,8.0,.006,.8,.002,mat('seam','#010101',0,.8),(0,d/2+.001,-2.4),es=1,n=14)); o.append(slab(5.58,7.96,.03,.78,.012,gls,(0,d/2-.002,-2.4),es=3,n=14))
    y=d/2+.285
    for i,(x,z) in enumerate(((2.02,6.07),(2.02,4.12),(.22,5.1))): o+=lens2(.87,(x,y,z),body,.17,tint=i)
    bore(o,[(x,z,.87) for x,z in ((2.02,6.07),(2.02,4.12),(.22,5.1))],d/2-.06)
    o+=flash2(.27,(-2.45,y+.004,6.1)); o.append(lathe([(.3,-.01),(.3,.01),(.285,.014),(0,.014)],mat('lidar','#070709',0,.05,1),(-2.45,y,4.08),n=48)); o.append(lathe([(.055,0),(.055,.012),(0,.012)],mat('hole','#000000',0,.8),(-2.45,y,5.1),n=20))
    o+=btn(w,1,[(3.0,1.75)],body)+btn(w,-1,[(3.7,1.05),(2.35,1.05),(5.0,.62)],body)+bands(w,h,d,shade(col,.75),(6.05,-6.1),(2.2,))+bottom(w,h,d)
    return group(o,'iphone')

def bore(objs,holes,y0,depth=1.0):
    """cut real wells for the lens barrels out of the body, glass and housing"""
    T=[o for o in objs if o.name.split('.')[0] in('slab','plateau') and o.data.materials and o.data.materials[0].name.split('#')[0] in('ipbody','ipglass','isbody','isglass','gxbody','gxglass','pxbody','pxglass','pxbar','seam','fdbody','fdglass')]
    cs=[lathe([(0,0),(r*.8,0),(r*.8,depth),(0,depth)],None,(x,y0,z),n=48) for x,z,r in holes]
    for c in cs: c.data.materials.append(mat('void','#000000',0,.9))
    bpy.context.view_layer.update()
    for o in T:
        for c in cs: m=o.modifiers.new('b','BOOLEAN'); m.operation='DIFFERENCE'; m.object=c; m.solver='EXACT'
        dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data=me; wn=o.modifiers.new('w','WEIGHTED_NORMAL'); wn.weight=100; wn.keep_sharp=True
    for c in cs: bpy.data.objects.remove(c)
def iphone_std(col='#cdbfe6',wall='w_violet',cams='v'):
    w,h,d=7.15,14.96,.795; pro=cams=='pro'; body=metal('isbody'+col,shade(col,.9),.27) if pro or cams=='air' else metal('isbody'+col,col,.33); gls=satin_glass('isglass'+col,col,.36)
    if not pro: bsdf(gls).inputs['Metallic'].default_value=.08
    o=[slab(w,h,d,1.3,.13,body,n=20,es=8),seam(w-.1,h-.1,1.25,d/2-.001),slab(w-.14,h-.14,.05,1.23,.03,gls,(0,d/2-.002,0),n=20,es=5)]
    o+=display(w-.1,h-.1,1.25,-d/2-.004,wall,b=.3)+island(-d/2-.004); L=[]; fl=(.65,5.0); fy=d/2+.02; T=d/2+.02
    if cams=='v': o.append(plateau(2.05,4.05,1.02,.16,gls,(2.12,T,5.0),.05)); L=[(2.12,5.98,.8),(2.12,4.02,.8)]; ly=T+.15; fl=(.62,5.0)
    elif cams=='d': o.append(plateau(3.25,3.25,.95,.13,gls,(1.75,T,5.6),.05)); L=[(2.48,6.33,.74),(1.02,4.87,.74)]; ly=T+.12; fl=(1.02,6.4); fy=T+.13
    elif cams=='1': L=[(2.25,6.0,.86)]; ly=T; fl=(.9,6.0)
    elif cams=='air': o.append(plateau(w-.55,2.45,1.2,.32,gls,(0,T,5.95),.14)); L=[(2.2,5.95,.88)]; ly=T+.31; fl=(-1.6,5.95); fy=T+.32
    else: o.append(plateau(3.8,3.9,1.1,.18,gls,(1.5,T,5.33),.06)); L=[(2.42,6.25,.83),(2.42,4.42,.83),(.72,5.33,.83)]; ly=T+.17; fl=(.72,6.8); fy=T+.18
    for i,(x,z,r) in enumerate(L): o+=lens2(r,(x,ly,z),body,.24 if cams=='1' else .19,tint=i)
    bore(o,L,ly-.34); o+=flash2(.24,(fl[0],fy,fl[1])); o.append(lathe([(.05,0),(.05,.012),(0,.012)],mat('hole','#000000',0,.8),(fl[0],fy,fl[1]-.75),(0,0,0),n=20))
    o+=btn(w,1,[(3.0,1.75)],body)+btn(w,-1,[(3.7,1.0),(2.35,1.0),(5.0,.6)],body)+bands(w,h,d,shade(col,.7),(6.0,-6.0),(2.2,))+bottom(w,h,d); return group(o,'iphone_std')
def galaxy(col='#4f4a78',wall='w_violet',kind='ultra'):
    R=.32 if kind=='old' else .95; w,h,d=(7.81,16.36,.79) if kind!='std' else (7.17,14.96,.74); body=metal('gxbody'+col,shade(col,.95),.26); gls=satin_glass('gxglass'+col,col,.34)
    o=[slab(w,h,d,R,.15,body,n=18,es=8),seam(w-.12,h-.12,R-.05,d/2-.001),slab(w-.16,h-.16,.05,R-.07,.03,gls,(0,d/2-.002,0),n=18,es=5)]
    o+=display(w-.12,h-.12,R-.06,-d/2-.004,wall,b=.22); o.append(lathe([(.17,0),(.15,.01),(0,.012)],coatglass('isl_c','#7f9cff',5),(0,-d/2-.03,h/2-.68),(pi,0,0),n=32))
    cx=w/2-1.25; cz=h/2-3.43; T=d/2+.02; ly=T; rg=metal('gxring','#26272b',.2,g=False)
    if kind!='old': o.append(plateau(1.98,6.1,.98,.13,gls,(cx,T,cz),.05)); ly=T+.12
    L=[(cx,cz+2,.84),(cx,cz,.84),(cx,cz-2,.84)]
    for i,(x,z,r) in enumerate(L): o+=lens2(r,(x,ly,z),rg,.17,tint=i)
    bore(o,L,ly-.34); S=[(.75,6.25,.5),(.75,4.75,.5)] if kind!='std' else []
    for i,(x,z,r) in enumerate(S): o+=lens2(r,(x,T,z),rg,.16,tint=i+1)
    if S: bore(o,S,T-.34)
    o+=flash2(.2,(cx-1.75,T,cz+2.45)); o+=btn(w,1,[(1.9,1.2),(4.1,2.2)],body)+bands(w,h,d,shade(col,.7),(6.4,-6.4),(2.4,))+bottom(w,h,d); return group(o,'galaxy')
def pixel(col='#6d7560',met='#8b9080',wall='w_pixel'):
    w,h,d=7.2,15.28,.85; body=metal('pxbody'+col,met,.16); gls=satin_glass('pxglass'+col,col,.42); bsdf(gls).inputs['Metallic'].default_value=.05
    o=[slab(w,h,d,1.45,.2,body,n=20,es=10),seam(w-.18,h-.18,1.37,d/2-.001),slab(w-.22,h-.22,.05,1.35,.03,gls,(0,d/2-.002,0),n=20,es=5)]
    o+=display(w-.13,h-.13,1.39,-d/2-.004,wall,b=.26); o.append(lathe([(.17,0),(.15,.01),(0,.012)],coatglass('isl_c','#7f9cff',5),(0,-d/2-.03,6.8),(pi,0,0),n=32))
    T=d/2+.02; o.append(plateau(6.35,2.35,1.17,.3,body,(0,T,4.95),.08,n=22)); y=T+.3; o.append(slab(6.05,2.05,.05,1.02,.02,mat('pxbar','#050507',0,.03),(0,y,4.95),n=20,es=4))
    L=[(2.05,4.95,.72),(.45,4.95,.72),(-1.15,4.95,.72)]
    for i,(x,z,r) in enumerate(L): o+=lens2(r,(x,y+.0,z),metal('gxring','#26272b',.2,g=False),.07,tint=i)
    bore(o,L,y-.36); o+=flash2(.22,(-2.35,y+.022,5.35)); o.append(lathe([(.14,0),(.13,.02),(0,.02)],mat('thermo','#1c1d22',0,.1),(-2.35,y+.02,4.6),n=32))
    o+=btn(w,1,[(3.2,1.0),(1.1,2.0)],body)+bands(w,h,d,shade(met,.8),(6.2,-6.2),(2.2,))+bottom(w,h,d); return group(o,'pixel')
# older builders pick up the new optics, glass and metal
def _lens(r,loc,ringm,h=.18,n=96): _lens.i+=1; return lens2(r,loc,ringm,max(h,.17),n,tint=_lens.i)
_lens.i=0
M.lens=_lens
_old=M.mat
def _mat(name,col='#888888',metal_=0,rough=.4,*a,**k):
    if name in bpy.data.materials: return bpy.data.materials[name]
    if name.startswith('bezel'): return _old(name,'#010102',0,.03)
    m=_old(name,col,metal_,rough,*a,**k)
    if metal_>=.9 and rough>.2: grain(m)
    if name[:7] in('fdglass','flglass'): grain(m,55,.03,.003,.05)
    if name.startswith('scr_'): bsdf(m).inputs['Roughness'].default_value=.03
    return m
M.mat=_mat
KR=[('`1234567890-=',[1]*13+[1.55],['','delete']),(' QWERTYUIOP[]\\',[1.55]+[1]*13,['tab']),(" ASDFGHJKL;' ",[1.8]+[1]*11+[1.8],['caps lock','return']),(' ZXCVBNM,./ ',[2.35]+[1]*10+[2.35],['shift','shift'])]
def macbook(col='#2b2c30',ang=108,wall='w_mac',legends=True):
    e=M.macbook(col,ang,wall); top=.525; U=27.1; F=bpy.data.fonts.load('/usr/share/fonts/opentype/inter/Inter-Medium.otf',check_existing=True); wh=mat('legend','#d8d8dc',0,.5,emit='#ffffff',es=.35); T=[]
    def tx(t,x,y,s):
        c=bpy.data.curves.new('t','FONT'); c.body=t; c.size=s; c.font=F; c.align_x='CENTER'; c.align_y='CENTER'; c.resolution_u=4; o=bpy.data.objects.new('t',c); bpy.context.scene.collection.objects.link(o); c.materials.append(wh); o.location=(x,y,top+.099); T.append(o)
    if legends:
        x=-U/2; kw=U/14
        for i in range(14): tx('esc' if i==0 else 'F%d'%i if i<13 else '',x+kw/2,8.55,.34); x+=kw
        for r,(ch,ws,lab) in enumerate(KR,1):
            x=-U/2; tot=sum(ws); y=8.67-r*1.8
            for i,q in enumerate(ws):
                kw=q/tot*U; t=ch[i] if i<len(ch) else ''
                if t.strip(): tx(t,x+kw/2,y,.62)
                elif i==0 and lab[0]: tx(lab[0],x+kw/2,y-.35,.32)
                elif i==len(ws)-1 and len(lab)>1: tx(lab[1],x+kw/2,y-.35,.32)
                x+=kw
        x=-U/2; ws=[1,1,1,1.25,5.6,1.25,1,1,1,1]
        for q,t in zip(ws,['fn','control','option','command','','command','option','<','v','>']): kw=q/sum(ws)*U; tx(t,x+kw/2,8.67-9.0-.35,.3); x+=kw
    for o in T: o.parent=e
    # perforated speakers
    dot=mat('hole','#000000',0,.8); bm=bmesh.new()
    for s in (-1,1):
        for i in range(8):
            for j in range(84): 
                c=[bm.verts.new((s*14.65-.45+i*.128+.026*math.cos(a),-1.65+j*.127+.026*math.sin(a),top+.0135)) for a in [k*pi/3 for k in range(6)]]; bm.faces.new(c)
    me=bpy.data.meshes.new('perf'); bm.to_mesh(me); bm.free(); q=link(me,dot,False); q.parent=e
    for o in bpy.data.objects:
        if o.data and getattr(o.data,'materials',None) and o.data.materials and o.data.materials[0] and o.data.materials[0].name=='spk': o.data.materials[0]=bpy.data.materials.get('mb'+col)
    return e
fold=M.fold; flip=M.flip; ipad=M.ipad; ps5=M.ps5; dualsense=M.dualsense; tv=M.tv; headphones=M.headphones; speaker=M.speaker; duo=M.duo; airpods=M.airpods

def dial():
    from PIL import Image,ImageDraw,ImageFont
    S=3; w,h=700*S,840*S; im=Image.new('RGB',(w,h)); g=ImageDraw.Draw(im); cx,cy=w/2,h*.5; F=lambda k,s:ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-%s.otf'%k,s*S)
    for i in range(120):
        a=i/120*2*pi; r1=300*S; L=(34 if i%10==0 else 16 if i%2==0 else 9)*S; c=(240,240,244) if i%10==0 else (120,122,130)
        g.line((cx+math.sin(a)*r1,cy-math.cos(a)*r1,cx+math.sin(a)*(r1-L),cy-math.cos(a)*(r1-L)),fill=c,width=(6 if i%10==0 else 3)*S)
    for i,t in enumerate(['12','1','2','3','4','5','6','7','8','9','10','11']):
        if i in(3,6,9): continue
        a=i/12*2*pi; g.text((cx+math.sin(a)*232*S,cy-math.cos(a)*232*S),t,font=F('Medium',46),fill=(235,235,240),anchor='mm')
    for px,py,c,f in ((-120,0,(255,176,60),.7),(120,0,(110,170,255),.45),(0,135,(120,230,170),.85)):
        x,y=cx+px*S,cy+py*S; r=58*S; g.ellipse((x-r,y-r,x+r,y+r),outline=(38,38,42),width=11*S); g.arc((x-r,y-r,x+r,y+r),-90,-90+360*f,fill=c,width=11*S); g.text((x,y),{.7:'72',.45:'31°',.85:'6.4'}[f],font=F('SemiBold',34),fill=c,anchor='mm')
    def hand(a,l,wd,c):
        a=math.radians(a); dx,dy=math.sin(a),-math.cos(a); p=(cx+dx*40*S,cy+dy*40*S); q=(cx+dx*l*S,cy+dy*l*S); g.line((cx,cy,*q),fill=c,width=5*S); g.line((*p,*q),fill=c,width=wd*S)
        for t in (p,q): g.ellipse((t[0]-wd*S/2,t[1]-wd*S/2,t[0]+wd*S/2,t[1]+wd*S/2),fill=c)
    hand(303,150,17,(250,250,252)); hand(54,250,15,(250,250,252)); a=math.radians(200); g.line((cx-math.sin(a)*50*S,cy+math.cos(a)*50*S,cx+math.sin(a)*290*S,cy-math.cos(a)*290*S),fill=(255,150,40),width=4*S); g.ellipse((cx-12*S,cy-12*S,cx+12*S,cy+12*S),fill=(255,150,40)); g.ellipse((cx-5*S,cy-5*S,cx+5*S,cy+5*S),fill=(0,0,0))
    im.resize((1400,1680),Image.LANCZOS).save('/tmp/vb-render/w_dial.png')
def watch(col='#1c1c1f',band='#1a1b1f',wall='w_dial',ultra=False):
    import os
    if not os.path.exists('/tmp/vb-render/w_dial.png'): dial()
    e=M.watch(col,band,wall,ultra)
    for o in list(e.children):
        if o.data.materials and (o.data.materials[0].name[:3]=='arc' or o.data.materials[0].name=='hand'): bpy.data.objects.remove(o)
    s=slab(3.4,4.08,.004,.9,.001,M.mat('scr_w_dial','#000000',0,.03,0,img=W+'w_dial.png',es=1.3),(0,-.612 if ultra else -.572,0),uv=True,es=1,n=14); s.parent=e
    # sensor side, band texture and side button detail
    bsdf(bpy.data.materials['wb'+band]).inputs['Roughness'].default_value=.62; grain(bpy.data.materials['wb'+band],90,.15,.006,.05)
    for i in range(28):
        a=i/28*2*pi; k=slab(.05,.24,.05,.01,.01,bpy.data.materials['wc'+col],(2.05 if not ultra else 2.3,.02+.4*math.cos(a),.95+.4*math.sin(a)),(a-pi/2 if 0 else 0,0,0),n=2,es=1); k.rotation_euler=(-a,0,pi/2); k.parent=e
    return e
