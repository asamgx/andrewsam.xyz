# A box with a compartment for each day of the week. The busiest day is overflowing.
import os, sys, math, random; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from studio import *
random.seed(8); studio('#a9e3c6',sky=.8)
w=numbers()['weekdays']; busy=w.index(max(w)); G=.86; parts=[]; walls=[]
body=mat('#fff8ea',0,.3,1); ink=mat('#12382a',0,.4); lid=mat('#1f9a6d',0,.22,1); hot=mat('#ff5b3a',0,.22,1)
for i in range(7):
    y=(3-i)*G
    if i==busy:
        for a,b,c,d in ((.43,.0,.08,.84),(-.43,0,.08,.84),(0,.38,.8,.08),(0,-.38,.8,.08)): o=box(c,d,.62,body,(a,y+b,.31),.025,3); parts.append(o); walls.append(o)
        o=box(.8,.8,.08,body,(0,y,.04),.01); parts.append(o); walls.append(o)
        o=box(.09,.8,.8,hot,(.62,y,1.0),.035,4,(0,18,0)); parts.append(o); walls.append(o)
    else:
        o=box(.94,.84,.62,body,(0,y,.31),.07,5); parts.append(o); walls.append(o)
        o=box(.86,.76,.1,lid,(0,y,.65),.045,5); parts.append(o); walls.append(o)
        parts.append(words('MTWTFSS'[i],.62,body,(0,y-.03,.703),deep=.004,turn=(0,0,0)))
floor=box(30,30,.4,body,(0,0,-.2),0); walls.append(floor)
colors=[mat(c,0,.18,1) for c in ('#ff5b3a','#ffc936','#7a5cf0','#f58fb0','#ffffff')]
pills=[]
for i in range(50):
    h,r=.11,.088; prof=[(0.0001,-h-r)]+[(r*math.sin(a*math.pi/12),-h-r*math.cos(a*math.pi/12)) for a in range(1,7)]
    top=[(r*math.cos(a*math.pi/12),h+r*math.sin(a*math.pi/12)) for a in range(0,6)]+[(.0001,h+r)]
    p=prof+[(r,0)]; q=[(r*1.03,-.01)]+[(x*1.03 if z<h+.01 else x*1.03,z) for x,z in top]; n=24; all_=p+q
    o=lathe(all_,colors[i%4],(random.uniform(-.2,.2),(3-busy)*G+random.uniform(-.2,.2),.4+i*.13),n,turn=[random.uniform(0,360) for _ in range(3)])
    o.data.materials.append(colors[4])
    for f in o.data.polygons:
        if f.index<(len(p)-1)*n: f.material_index=1
    pills.append(o)
drop(pills,walls,260); bpy.data.objects.remove(floor)
group(parts+pills,(0,-.1,0),(0,0,-30))
shoot((0,-6.6,13.2),(.1,-.05,.2),47)
