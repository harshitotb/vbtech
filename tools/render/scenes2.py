"""Full-bleed scenes for the category pages, desktop and portrait."""
import sys,os; sys.path.insert(0,'/tmp/vb-render')
src=open('/tmp/vb-render/scenes.py').read().replace('from rend import *','from rend import *\nimport m2\nfrom m2 import *'); src=src[:src.index("if __name__")]
exec(src)
Q=float(os.environ.get('Q','1')); SP=int(12*Q+8)
def glow(col,z,y,r,k,x=0):
    m=bpy.data.materials.new('halo'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); A=t.nodes.new; o=A('ShaderNodeOutputMaterial'); e=A('ShaderNodeEmission'); g=A('ShaderNodeTexGradient'); g.gradient_type='SPHERICAL'; tc=A('ShaderNodeTexCoord'); p=A('ShaderNodeMath'); p.operation='POWER'; p.inputs[1].default_value=2; mu=A('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=k; L=t.links.new
    L(tc.outputs['Object'],g.inputs[0]); L(g.outputs['Fac'],p.inputs[0]); L(p.outputs[0],mu.inputs[0]); L(mu.outputs[0],e.inputs['Strength']); e.inputs[0].default_value=hexc(col); L(e.outputs[0],o.inputs[0])
    bpy.ops.mesh.primitive_plane_add(size=2,location=(x,y,z),rotation=(pi/2,0,0)); q=bpy.context.object; q.scale=(r*1.6,r,1); q.data.materials.append(m)
import rend; rend_wall=rend.wallp
GL={}
def wallp(y,col='#0a0a0c'): glow(*GL['v'],) if GL.get('v') else None
_f=floor
def floor(z,col='#050506',rough=.18):
    if GL.get('light'): return _f(z,col,rough)
    f=_f(z,'#08080a',.3); m=f.data.materials[0]; b=m2.bsdf(m); b.inputs['Metallic'].default_value=0; b.inputs['Coat Weight'].default_value=0; L=m.node_tree.links.new; tc=m2.N(m,'ShaderNodeTexCoord'); n=m2.N(m,'ShaderNodeTexNoise'); n.inputs['Scale'].default_value=.16*GL.get('s',1); n.inputs['Detail'].default_value=8; L(tc.outputs['Object'],n.inputs[0]); r=m2.N(m,'ShaderNodeMapRange'); r.inputs['From Min'].default_value=.35; r.inputs['From Max'].default_value=.65; r.inputs['To Min'].default_value=.1; r.inputs['To Max'].default_value=.36; L(n.outputs['Fac'],r.inputs[0]); L(r.outputs[0],b.inputs['Roughness'])
def camera_macro(sz,m):
    sc(sz,transparent=False); wallp(60); place(iphone_pro('#521822'),rot=(0,0,172))
    studio(9,k=1.25,front=6,top=24); area((22,-50,16),(0,0,4),16,32,24000,'#fff3e6'); cam((-7,-20,9.5) if not m else (-3,-28,9),(-1.1,0,4.9) if not m else (0,0,3.4),75,dof=(20.5 if not m else 28.5,3.2))
def keyboard(sz,m):
    sc(sz,transparent=False); wallp(120); place(macbook('#2b2c30'),rot=(0,0,-24))
    area((-20,14,30),(0,0,0),30,14,30000,'#bcd4ff'); area((40,-10,18),(0,0,0),8,50,34000,'#ffcf8a'); cam((-9,-33,11) if not m else (-8,-40,20),(2.5,4,2.2) if not m else (0,4,3),62 if not m else 50,dof=(30 if not m else 38,2.8))
def gaming(sz,m):
    sc(sz,transparent=False); floor(0); wallp(120)
    if not m: place(ps5(),(-26,10,18.3),(0,0,-20)); place(dualsense(),(14,-14,9.4),(-26,6,16)); cam((0,-128,20),(-2,0,18.5),46)
    else: place(ps5(),(-7,14,18.3),(0,0,-20)); place(dualsense(),(8,-22,8.6),(-26,6,12)); cam((0,-150,27),(0,0,16),62)
    area((-60,-30,45),(-10,0,16),12,60,52000,'#e4ecff'); area((60,10,40),(0,0,16),12,60,60000,'#3f63ff'); area((0,-20,80),(0,0,10),50,20,30000,'#dfe8ff'); area((10,-90,30),(5,0,12),40,20,9000)
def pixel_s(sz,m):
    sc(sz,transparent=False); bpy.context.scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.3,.3,.29,1); floor(0,'#e4dfd4',.5); wallp(80,'#e4dfd4')
    for i,(c,mm) in enumerate([('#6c7048','#8f8f6c'),('#c08e7a','#d8b09c'),('#aebf92','#b4c49c')]): place(pixel(c,mm),((-10.5+10.5*i,abs(i-1)*3,7.65) if not m else (-5.6+5.6*i,i*6-3,7.65)),(0,0,160+i*10 if not m else 160))
    area((-55,-22,34),(0,0,6),14,26,60000,'#fff0dc'); area((60,-10,40),(0,0,6),14,40,12000,'#dfe8ff'); area((24,-60,16),(0,0,8),14,30,9000); cam((0,-62,12) if not m else (0,-74,16),(0,0,8),58 if not m else 66)
V=dict(macro=('#5a2a2c',8,60,60,.5,14),keyboard=('#28365c',24,90,90,.5),ecosystem=('#6a5232',30,70,95,.5),galaxy=('#3f3470',22,60,70,.62),pixel=None,gaming=('#1f4bb4',34,110,110,.45),living=('#5a4426',60,60,190,.3),universe=('#4c3c22',10,110,90,.5))
S=dict(macro=camera_macro,keyboard=keyboard,ecosystem=eco,galaxy=galaxy_s,pixel=pixel_s,gaming=gaming,living=tv_s,universe=universe)
_wp=wallp
if __name__=='__main__':
    for n in sys.argv[1:] or S:
        for m,sz in ((0,D),(1,M)):
            pre='s_' if Q>=1 else 'z_'; o=f'{pre}{n}_{"m" if m else "d"}'
            if Q>=1 and len(sys.argv)<2 and os.path.exists(f'/tmp/vb-render/out/{o}.png'): continue
            GL.clear(); GL['v']=V[n]; GL['s']=.3 if n in('living','gaming') else 1
            if n=='pixel': GL['light']=1; globals()['wallp']=lambda y,col: rend_wall(y,col)
            else: globals()['wallp']=_wp
            S[n](sz,m); out(o); print('S',o,flush=True)
    print('SCENES-DONE')
