# The photo studio every card is shot in: one object, one colored backdrop, soft light. Run a card with:
#   blender -b --factory-startup -P notes/cards-3d/<card>.py -- <output.png> [height in pixels, default 420]
import os; os.environ["CYCLES_METAL_DISABLE_BINARY_ARCHIVES"]="1"  # Blender 5.2 can crash while saving its cache
import bpy, math, sys
from mathutils import Vector
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else ['/tmp/card.png']
OUT=args[0]; TALL=int(args[1]) if len(args)>1 else 420
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene

GLASS=[]; ONLY_MAP=[]  # Names of objects to leave out of the foil map, and to show only there.
def rgb(h):
    h=h.lstrip('#'); f=lambda v: ((v+.055)/1.055)**2.4 if v>.04 else v/12.92
    return [f(int(h[i:i+2],16)/255) for i in (0,2,4)]+[1]
def mat(color,metal=0,rough=.35,coat=0,sss=0,glass=0,name='m',**extra):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; i=b.inputs
    i['Base Color'].default_value=rgb(color); i['Metallic'].default_value=metal; i['Roughness'].default_value=rough
    i['Coat Weight'].default_value=coat; i['Coat Roughness'].default_value=.04
    i['Transmission Weight'].default_value=glass
    if sss: i['Subsurface Weight'].default_value=sss; i['Subsurface Radius'].default_value=(.1,.05,.04)
    for k,v in extra.items(): i[k.replace('_',' ')].default_value=v
    return m
def add(name,v,f,m,smooth=30,bevel=0,seg=4,at=(0,0,0),turn=(0,0,0)):
    me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); me.update(); me.validate()
    o=bpy.data.objects.new(name,me); sc.collection.objects.link(o); o.location=at; o.rotation_euler=[math.radians(a) for a in turn]
    if m: me.materials.append(m)
    if smooth: me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(smooth))
    if bevel:
        b=o.modifiers.new('b','BEVEL'); b.width=bevel; b.segments=seg; b.limit_method='ANGLE'; b.harden_normals=True
    return o
def box(w,d,h,m,at=(0,0,0),bevel=.05,seg=5,turn=(0,0,0)):
    x,y,z=w/2,d/2,h/2
    v=[(a*x,b*y,c*z) for c in (-1,1) for a,b in ((-1,-1),(1,-1),(1,1),(-1,1))]
    return add('box',v,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m,30,bevel,seg,at,turn)
def lathe(profile,m,at=(0,0,0),n=128,bevel=0,turn=(0,0,0)):
    v=[(r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n),z) for r,z in profile for i in range(n)]
    f=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(profile)-1) for i in range(n)]
    return add('lathe',v,f,m,35,bevel,3,at,turn)
def words(s,size,m,at=(0,0,0),font='/System/Library/Fonts/Supplemental/DIN Condensed Bold.ttf',deep=.01,turn=(90,0,0)):
    c=bpy.data.curves.new('t','FONT'); c.body=s; c.size=size; c.align_x='CENTER'; c.align_y='CENTER'; c.extrude=deep
    if os.path.exists(font): c.font=bpy.data.fonts.load(font)
    o=bpy.data.objects.new('t',c); sc.collection.objects.link(o); o.location=at; o.rotation_euler=[math.radians(a) for a in turn]; c.materials.append(m); return o
def tube(points,r,m,smooth=True,closed=False):
    c=bpy.data.curves.new('tube','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=8; c.use_fill_caps=True
    p=c.splines.new('POLY'); p.points.add(len(points)-1); p.use_cyclic_u=closed
    for q,at in zip(p.points,points): q.co=(*at,1)
    o=bpy.data.objects.new('tube',c); sc.collection.objects.link(o); c.materials.append(m)
    if smooth:
        for x in c.splines: x.use_smooth=True
    return o
def ball(r,m,at=(0,0,0),squash=(1,1,1),turn=(0,0,0),n=3):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=n,radius=r,location=at,rotation=[math.radians(a) for a in turn]); o=bpy.context.object; o.scale=squash; o.data.materials.append(m); o.data.shade_smooth(); return o
def group(parts,at=(0,0,0),turn=(0,0,0),size=1):
    """Turns and moves several things as one."""
    e=bpy.data.objects.new('group',None); sc.collection.objects.link(e)
    for p in parts: p.parent=e
    e.location=at; e.rotation_euler=[math.radians(a) for a in turn]; e.scale=(size,)*3; bpy.context.view_layer.update(); return e
