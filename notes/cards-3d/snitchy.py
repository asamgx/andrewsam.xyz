# First 3D sketch for a card: the Snitchy pigeon as a sculpture. Andrew has not decided on it yet.
# pig.txt: magick public/images/pigeon.png -filter point -sample 69x60! txt:- > notes/cards-3d/pig.txt
# Run: blender -b --factory-startup -P notes/cards-3d/snitchy.py
import bpy, re, math, sys
import os; S=os.path.dirname(os.path.abspath(__file__))+'/'
W,H=69,60; U=.052
px={}
for l in open(S+'pig.txt'):
    m=re.match(r'(\d+),(\d+):.*?#([0-9A-F]{6})([0-9A-F]{2})?',l)
    if m and (m[4] is None or int(m[4],16)>128): px[(int(m[1]),int(m[2]))]=m[3]
# How far each pixel is from the outline makes the body round.
def dist(x,y):
    best=99
    for dx in range(-16,17):
        for dy in range(-16,17):
            q=(x+dx,y+dy)
            if q not in px and q[1]<H: best=min(best,math.hypot(dx,dy))
    return min(best,16)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def lin(h): return [((int(h[i:i+2],16)/255+.055)/1.055)**2.4 if int(h[i:i+2],16)>10 else int(h[i:i+2],16)/255/12.92 for i in (0,2,4)]+[1]
def mat(name,color,metal=0,rough=.3,coat=0,sss=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=color; b.inputs['Metallic'].default_value=metal; b.inputs['Roughness'].default_value=rough
    b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.05
    if sss: b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=(.1,.06,.12)
    return m
groups={}
for (x,y),c in px.items():
    r,g,b=[int(c[i:i+2],16) for i in (0,2,4)]; lum=.3*r+.6*g+.1*b
    h=1.5+3.3*math.sqrt(dist(x,y))
    if lum<60: h-=1.2
    elif lum>225: h+=.6
    elif r>200 and b<150: h+=1.6
    groups.setdefault(c,[]).append((x,y,round(h*2)/2))
root=bpy.data.objects.new('pigeon',None); sc.collection.objects.link(root)
for c,cells in groups.items():
    v,f=[],[]
    for x,y,h in cells:
        X=(x-W/2)*U; Z=(H-y)*U; n=len(v); g=U*.985; D=-h*U
        v+=[(X,.12,Z),(X+g,.12,Z),(X+g,.12,Z+g),(X,.12,Z+g),(X,D,Z),(X+g,D,Z),(X+g,D,Z+g),(X,D,Z+g)]
        f+=[(n+a,n+b_,n+c_,n+d) for a,b_,c_,d in ((3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7))]
    me=bpy.data.meshes.new(c); me.from_pydata(v,[],f); me.update(); o=bpy.data.objects.new(c,me); sc.collection.objects.link(o); o.parent=root
    r,g_,b=[int(c[i:i+2],16) for i in (0,2,4)]; lum=.3*r+.6*g_+.1*b
    if lum<60: m=mat(c,lin(c),0,.12,1)
    elif r>200 and b<150: m=mat(c,(1.0,.50,.14,1),1,.24,.3)
    elif lum>225: m=mat(c,lin(c),0,.2,1)
    else: m=mat(c,lin(c),.15,.3,.7,.1)
    me.materials.append(m)
    bv=o.modifiers.new('b','BEVEL'); bv.width=U*.13; bv.segments=2; bv.limit_method='ANGLE'
root.rotation_euler=(0,0,math.radians(-17)); root.location=(-.1,0,-.05)
# Sound waves: chrome rings with a film of color, like oil on water.
im=bpy.data.materials.new('wave'); im.use_nodes=True; nt=im.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Metallic'].default_value=1; b.inputs['Roughness'].default_value=.13
lw=nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value=.55; geo=nt.nodes.new('ShaderNodeNewGeometry'); sep=nt.nodes.new('ShaderNodeSeparateXYZ'); add=nt.nodes.new('ShaderNodeMath'); add.operation='MULTIPLY_ADD'; add.inputs[1].default_value=.22; fr=nt.nodes.new('ShaderNodeMath'); fr.operation='FRACT'
hue=nt.nodes.new('ShaderNodeCombineColor'); hue.mode='HSV'; hue.inputs[1].default_value=.62; hue.inputs[2].default_value=1
L=nt.links.new; L(geo.outputs['Position'],sep.inputs[0]); L(sep.outputs['Z'],add.inputs[0]); L(lw.outputs['Facing'],add.inputs[2]); L(add.outputs[0],fr.inputs[0]); L(fr.outputs[0],hue.inputs[0]); L(hue.outputs[0],b.inputs['Base Color'])
for i in range(13):
    bpy.ops.mesh.primitive_torus_add(major_radius=.34+i*.36,minor_radius=.105,major_segments=200,minor_segments=28,location=(1.05,1.0+.13*i,2.0),rotation=(math.pi/2,0,0)); o=bpy.context.object; bpy.ops.object.shade_smooth(); o.data.materials.append(im)
bpy.ops.mesh.primitive_plane_add(size=40,location=(0,4,0),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(mat('wall',(.012,.006,.035,1),.3,.35))
def light(loc,to,size,power,color,sy=None):
    d=bpy.data.lights.new('l','AREA'); d.energy=power; d.color=color; d.size=size
    if sy: d.shape='RECTANGLE'; d.size_y=sy
    o=bpy.data.objects.new('l',d); sc.collection.objects.link(o); o.location=loc
    from mathutils import Vector
    o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
light((-3.6,-4.2,5.2),(0,0,1.8),1.6,330,(1,.93,.86),3)
light((3.6,-.6,3.4),(.3,0,1.8),.8,260,(.35,.6,1),4)
light((-3.4,.7,2.2),(-.3,0,1.6),.7,240,(1,.25,.75),4)
light((1.2,-3.5,-.6),(0,0,1.4),2,60,(1,.6,.3))
light((1,.55,2),(1,3,2),.5,45,(.7,.5,1))
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.012,.01,.03,1)
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co
from mathutils import Vector
co.location=(.35,-10.5,1.15); co.rotation_euler=(Vector((.08,0,1.72))-co.location).to_track_quat('-Z','Y').to_euler(); cam.sensor_fit='VERTICAL'; cam.lens=52; cam.sensor_height=24
cam.dof.use_dof=True; cam.dof.focus_distance=9.9; cam.dof.aperture_fstop=.9
sc.render.engine='CYCLES'
p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='METAL'; p.get_devices()
for d in p.devices: d.use=True
sc.cycles.device='GPU'; sc.cycles.samples=160; sc.cycles.use_denoising=True; sc.cycles.max_bounces=7
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'
sc.render.resolution_x=1000; sc.render.resolution_y=1400; sc.render.filepath=S+'snitchy.png'
bpy.ops.wm.save_as_mainfile(filepath=S+'snitchy.blend')
bpy.ops.render.render(write_still=True)
