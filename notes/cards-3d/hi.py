# A red telephone, off the hook.
import os, sys, math, random; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from studio import *
studio('#a9dcf2',sky=.8)
red=mat('#ee3322',0,.18,1); cream=mat('#fff6e4',0,.3,1); dark=mat('#17141f',0,.4,.4); brass=mat('#ffbe3a',1,.2); P=[]
# The body: a rounded block that gets narrower towards the top and leans back.
v=[(-1.25,-1.05,0),(1.25,-1.05,0),(1.25,.95,0),(-1.25,.95,0),(-1.25,-1.05,.3),(1.25,-1.05,.3),(1.25,.95,.3),(-1.25,.95,.3),(-.72,-.12,1.32),(.72,-.12,1.32),(.72,.66,1.32),(-.72,.66,1.32)]
P.append(add('body',v,[(3,2,1,0),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,9,8),(5,6,10,9),(6,7,11,10),(7,4,8,11),(8,9,10,11)],red,30,.16,8))
for x in (-.62,.62):
    for y in (.02,.52): P.append(box(.2,.13,.36,red,(x,y,1.45),.06,5))
P.append(lathe([(0,.08),(.08,.08),(.1,.05),(.1,0)],brass,(-.2,.27,1.31))); P.append(lathe([(0,.08),(.08,.08),(.1,.05),(.1,0)],brass,(.2,.27,1.31)))
tilt=math.degrees(math.atan2(1.02,.93)); d=[lathe([(0,.03),(.6,.03),(.63,0)],cream,n=96),lathe([(.25,.1),(.3,.12),(.56,.12),(.6,.09),(.6,.06)],red,n=96),lathe([(0,.15),(.22,.15),(.25,.12),(.25,.05)],cream,n=64)]
for i in range(10):
    t=math.radians(62+i*29); d.append(lathe([(0,.128),(.082,.128),(.09,.118)],dark,(.435*math.cos(t),.435*math.sin(t),0),32)); d.append(words(str((i+1)%10),.11,cream,(.435*math.cos(t),.435*math.sin(t),.131),deep=.001,turn=(0,0,0)))
d.append(tube([(.5,-.32,.15),(.6,-.38,.17)],.025,brass)); dial=group(d,(0,-.61,.83),(tilt,0,0)); P.append(dial)
phone=group(P,(.1,.55,0),(0,0,-14))
# The receiver lies in front.
arc=[(1.02*math.cos(math.radians(a)),0,.52*math.sin(math.radians(a))) for a in range(18,163,6)]
r=[tube(arc,.135,red)]
for s in (-1,1): r.append(lathe([(0,-.16),(.27,-.16),(.31,-.12),(.31,.02),(.24,.12),(.13,.18),(0,.2)],red,(s*.99,0,.05),64,turn=(0,s*12,0))); r.append(lathe([(0,-.175),(.2,-.175),(.22,-.16)],dark,(s*1.0,0,.05),48,turn=(0,s*12,0)))
group(r,(-.35,-1.6,.31),(-78,0,17))
# A curly cord from the receiver back to the phone.
a,b,c,e=Vector((-1.35,-1.75,.14)),Vector((-2.1,-1.5,.12)),Vector((-1.95,-.2,.12)),Vector((-1.12,.3,.2)); pts=[]; N=900
for i in range(N+1):
    t=i/N; q=(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*e; dq=(3*(1-t)**2*(b-a)+6*(1-t)*t*(c-b)+3*t*t*(e-c)).normalized(); side=dq.cross(Vector((0,0,1))).normalized(); w=2*math.pi*30*t; k=.085*min(1,t*20,(1-t)*20); pts.append(tuple(q+side*math.cos(w)*k+Vector((0,0,1))*math.sin(w)*k))
tube(pts,.026,red)
shoot((1.4,-11.4,5.0),(-.15,-.35,.85),62)
