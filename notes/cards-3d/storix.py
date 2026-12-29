# A suitcase with more in it than fits.
import os, sys, math, random; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from studio import *
random.seed(6); studio('#b49bf3',sky=.75)
case=mat('#ff5b3a',0,.35,.8); trim=mat('#7a2415',0,.45,.3); brass=mat('#ffbe3a',1,.2); inside=mat('#fff0d6',0,.7)
W,D,H=3.0,1.9,.62
parts=[box(W,D,H,case,(0,0,H/2+.06),.16,8)]
for x in (-1.02,1.02): parts.append(box(.2,D+.03,H+.03,trim,(x,0,H/2+.06),.16,8))
lid=[box(W,D,.5,case,(0,-D/2,.25),.16,8),box(W-.2,D-.2,.04,inside,(0,-D/2,-.0),.01)]
for x in (-1.02,1.02): lid.append(box(.2,D+.03,.53,trim,(x,-D/2,.25),.16,8))
for x in (-.55,.55): lid.append(box(.22,.06,.24,brass,(x,-D-.02,.12),.03,4)); parts.append(box(.26,.07,.2,brass,(x,-D/2-.02,H-.08),.03,4))
h=[(-.42,-D-.02,.3),(-.42,-D-.2,.3),(-.34,-D-.28,.3),(.34,-D-.28,.3),(.42,-D-.2,.3),(.42,-D-.02,.3)]; lid.append(tube(h,.055,trim))
OPEN=31; group(lid,(0,D/2-.02,H+.12),(-OPEN,0,0))
# Folded things, piled until the lid cannot close.
colors=['#ffc936','#ffffff','#19a974','#2f86d6','#f58fb0','#fff0d6','#3b2f93','#ffc936','#ff8a1e']; z=H+.0
for i,c in enumerate(colors[:6]):
    d=1.72-i*.17; o=box(2.62-i*.1+random.uniform(-.1,.1),d,.2,mat(c,0,.75),(random.uniform(-.08,.08),-D/2+d/2+.02-random.uniform(.05,.2),z+i*.158+.1),.095,8,(-2.2*i-1,0,random.uniform(-3,3))); parts.append(o)
def paper(x,y,z,t,m,w=.62,l=.8): return box(w,l,.014,m,(x,y,z),.004,2,t)
white=mat('#ffffff',0,.6); folder=mat('#ffc936',0,.5)
parts+=[paper(-.95,-1.0,.86,(14,0,16),white),paper(-.8,-1.02,.98,(10,0,-8),folder),paper(.9,-1.02,.9,(16,0,-14),white),paper(1.0,-.98,1.1,(6,0,9),mat('#7dd3b0',0,.6))]
# A floppy disk, on its way out.
f=[box(.62,.62,.05,mat('#211d2b',0,.35,.5),(0,0,0),.02,3),box(.34,.2,.06,mat('#d9dde3',1,.25),(.02,-.2,0),.01,2),box(.46,.26,.056,white,(0,.15,0),.01,2)]; group(f,(.28,-1.18,1.0),(38,6,-10))
shoot((-3.0,-11.4,4.2),(0,-.2,1.1),62)
