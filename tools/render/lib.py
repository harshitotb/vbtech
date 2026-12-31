import bpy, bmesh, math, numpy as np
from mathutils import Vector, Matrix, Euler
pi=math.pi
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def hexc(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
def mat(name,col='#888888',metal=0,rough=.4,coat=0,alpha=1,emit=None,es=1,img=None,trans=0):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m=bpy.data.materials.new(name); m.use_nodes=True
    b=m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value=hexc(col); b.inputs['Metallic'].default_value=metal
    b.inputs['Roughness'].default_value=rough; b.inputs['Coat Weight'].default_value=coat
    b.inputs['Coat Roughness'].default_value=.03; b.inputs['Alpha'].default_value=alpha
    if emit: b.inputs['Emission Color'].default_value=hexc(emit); b.inputs['Emission Strength'].default_value=es
    if img:
        t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(img,check_existing=True); t.extension='EXTEND'
        m.node_tree.links.new(t.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=es
        b.inputs['Base Color'].default_value=(0,0,0,1)
    if alpha<1: m.surface_render_method='BLENDED'
    return m
def outline(w,h,r,n=10,p=2.35):
    r=max(min(r,w/2,h/2),1e-4); pts=[]
    for q,(sx,sy) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]):
        for k in range(n+1):
            a=k/n*pi/2
            c,s=abs(math.cos(a))**(2/p),abs(math.sin(a))**(2/p)
            if q%2: c,s=s,c
            pts.append((sx*(w/2-r+r*c),sy*(h/2-r+r*s)))
    return pts
def link(me,m,smooth=True,name='o',ang=40):
    o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o)
    if m: me.materials.append(m)
    if smooth:
        me.shade_smooth()
        me.set_sharp_from_angle(angle=math.radians(ang))
    return o
def slab(w,h,d,r,e,m,loc=(0,0,0),rot=(0,0,0),n=10,es=5,uv=False,name='slab'):
    """rounded slab: width x, height z, depth y centred"""
    bm=bmesh.new(); rings=[]; e=min(e,d/2-1e-4)
    prof=[(e*(1-math.sin(t*pi/2/es)),-d/2+e*(1-math.cos(t*pi/2/es))) for t in range(es+1)]
    prof+=[(i,-y) for i,y in reversed(prof)]
    for i,y in prof: rings.append([bm.verts.new((x,y,z)) for x,z in outline(w-2*i,h-2*i,max(r-i,.001),n)])
    N=len(rings[0])
    for a,b in zip(rings,rings[1:]):
        for k in range(N): 
            try: bm.faces.new((a[k],a[(k+1)%N],b[(k+1)%N],b[k]))
            except ValueError: pass
    bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1])
    if uv:
        l=bm.loops.layers.uv.new('UVMap')
        for f in bm.faces:
            for lp in f.loops: c=lp.vert.co; lp[l].uv=(c.x/w+.5,c.z/h+.5)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o=link(me,m,name=name); o.location=loc; o.rotation_euler=rot; return o
def lathe(prof,m,loc=(0,0,0),rot=(0,0,0),n=48,name='lathe',ang=35):
    """prof [(radius,y)] revolved around y axis"""
    bm=bmesh.new(); rs=[]
    for r,y in prof:
        rs.append([bm.verts.new((0,y,0))] if r<1e-6 else [bm.verts.new((r*math.cos(2*pi*k/n),y,r*math.sin(2*pi*k/n))) for k in range(n)])
    for a,b in zip(rs,rs[1:]):
        for k in range(n):
            j=(k+1)%n
            if len(a)==1 and len(b)==1: continue
            if len(a)==1: bm.faces.new((a[0],b[j],b[k]))
            elif len(b)==1: bm.faces.new((a[k],a[j],b[0]))
            else: bm.faces.new((a[k],a[j],b[j],b[k]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o=link(me,m,name=name,ang=ang); o.location=loc; o.rotation_euler=rot; return o
def lens(r,loc,ringm,h=.18,n=40):
    """camera lens on the back (+y)"""
    x,y,z=loc; o=[]
    blk=mat('lensblack','#050507',0,.35); deep=mat('lensdeep','#0a0d1c',.3,.12,1); ring2=mat('lensring','#2a2b30',.9,.25)
    gl=mat('lensglass','#10131f',0,.02,1,alpha=.22)
    o.append(lathe([(r,0),(r,h*.8),(r*.965,h),(r*.86,h),(r*.84,h*.9)],ringm,(x,y,z),n=n))
    o.append(lathe([(r*.85,h*.88),(r*.62,h*.45),(r*.6,h*.3)],blk,(x,y,z),n=n))
    o.append(lathe([(r*.63,h*.46),(r*.59,h*.5),(r*.55,h*.42)],ring2,(x,y,z),n=n))
    o.append(lathe([(r*.56,h*.34),(r*.4,h*.42),(r*.2,h*.5),(0,h*.52)],deep,(x,y,z),n=n))
    o.append(lathe([(r*.85,h*.9),(r*.5,h*.97),(0,h*1.0)],gl,(x,y,z),n=n))
    return o
def disc(r,loc,m,h=.03,n=24,rot=(0,0,0)): return lathe([(0,0),(r,0),(r,h*.7),(r*.94,h),(0,h)],m,loc,rot,n=n)
def sdfmesh(f,bounds,m,res=.12,loc=(0,0,0),rot=(0,0,0),name='sdf'):
    from skimage.measure import marching_cubes
    (x0,x1),(y0,y1),(z0,z1)=bounds
    X,Y,Z=np.meshgrid(np.arange(x0,x1,res),np.arange(y0,y1,res),np.arange(z0,z1,res),indexing='ij')
    v,fa,nn,_=marching_cubes(f(X,Y,Z),0,spacing=(res,)*3); v+=np.array([x0,y0,z0])
    me=bpy.data.meshes.new(name); me.from_pydata(v.tolist(),[],fa[:,::-1].tolist()); me.update()
    o=link(me,m,name=name,ang=180); o.location=loc; o.rotation_euler=rot
    s=o.modifiers.new('s','SMOOTH'); s.iterations=6; s.factor=.5
    return o
def smin(a,b,k):
    h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def capsule(X,Y,Z,a,b,r1,r2=None):
    r2=r1 if r2 is None else r2; a=np.array(a,float); d=np.array(b,float)-a
    t=np.clip(((X-a[0])*d[0]+(Y-a[1])*d[1]+(Z-a[2])*d[2])/(d@d),0,1)
    return np.sqrt((X-a[0]-t*d[0])**2+(Y-a[1]-t*d[1])**2+(Z-a[2]-t*d[2])**2)-(r1+(r2-r1)*t)
def rbox(X,Y,Z,c,s,r):
    q=[np.abs(P-c[i])-s[i]+r for i,P in enumerate((X,Y,Z))]
    return np.sqrt(sum(np.maximum(a,0)**2 for a in q))+np.minimum(np.maximum(np.maximum(q[0],q[1]),q[2]),0)-r
def ell(X,Y,Z,c,s):
    k=np.sqrt(((X-c[0])/s[0])**2+((Y-c[1])/s[1])**2+((Z-c[2])/s[2])**2); return (k-1)*min(s)
def group(objs,name):
    e=bpy.data.objects.new(name,None); bpy.context.scene.collection.objects.link(e)
    fl=[]
    for o in objs: fl+= o if isinstance(o,list) else [o]
    for o in fl: o.parent=e
    return e
def place(e,loc=(0,0,0),rot=(0,0,0),s=1): e.location=loc; e.rotation_euler=[math.radians(a) for a in rot]; e.scale=(s,)*3; return e