def drop(things,walls,frames=240,shape='CONVEX_HULL'):
    """Lets things fall with real physics, and leaves them where they land."""
    bpy.context.view_layer.update(); bpy.ops.rigidbody.world_add(); w=sc.rigidbody_world; w.collection=bpy.data.collections.new('rb'); w.substeps_per_frame=12; w.solver_iterations=20; w.point_cache.frame_end=frames
    for o in walls+things:
        w.collection.objects.link(o); b=o.rigid_body; b.type='PASSIVE' if o in walls else 'ACTIVE'; b.collision_shape='BOX' if o in walls else shape; b.friction=.6; b.restitution=.05; b.use_margin=True; b.collision_margin=.004
    for t in range(1,frames+1): sc.frame_set(t)
    g=bpy.context.evaluated_depsgraph_get(); at=[o.evaluated_get(g).matrix_world.copy() for o in things]
    bpy.ops.rigidbody.world_remove()
    for o,m in zip(things,at): o.matrix_world=m
def numbers():
    import json; y=json.load(open(HERE+'../../content/years.json')); return y[max([k for k in y if y[k]['closed']] or [min(y)])]
def light(at,to,size,power,color='#ffffff',tall=None,seen=True):
    d=bpy.data.lights.new('l','AREA'); d.energy=power; d.color=rgb(color)[:3]; d.size=size
    if tall: d.shape='RECTANGLE'; d.size_y=tall
    o=bpy.data.objects.new('l',d); sc.collection.objects.link(o); o.location=at; o.visible_camera=False; o.visible_glossy=seen
    o.rotation_euler=(Vector(to)-Vector(at)).to_track_quat('-Z','Y').to_euler(); return o
def spot(at,to,degrees,power,color='#ffffff',soft=.05,size=.02):
    d=bpy.data.lights.new('s','SPOT'); d.energy=power; d.color=rgb(color)[:3]; d.spot_size=math.radians(degrees); d.spot_blend=soft; d.shadow_soft_size=size
    o=bpy.data.objects.new('s',d); sc.collection.objects.link(o); o.location=at; o.rotation_euler=(Vector(to)-Vector(at)).to_track_quat('-Z','Y').to_euler(); return o
def studio(color,back=2.6,power=1,sky=.55,rough=.55,glow=.9):
    """A backdrop that bends from floor to wall, a big soft light on the left, a rim light on the right."""
    R=1.6; p=[(-30,0)]+[(back-R+R*math.sin(a*math.pi/40),R-R*math.cos(a*math.pi/40)) for a in range(21)]+[(back,30)]
    v=[(x,y,z) for y,z in p for x in (-30,30)]
    add('backdrop',v,[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(p)-1)],mat(color,rough=rough),60)
    light((-4.2,-4.2,6),(0,0,1.4),2.6,520*power,'#fff4e6',3.6)
    light((4.6,-1.2,3.6),(0,0,1.5),.9,230*power,'#ffffff',4.5)
    light((0,-14,2),(0,0,1.4),6,300*power,'#ffffff',seen=False)
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; t=w.node_tree; b=t.nodes['Background']; b.inputs[0].default_value=rgb(color); b.inputs[1].default_value=sky
    # Metal and glass see a white studio with a dark floor, so gold stays gold on any backdrop.
    g=t.nodes.new('ShaderNodeBackground'); g.inputs[1].default_value=glow; co=t.nodes.new('ShaderNodeTexCoord'); se=t.nodes.new('ShaderNodeSeparateXYZ'); ra=t.nodes.new('ShaderNodeValToRGB')
    ra.color_ramp.elements[0].position=.3; ra.color_ramp.elements[0].color=(.06,.05,.06,1); ra.color_ramp.elements[1].position=.62; ra.color_ramp.elements[1].color=(1,.97,.93,1)
    ma=t.nodes.new('ShaderNodeMapRange'); ma.inputs[1].default_value=-1; lp=t.nodes.new('ShaderNodeLightPath'); mx=t.nodes.new('ShaderNodeMixShader'); L=t.links.new
    L(co.outputs['Generated'],se.inputs[0]); L(se.outputs[2],ma.inputs[0]); L(ma.outputs[0],ra.inputs[0]); L(ra.outputs[0],g.inputs[0])
    L(lp.outputs['Is Glossy Ray'],mx.inputs[0]); L(b.outputs[0],mx.inputs[1]); L(g.outputs[0],mx.inputs[2]); L(mx.outputs[0],t.nodes['World Output'].inputs[0])
