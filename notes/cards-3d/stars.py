# Exactly as many gold stars as the old website has on GitHub, dropped into a jar with real physics.
import json, os, sys, math, random; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from studio import *
N=json.load(open(HERE+'../../content/years.json'))['2026']['stars']
random.seed(4); studio('#f58fb0',sky=.75); unseen()
gold=mat('#ffc21f',1,.2)
v=[]; R=.4
for i in range(10):
    a=math.pi/2+i*math.pi/5; r=R if i%2==0 else R*.5; v.append((r*math.cos(a),r*math.sin(a),0))
v+=[(0,0,.15),(0,0,-.15)]; f=[(i,(i+1)%10,10) for i in range(10)]+[((i+1)%10,i,11) for i in range(10)]
wall=[]
for i in range(28):
    a=2*math.pi*i/28; wall.append(box(.3,.5,24,None,(1.17*math.cos(a),1.17*math.sin(a),12),0,turn=(0,0,math.degrees(a)+90)))
    wall[-1].scale=(1,.8,1)
wall.append(box(4,4,.5,None,(0,0,-.13),0))
stars=[]
for i in range(N):
    o=add('star',v,f,gold,0,.012,2,(random.uniform(-.5,.5),random.uniform(-.5,.5),.8+i*.26),[random.uniform(0,360) for _ in range(3)]); stars.append(o)
bpy.ops.rigidbody.world_add(); w=sc.rigidbody_world; w.collection=bpy.data.collections.new('rb'); w.substeps_per_frame=12; w.solver_iterations=20; w.point_cache.frame_end=300
for o in wall+stars:
    w.collection.objects.link(o); o.rigid_body.type='PASSIVE' if o in wall else 'ACTIVE'; o.rigid_body.collision_shape='BOX' if o in wall else 'CONVEX_HULL'
    o.rigid_body.friction=.4; o.rigid_body.restitution=.05; o.rigid_body.use_margin=True; o.rigid_body.collision_margin=.004
for t in range(1,301): sc.frame_set(t)
dg=bpy.context.evaluated_depsgraph_get(); where=[o.evaluated_get(dg).matrix_world.copy() for o in stars]
bpy.ops.rigidbody.world_remove()
for o in wall: bpy.data.objects.remove(o)
for o,m in zip(stars,where): o.matrix_world=m
top=max(m.translation.z for m in where); print('STARS',len(stars),'top',round(top,2))
glass=mat('#ffffff',0,0,glass=1,IOR=1.45)
H=max(top+.22,2.3)
out=[(0,0),(.9,0),(.98,.03),(1.03,.12),(1.04,.3),(1.04,H-.1)]+[(1.04-.2*(1-math.cos(a*math.pi/16)),H-.1+.24*math.sin(a*math.pi/16)) for a in range(1,9)]+[(.84,H+.36)]
inn=[(.79,H+.36)]+[(.79+.18*(1-math.cos((8-a)*math.pi/16)),H-.12+.22*math.sin((8-a)*math.pi/16)) for a in range(0,9)]+[(.975,.3),(.96,.14),(.9,.1),(0,.09)]
GLASS.append(lathe(out+inn,glass).name)
lathe([(0,H+.62),(.86,H+.62),(.9,H+.6),(.92,H+.56),(.92,H+.22),(.9,H+.2),(.86,H+.2),(.86,H+.3),(0,H+.3)],mat('#ff5b3a',0,.25,1),bevel=.01)
shoot((0,-11.5,3.1),(0,0,H*.5+.12),62*min(1,3.0/(H+.62)))
