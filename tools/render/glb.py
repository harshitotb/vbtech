import sys; sys.path.insert(0,'/tmp/vb-render')
from models import *
M=dict(iphone=iphone_pro,galaxy=lambda:galaxy('#4a4684'),pixel=pixel,macbook=lambda:macbook('#2b2c30'),airpods=airpods,watch=lambda:watch('#e0c79c','#20201f'),ps5=ps5,dualsense=dualsense,ipad=lambda:ipad('#c0cddc'),fold=lambda:fold('#38343f'),tv=tv)
for n,f in M.items():
    reset(); r=f(); bpy.context.view_layer.update()
    ms=[o for o in bpy.context.scene.objects if o.type=='MESH']
    dg=bpy.context.evaluated_depsgraph_get(); parts=[]
    for o in ms:
        me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.transform(o.matrix_world)
        parts.append((me,o.name))
    for o in list(bpy.context.scene.objects): bpy.data.objects.remove(o)
    byl={}
    for me,nm in parts: byl.setdefault(me.materials[0].name,[]).append(me)
    for k,l in byl.items():
        obs=[]
        for me in l:
            if me.uv_layers and not k.startswith('scr_'): me.uv_layers.remove(me.uv_layers[0])
            o=bpy.data.objects.new(k,me); bpy.context.scene.collection.objects.link(o); obs.append(o)
        with bpy.context.temp_override(active_object=obs[0],selected_editable_objects=obs,selected_objects=obs): bpy.ops.object.join() if len(obs)>1 else None
        obs[0].name=k
    for m in bpy.data.images:
        if m.size[0]>520: m.scale(512,int(512*m.size[1]/m.size[0]))
    bpy.ops.export_scene.gltf(filepath=f'/tmp/vb-render/out/{n}.glb',export_format='GLB',export_image_format='WEBP',export_image_quality=80,export_apply=False,export_yup=True)
