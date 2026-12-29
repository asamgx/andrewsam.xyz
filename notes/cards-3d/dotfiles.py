# A control panel: more knobs and switches than anyone needs.
import os, sys, math, random; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from studio import *
random.seed(5); studio('#ff8a1e',sky=.5)
shell=mat('#fff4df',0,.3,1); face=mat('#211d2b',0,.38,.4); cream=mat('#fff4df',0,.25,1); coral=mat('#ff4f2e',0,.25,1); yellow=mat('#ffc936',0,.25,1); green=mat('#19a974',0,.25,1); brass=mat('#ffbe3a',1,.2); black=mat('#0a090d',0,.4)
P=[box(3.3,.7,3.5,shell,(0,.12,0),.22,8),box(3.0,.12,3.2,face,(0,-.24,0),.1,6)]
def glow(c,k): return mat('#000000',Emission_Color=rgb(c),Emission_Strength=k)
P+=[box(2.7,.08,.62,black,(0,-.29,1.17),.06,5),words('~/.dotfiles',.42,glow('#7dffb0',2.2),(-.28,-.335,1.13),'/System/Library/Fonts/Menlo.ttc',.001),box(.13,.01,.34,glow('#7dffb0',2.2),(1.13,-.335,1.17),0)]
def knob(x,z,r,m,a):
    k=lathe([(0,.34),(r*.78,.34),(r*.86,.31),(r*.92,.1),(r,.06),(r,0)],m,(x,-.3,z),64,turn=(90,0,0)); t=math.radians(a); line=box(r*.13,.02,r*.62,black if m is not black else cream,(x+math.sin(t)*r*.42,-.645,z+math.cos(t)*r*.42),.005,2,(0,a,0)); return [k,line]
for i,(m,a) in enumerate(((coral,-40),(cream,70),(yellow,15),(green,-110))): P+=knob(-1.05+i*.7,.42,.26,m,a)
for i in range(6):
    x=-1.05+i*.42; up=random.random()>.4
    P+=[lathe([(0,.05),(.1,.05),(.12,.03),(.12,0)],brass,(x,-.3,-.18),32,turn=(90,0,0)),lathe([(0,.36),(.05,.35),(.066,.3),(.045,0)],brass,(x,-.33,-.18),32,turn=(90+(-28 if up else 28),0,0)),ball(.045,glow('#ff5b3a' if not up else '#7dffb0',3 if up else .6),(x,-.31,.04),n=2)]
for i,v in enumerate((.3,.75,.5,.9,.15,.6,.4)):
    x=-1.08+i*.36; P+=[box(.055,.02,.82,black,(x,-.305,-.92),.01,2),box(.25,.17,.14,(cream,coral,cream,yellow,cream,cream,green)[i],(x,-.38,-1.27+v*.7),.035,4)]
for x in (-1.36,1.36):
    for z in (-1.46,1.46): P.append(lathe([(0,.03),(.05,.03),(.06,.01),(.06,0)],brass,(x,-.3,z),24,turn=(90,0,0)))
group(P,(0,0,1.78),(-14,0,0)); P=[]
shoot((-2.3,-11.6,3.6),(0,0,1.72),58)
