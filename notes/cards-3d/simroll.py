# A roll of film with the same photo in all six Simroll looks.
import os, sys, math, subprocess, tempfile; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from studio import *
S=tempfile.mkdtemp()+'/'
# The strip: six real photos from the Simroll page, and its holes.
c=['magick','-size','800x3480','xc:#1a0f0a']
for i,n in enumerate(['original','velvia','classic-neg','nostalgic','chrome','acros']):
    c+=['(',HERE+f'../../public/images/day-{n}.jpg','-resize','560x520^','-gravity','center','-extent','560x520',')','-gravity','northwest','-geometry',f'+120+{30+i*580}','-composite']
subprocess.run(c+[S+'film.png'],check=True)
holes=' '.join(f'roundrectangle {x},{y} {x+48},{y+64} 10,10' for x in (32,720) for y in range(18,3480,116))
subprocess.run(['magick','-size','800x3480','xc:white','-fill','black','-draw',holes,S+'holes.png'],check=True)
studio('#2f86d6',back=3.2,sky=.7)
Z=1.45; box(2.5,2.2,Z,mat('#2f86d6',0,.5),(0,1.1,Z/2),.09,8)
r=.46; cy=.62; cz=Z+r
steel=mat('#dfe3e8',1,.22); ink=mat('#16141f',0,.3,1); yellow=mat('#ffc936',0,.3,1); red=mat('#ff5b3a',0,.3,1); white=mat('#fff8ea',0,.3,1)
L=.66
for a,b,m in ((-L,-.3,yellow),(-.3,-.12,red),(-.12,.06,white),(.06,L,ink)): lathe([(r,a),(r,b)],m,(0,cy,cz),turn=(0,90,0))
for s in (-1,1): lathe([(0,s*(L+.05)),(r-.02,s*(L+.05)),(r+.025,s*(L+.03)),(r+.025,s*(L-.05)),(r,s*(L-.06))][::s],steel,(0,cy,cz),turn=(0,90,0))
lathe([(.0,L),(.15,L),(.15,L+.22),(.12,L+.24),(0,L+.24)],ink,(0,cy,cz),turn=(0,90,0))
box(1.2,.3,.1,ink,(0,cy-r-.02,Z+.075),.03,4)
# The path of the film: out of the roll, over the edge, down, and along the floor with a curl at the end.
p=[(cy-r+.05,Z+.05)]
def arc(cx,cz,rad,a,b,n=14):
    for i in range(n+1): t=math.radians(a+(b-a)*i/n); p.append((cx+rad*math.cos(t),cz+rad*math.sin(t)))
arc(-.02,Z-.17,.2,90,180); pass
arc(-.72,.52,.5,0,-90,24); p.append((-3.05,.02)); arc(-3.05,1.02,1,-90,-125,16)
d=[0]
for a,b in zip(p,p[1:]): d.append(d[-1]+math.dist(a,b))
W=1.24; long=W*3480/800; print('PATH',round(d[-1],2),'FILM',round(long,2))
me_v=[(x,y,z) for y,z in p for x in (-W/2,W/2)]
o=add('film',me_v,[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(p)-1)],None,60)
uv=o.data.uv_layers.new(); 
for l in o.data.loops: i=l.vertex_index; uv.data[l.index].uv=(i%2,1-(d[i//2])/long)
m=mat('#ffffff',0,.16,.6,name='shine'); nt=m.node_tree; b=nt.nodes['Principled BSDF']
for f,sock in (('film.png','Base Color'),('holes.png','Alpha')):
    t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(S+f); nt.links.new(t.outputs[0],b.inputs[sock])
    if sock=='Alpha': t.image.colorspace_settings.name='Non-Color'
o.data.materials.append(m); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.012
shoot((3.4,-9.6,9.6),(-.2,-1.05,.68),49)
