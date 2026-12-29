# Snitchy, rebuilt block by block from the pixel art, as a bust in a gold coat.
# pig.txt: magick public/images/pigeon.png -filter point -sample 69x60! txt:- > notes/cards-3d/pig.txt
import os, sys, math, re; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from studio import *
W,H=69,60; U=.062; px={}
for l in open(HERE+'pig.txt'):
    m=re.match(r'(\d+),(\d+):.*?#([0-9A-F]{6})([0-9A-F]{2})?',l)
    if m and (m[4] is None or int(m[4],16)>128): px[(int(m[1]),int(m[2]))]=m[3]
def edge(x,y): return min([16]+[math.hypot(a,b) for a in range(-16,17) for b in range(-16,17) if (x+a,y+b) not in px and y+b<H])
studio('#12805a',back=3.4,power=1.15,sky=.6)
root=bpy.data.objects.new('bird',None); sc.collection.objects.link(root); groups={}
for (x,y),c in px.items():
    r,g,b=[int(c[i:i+2],16) for i in (0,2,4)]; lum=.3*r+.6*g+.1*b
    h=2+3.6*math.sqrt(edge(x,y))+(-1.2 if lum<60 else .6 if lum>225 else 1.6 if r>200 and b<150 else 0)
    groups.setdefault(c,[]).append((x,y,round(h)))
for c,cells in groups.items():
    v,f=[],[]
    for x,y,h in cells:
        X=(x-W/2)*U; Z=(H-y)*U; n=len(v); g=U*.97; D=-h*U
        v+=[(X,.2,Z),(X+g,.2,Z),(X+g,.2,Z+g),(X,.2,Z+g),(X,D,Z),(X+g,D,Z),(X+g,D,Z+g),(X,D,Z+g)]
        f+=[tuple(n+k for k in q) for q in ((3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7))]
    r,g_,b=[int(c[i:i+2],16) for i in (0,2,4)]; lum=.3*r+.6*g_+.1*b
    m=mat('#14121c',0,.12,1) if lum<60 else mat('#ffb02e',1,.2) if r>200 and b<150 else mat('#ffffff',0,.2,1) if lum>225 else mat('#'+c,0,.3,.8)
    add(c,v,f,m,0,U*.14,2).parent=root
root.rotation_euler=(0,0,math.radians(-16)); root.location=(-.12,0,-.75)
shoot((.2,-13.4,2.4),(.05,0,1.5),60)