def unseen(name='backdrop'):
    """Keeps the backdrop out of reflections."""
    bpy.data.objects[name].visible_glossy=False
def shoot(eye=(0,-11,2.6),to=(0,0,1.45),lens=62,samples=0,fstop=0,lift=.135):
    # lift moves the object up, which leaves room for the words at the foot of the card.
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); sc.collection.objects.link(o); sc.camera=o
    o.location=eye; o.rotation_euler=(Vector(to)-Vector(eye)).to_track_quat('-Z','Y').to_euler(); c.sensor_fit='VERTICAL'; c.sensor_height=24; c.lens=lens*.8; c.shift_y=-lift
    if fstop: c.dof.use_dof=True; c.dof.focus_distance=(Vector(to)-Vector(eye)).length-.6; c.dof.aperture_fstop=fstop
    p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='METAL'; p.get_devices()
    for d in p.devices: d.use=True
    r=sc.render; r.engine='CYCLES'; k=sc.cycles; k.device='GPU'; k.samples=samples or (48 if TALL<700 else 220); k.use_denoising=True
    k.max_bounces=14; k.transmission_bounces=12; k.caustics_refractive=False; k.caustics_reflective=False; k.sample_clamp_indirect=6
    sc.view_settings.view_transform='Khronos PBR Neutral'
    r.resolution_y=TALL; r.resolution_x=round(TALL*5/7); r.filepath=OUT; bpy.ops.render.render(write_still=True)
    foil_map()
def foil_map():
    """A second picture for the card's light: red where the object is metal, green where it shines in colors, black elsewhere."""
    def flat(c):
        m=bpy.data.materials.new('flat'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); e=t.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=c; o=t.nodes.new('ShaderNodeOutputMaterial'); t.links.new(e.outputs[0],o.inputs[0]); return m
    flats={k:flat(c) for k,c in {'metal':(1,0,0,1),'shine':(0,1,0,1),'':(0,0,0,1)}.items()}
    for o in list(sc.objects):
        if o.type=='LIGHT' or o.name in GLASS: o.hide_render=True
        elif o.name in ONLY_MAP: o.hide_render=False
        if o.type not in ('MESH','FONT','CURVE') or not o.data.materials: continue
        b=o.data.materials[0].node_tree.nodes.get('Principled BSDF'); shine=o.data.materials[0].name.startswith('shine')
        o.data.materials[0]=flats['shine' if shine else 'metal' if b and b.inputs['Metallic'].default_value>.5 else '']
    sc.world.node_tree.nodes.clear(); sc.view_settings.view_transform='Standard'; sc.cycles.samples=16; sc.cycles.use_denoising=False
    sc.render.resolution_y=1000; sc.render.resolution_x=714; sc.render.filepath=OUT.replace('.png','-foil.png'); bpy.ops.render.render(write_still=True)
