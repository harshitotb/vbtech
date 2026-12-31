import sys; sys.path.insert(0,'/tmp/vb-render')
from models import *
def scene(w,h,spp=48,transparent=True):
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=spp; s.cycles.use_denoising=True; s.cycles.max_bounces=5; s.cycles.denoising_quality='BALANCED'; s.cycles.denoising_prefilter='FAST'
    s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.03
    s.render.resolution_x,s.render.resolution_y=w,h; s.render.film_transparent=transparent
    s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'
    s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA' if transparent else 'RGB'
    wd=bpy.data.worlds.new('w'); s.world=wd; wd.use_nodes=True; wd.node_tree.nodes['Background'].inputs[0].default_value=(.02,.021,.025,1); return s
def cam(loc,look,lens=70,dof=None):
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); bpy.context.scene.collection.objects.link(o); c.lens=lens; c.clip_end=2000
    o.location=loc; o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.camera=o
    if dof: c.dof.use_dof=True; c.dof.focus_distance=dof[0]; c.dof.aperture_fstop=dof[1]
    return o
def area(loc,look,sx,sy,p,col='#ffffff'):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size,l.size_y=sx,sy; l.energy=p; l.color=hexc(col)[:3]
    l.use_nodes=True; nt=l.node_tree; em=nt.nodes.get('Emission') or nt.nodes['Emission']; g=nt.nodes.new('ShaderNodeNewGeometry'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(g.outputs['Parametric'],sp.inputs[0]); prev=None
    for ax in ('X','Y'):
        a=nt.nodes.new('ShaderNodeMath'); a.operation='MULTIPLY'; a.inputs[1].default_value=math.pi; nt.links.new(sp.outputs[ax],a.inputs[0])
        b=nt.nodes.new('ShaderNodeMath'); b.operation='SINE'; nt.links.new(a.outputs[0],b.inputs[0]); b2=nt.nodes.new('ShaderNodeMath'); b2.operation='POWER'; b2.inputs[1].default_value=1.4; nt.links.new(b.outputs[0],b2.inputs[0])
        if prev: c=nt.nodes.new('ShaderNodeMath'); c.operation='MULTIPLY'; nt.links.new(prev.outputs[0],c.inputs[0]); nt.links.new(b2.outputs[0],c.inputs[1]); prev=c
        else: prev=b2
    d=nt.nodes.new('ShaderNodeMath'); d.operation='MULTIPLY'; d.inputs[1].default_value=2.6; nt.links.new(prev.outputs[0],d.inputs[0]); nt.links.new(d.outputs[0],em.inputs['Strength'])
    o=bpy.data.objects.new('a',l); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def studio(S=10,k=1,front=28,top=60,warm='#ffd9a0',cool='#cfe0ff'):
    """S = subject half height. strip softboxes"""
    p=k*S*S
    area((-2.6*S,-1.6*S,1.0*S),(0,0,0),.7*S,3.4*S,95*p,cool); area((2.7*S,-1.0*S,.6*S),(0,0,0),.5*S,3.4*S,95*p,warm)
    area((0,-.6*S,3*S),(0,0,0),3*S,1.4*S,top*p) if top else None; area((.6*S,-4.5*S,1.5*S),(0,0,0),2.6*S,1.6*S,front*p); area((-1.5*S,2.4*S,1.6*S),(0,0,0),1*S,3*S,70*p,warm); area((1.8*S,2.2*S,1.2*S),(0,0,0),1*S,3*S,50*p,cool)
def out(n): bpy.context.scene.render.filepath=f'/tmp/vb-render/out/{n}.png'; bpy.ops.render.render(write_still=True)

def floor(z,col='#050506',rough=.18):
    bpy.ops.mesh.primitive_plane_add(size=3000,location=(0,0,z)); o=bpy.context.object; o.data.materials.append(mat('floor'+col,col,.2,rough,.3)); return o
def wallp(y,col='#0a0a0c'):
    bpy.ops.mesh.primitive_plane_add(size=4000,location=(0,y,0),rotation=(pi/2,0,0)); o=bpy.context.object; o.data.materials.append(mat('wall'+col,col,0,.7)); return o
