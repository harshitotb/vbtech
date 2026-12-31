"""One continuous camera move past every device. Usage: film.py d|m|p [start step] (p = low-res preview)"""
import sys,os; sys.path.insert(0,'/tmp/vb-render')
import rend; from rend import *; import m2
T_END=9.0; PER=30
ST=66.0
MODE=sys.argv[1]; PRE=MODE[0]=='p'; MOB=MODE[-1]=='m'
S3=lambda a,b,x:(lambda t:t*t*(3-2*t))(min(1,max(0,(x-a)/(b-a))))
S5=lambda a,b,x:(lambda t:t*t*t*(t*(6*t-15)+10))(min(1,max(0,(x-a)/(b-a))))
LG=[]
def lights(i,S,z,k=1,front=8,top=40,warm='#ffd9a0',cool='#cfe0ff'):
    n=set(bpy.data.objects); studio(S,k,front,top,warm,cool); L=[o for o in bpy.data.objects if o not in n]
    for o in L: o.location.x+=i*ST; o.location.z+=z
    return L
def halo(i,col,z,y=70,r=46,k=1,x=0):
    """soft glow on the far wall, standing in for haze"""
    m=bpy.data.materials.new('halo'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); A=t.nodes.new; o=A('ShaderNodeOutputMaterial'); e=A('ShaderNodeEmission'); tr=A('ShaderNodeBsdfTransparent'); ad=A('ShaderNodeAddShader'); g=A('ShaderNodeTexGradient'); g.gradient_type='SPHERICAL'; tc=A('ShaderNodeTexCoord'); p=A('ShaderNodeMath'); p.operation='POWER'; p.inputs[1].default_value=2.0; mu=A('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=k
    L=t.links.new; L(tc.outputs['Object'],g.inputs[0]); L(g.outputs['Fac'],p.inputs[0]); L(p.outputs[0],mu.inputs[0]); L(mu.outputs[0],e.inputs['Strength']); e.inputs[0].default_value=hexc(col); L(e.outputs[0],ad.inputs[0]); L(tr.outputs[0],ad.inputs[1]); L(ad.outputs[0],o.inputs[0])
    bpy.ops.mesh.primitive_plane_add(size=2,location=(i*ST+x,y+i*1.5,z),rotation=(pi/2,0,0)); q=bpy.context.object; q.scale=(r*1.5,r,1); q.data.materials.append(m); return mu
def stone():
    f=floor(0,'#08080a',.3); m=f.data.materials[0]; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Metallic'].default_value=0; b.inputs['Coat Weight'].default_value=0
    N=m2.N; L=m.node_tree.links.new; tc=N(m,'ShaderNodeTexCoord'); n=N(m,'ShaderNodeTexNoise'); n.inputs['Scale'].default_value=.16; n.inputs['Detail'].default_value=8; L(tc.outputs['Object'],n.inputs[0]); r=N(m,'ShaderNodeMapRange'); r.inputs['From Min'].default_value=.35; r.inputs['From Max'].default_value=.65; r.inputs['To Min'].default_value=.12; r.inputs['To Max'].default_value=.38; L(n.outputs['Fac'],r.inputs[0]); L(r.outputs[0],b.inputs['Roughness'])
W_,H_=(1600,900) if not MOB else (700,1400)
if PRE: W_,H_=(480,270) if not MOB else (240,480)
reset(); sc=scene(W_,H_,14 if PRE else 15,transparent=False); sc.render.use_persistent_data=True; sc.cycles.adaptive_threshold=.05; sc.cycles.max_bounces=4; sc.cycles.diffuse_bounces=1; sc.cycles.glossy_bounces=3; sc.cycles.caustics_reflective=False; sc.cycles.denoising_quality='BALANCED'; sc.cycles.denoising_prefilter='FAST'; sc.cycles.transparent_max_bounces=12
sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.004,.0042,.005,1); stone()
kids=lambda e,n:[c for c in e.children if c.name.split('.')[0]==n]
# 0 iPhone
ip=place(m2.iphone_pro('#521822'),(0,0,8.4)); LI=lights(0,8,8,1.15,front=6,top=26); halo(0,'#5a2a2c',14,k=0.54); key=area((24,-52,20),(0,0,8),16,34,24000,'#fff4ea'); rimb=area((-26,14,22),(0,0,10),4,26,9000,'#ffe2bd'); sweep=area((-30,-34,20),(0,0,12),3,26,9000,'#ffffff')
# 1 MacBook
mb=place(m2.macbook(),(ST,0,.55)); lid=kids(mb,'lid')[0]; lights(1,16,8,1.0,front=5,top=34); halo(1,'#2c3c66',18,k=0.58)
# 2 AirPods
ap=place(m2.airpods(),(2*ST,0,2.35)); alid=kids(ap,'lidg')[0]; buds=kids(ap,'bud'); lights(2,6,3,1.7,front=4,top=40); halo(2,'#6b6f7a',10,k=0.51)
# 3 Watch
wt=place(m2.watch('#e0c79c','#20201f'),(3*ST,0,4.6)); lights(3,5,4.6,1.2,front=0,top=0); halo(3,'#8a6236',9,k=0.51)
# 4 Galaxy
gx=place(m2.galaxy('#4a4684'),(4*ST+6.5,3,8.4),(0,0,160)); fd=place(m2.fold('#38343f'),(4*ST-8,0,8.1)); fl=place(m2.flip('#e8b4c0'),(4*ST+17,-7,4.4),(0,0,-24)); lights(4,12,8,1.0,front=5,top=30,warm='#ffc9d8',cool='#b9a8ff'); halo(4,'#3f3470',16,k=0.61)
fh=[c for c in fd.children if c.type=='EMPTY']; fh.sort(key=lambda c:c.children[0].location.x)
# 5 Pixel
PX=[('#6c7048','#8f8f6c'),('#c99a86','#d8b09c'),('#24262a','#2d2f34')]
px=[place(m2.pixel(a,b),(5*ST+(-9.5,0,9.5)[i],(4,0,5)[i],8.0),(0,0,166+i*8)) for i,(a,b) in enumerate(PX)]; lights(5,12,8,1.05,front=6,top=30); halo(5,'#4c553c',16,k=0.51)
# 6 PlayStation
ps=place(m2.ps5(),(6*ST-10,14,18.3),(0,0,-24)); ds=place(m2.dualsense(),(6*ST+11,-12,8.2),(-30,6,16)); lights(6,20,16,.42,front=1.2,top=22,warm='#3f63ff',cool='#e4ecff'); hp=halo(6,'#1f4bb4',26,k=1.02,r=85)
C=[ # t, station, eye, look, lens, f
 (0.0,0,(-22,-50,5),(0,0,8.2),66,4),(0.55,0,(-17,-34,11),(-.4,0,10.5),70,3.2),(1.1,0,(-7,-15.5,16.2),(-1.0,-.6,13.3),68,3.5),(1.55,0,(8,-24,14.5),(.2,0,11.5),62,3.5),(2.0,0,(9,-56,8),(0,0,8.3),64,4),(2.2,0,(12,-58,8.5),(1.5,0,8.3),63,4),
 (2.6,1,(-36,-24,5.5),(-3,-1,3.5),50,3.2),(3.05,1,(-19,-32,9.5),(1,1,6),50,4),(3.55,1,(-7,-84,18),(0,3,10.5),56,5),(3.7,1,(-3,-86,18),(1.5,3,10.5),56,5),
 (4.1,2,(-15,-24,5),(0,0,3),64,3.2),(4.65,2,(3,-36,7.5),(0,0,4.7),66,4),(4.75,2,(4,-36,7.5),(.7,0,4.7),66,4),
 (5.1,3,(-12,-15,9),(0,0,5),66,3),(5.6,3,(5,-29,6),(0,1,4.6),70,3.5),(5.7,3,(6,-29.5,6),(.7,1,4.6),70,3.5),
 (6.15,4,(-26,-44,9),(-5,0,8.2),52,3.5),(6.7,4,(2,-88,11),(3.5,0,8.6),56,5),(6.85,4,(5,-88,11),(5,0,8.6),56,5),
 (7.2,5,(-24,-30,14),(-6,1,10.5),56,3),(7.7,5,(3,-76,10),(0,1,8.3),56,5),(7.85,5,(6,-77,10),(1.5,1,8.3),56,5),
 (8.2,6,(-2,-62,8),(5,-4,10),48,3.5),(8.65,6,(8,-116,20),(2,4,18),52,5),(9.0,6,(9,-126,23),(2,6,19),52,6)]
