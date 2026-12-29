# An old television that has no idea either, and a bucket of popcorn.
import os, sys, math, random; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from studio import *
random.seed(2); studio('#ffe12e',sky=.6)
red=mat('#ff4f2e',0,.25,1); dark=mat('#17141f',0,.35,.5); cream=mat('#fff4df',0,.3,1); brass=mat('#ffbe3a',1,.2); white=mat('#fffdf6',0,.35,.6)
def glow(c,k): return mat('#000000',0,.1,1,Emission_Color=rgb(c),Emission_Strength=k)
P=[box(3.2,1.5,2.35,red,(0,.35,1.5),.34,10),box(2.86,.2,2.0,cream,(0,-.36,1.5),.22,8)]
# The glass bulges a little.
v,f=[],[]; n=110
for j in range(n+1):
    for i in range(n+1):
        a=i/n*2-1; b=j/n*2-1; k=(1-(abs(a)**6+abs(b)**6)/2*.0); s=1/max(1,(abs(a)**7+abs(b)**7)**(1/7)); v.append((a*s*.98,-.46-.16*(1-(a*a+b*b)/2),b*s*.8))
for j in range(n):
    for i in range(n): q=j*(n+1)+i; f.append((q,q+1,q+n+2,q+n+1))
P.append(add('glass',v,f,glow('#4a36d8',.75),60,at=(-.3,0,1.5)))
P.append(words('?',1.75,glow('#fff1b8',1.6),(-.3,-.645,1.44),'/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf',.004))
for i,z in enumerate((2.05,1.62)): P.append(lathe([(0,.16),(.13,.16),(.15,.13),(.17,0)],dark,(1.08,-.46,z),48,turn=(90,0,0))); P.append(box(.03,.02,.13,cream,(1.08,-.63,z+.05),.003,2))
for i in range(5): P.append(box(.34,.03,.035,dark,(1.08,-.465,1.2-i*.1),.01,2))
for x in (-1.1,1.1): P.append(lathe([(0,0),(.06,0),(.1,.35),(0,.35)],brass,(x,.2,0)))
for s in (-1,1): P+=[tube([(0,.4,2.6),(s*.85,.45,3.72)],.022,brass),ball(.06,brass,(s*.85,.45,3.72))]
P.append(lathe([(.26,0),(.2,.12),(0,.15)],dark,(0,.4,2.64)))
group(P,(-.2,.2,0),(0,0,9))
n=24; hh=1.25; bucket=[]
for k,m in ((0,white),(1,red)):
    v,f=[],[]
    for i in range(k,n,2):
        for a in (i,i+1):
            t=2*math.pi*a/n
            for r,z in ((.44,0),(.62,hh)): v.append((r*math.cos(t),r*math.sin(t),z))
        q=len(v)-4; f.append((q,q+2,q+3,q+1))
    o=add('bucket',v,f,m,0); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.02; bucket.append(o)
corn=[mat('#fff3cf',0,.55,sss=.25),mat('#ffe39a',0,.5,sss=.2)]
def pop(x,y,z,r):
    for _ in range(6):
        d=Vector([random.gauss(0,1) for _ in range(3)]).normalized()*r*.62; bucket.append(ball(r*random.uniform(.5,.75),corn[random.random()>.72],(x+d.x,y+d.y,z+d.z),n=2))
for i in range(110):
    t=random.uniform(0,6.28); q=.6*math.sqrt(random.random()); pop(q*math.cos(t),q*math.sin(t),hh+.02+.46*(1-(q/.66)**2)*random.uniform(.35,1),.1)
for x,y in ((-.85,-.1),(-.72,-.62),(.8,-.5)): pop(x,y,.09,.1)
group(bucket,(1.02,-1.55,0),size=.98)
shoot((-1.5,-12,3.0),(.1,0,1.72),55)