KT=np.array([c[0] for c in C]); V=np.array([[c[2][0]+c[1]*ST,c[2][1],c[2][2],c[3][0]+c[1]*ST,c[3][1],c[3][2],c[4],c[5]] for c in C],float)
from scipy.interpolate import PchipInterpolator, CubicSpline
sp=PchipInterpolator(KT,V); cu=CubicSpline(KT,V)
def V_(t): return sp(t)
co=cam((0,-60,8),(0,0,8),60,dof=(50,4))
if MOB: co.data.shift_y=-.12
else: co.data.shift_x=-.15
G=lambda n:bpy.data.materials[n].node_tree.nodes['Principled BSDF'].inputs['Emission Strength']
def pose(t):
    v=np.mean([V_(min(T_END,max(0,t+d))) for d in(-.08,-.04,0,.04,.08)],0); e=Vector(v[:3]); l=Vector(v[3:6])
    e.x+=0; co.location=e; co.rotation_euler=(l-e).to_track_quat('-Z','Y').to_euler(); co.data.lens=float(v[6])*(1 if not MOB else .84-.12*S3(6.3,6.7,t)+.12*S3(6.9,7.2,t)); co.data.dof.focus_distance=max(4,(l-e).length-1.2); co.data.dof.aperture_fstop=float(v[7])
    a=S5(1.35,1.95,t); ip.rotation_euler=(math.radians(-3+3*a),math.radians(5-5*a),math.radians(170+200*a+8*t if 0 else 172+ (360-172-14)*a)); ip.location.z=8.5+.25*math.sin(t*2.2); G('scr_w_gold').default_value=1.15*S3(1.62,1.9,t)
    s=S3(.35,1.5,t); sweep.location=(-34+66*s,-30,20); sweep.rotation_euler=(Vector((0,0,12))-sweep.location).to_track_quat('-Z','Y').to_euler()
    o=S5(2.45,3.3,t); lid.rotation_euler=(math.radians(90-107*o-1.2*(1-o)),0,0); G('scr_w_mac').default_value=1.25*S3(2.75,3.2,t); mb.rotation_euler=(0,0,math.radians(-10+4*(t-3)))
    o=S5(3.95,4.45,t); alid.rotation_euler=(math.radians(-80*o),0,0); u=S5(4.15,4.8,t)
    for b,p,r,x in zip(buds,((-2.35,-.6,4.6),(2.15,-.9,5.7)),((6,12,-150),(-8,-14,150)),(-1.35,1.35)): b.location=(x+(p[0]-x)*u,p[1]*u,.95+(p[2]-.95)*u); b.rotation_euler=[math.radians(q*(u if i<2 else 1)+(0 if i<2 else (1-u)*(-30 if x<0 else 30))) for i,q in enumerate(r)]
    ap.rotation_euler=(0,0,math.radians(-16+8*(t-4.4)))
    wt.rotation_euler=(0,0,math.radians(-34+34*(t-5.1))); 
    o=S5(5.95,6.7,t); an=86-72*o
    for q,sg in zip(fh,(-1,1)): q.rotation_euler=(0,0,sg*math.radians(an))
    fd.rotation_euler=(0,0,math.radians(16-4*(t-6.5))); G('scr_w_fold').default_value=1.3*S3(6.0,6.5,t); gx.rotation_euler=(0,0,math.radians(150+14*(t-6.3)))
    for i,p in enumerate(px): p.rotation_euler=(0,0,math.radians(158+i*8+14*(t-7.3)))
    hp.inputs[1].default_value=.55*S3(8.0,8.5,t); G('pslight').default_value=14*S3(8.05,8.4,t); ds.rotation_euler=(math.radians(-30),math.radians(6),math.radians(10+12*(t-8.4))); ds.location.z=8.2+.3*math.sin(t*2)
    # only the stations near the camera need to be in memory
    c=e.x
    for ob in bpy.context.scene.objects:
        if ob is co or ob.name.startswith('Plane') and ob.scale.x<2: continue
        w=ob.matrix_world.translation.x if ob.type!='EMPTY' else 1e9
        h=abs(w-c)>120 if w<1e8 else False
        if ob.hide_render!=h: ob.hide_render=h
def frame_t(i): return i/PER
if __name__=='__main__':
    D='/tmp/vb-render/out/'+('film-m/' if MOB else 'film-d/') if not PRE else '/tmp/vb-render/out/pre/'; os.makedirs(D,exist_ok=True)
    N=int(T_END*PER)+1
    if PRE: L=[float(a) for a in sys.argv[2:]] or [i*.25 for i in range(37)]; L=[(f'{MODE}_{t:05.2f}',t) for t in L]
    else: stp=int(sys.argv[2]) if len(sys.argv)>2 else 1; off=int(sys.argv[3]) if len(sys.argv)>3 else 0; L=[(f'{i:03d}',frame_t(i)) for i in range(off,N,stp)]
    for n,t in L:
        if not PRE and os.path.exists(D+n+'.png'): continue
        pose(t); bpy.context.view_layer.update(); sc.render.filepath=D+n+'.png'; bpy.ops.render.render(write_still=True); print('F',n,flush=True)
