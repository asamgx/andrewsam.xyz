# A mirror. The card is about whoever holds it.
import os, sys, math, random; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from studio import *
studio('#241d3a',power=.9,sky=.5); spot((-1,-7,6),(0,2.6,2.3),17,3800,'#ffd9a0',.9)
gold=mat('#ffbf3a',1,.18); glassy=mat('#f4f1ff',1,.02); P=[]
def ring(r,t,at,m=gold,n=160): bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=t,major_segments=n,minor_segments=32,location=at,rotation=(math.pi/2,0,0)); o=bpy.context.object; o.data.shade_smooth(); o.data.materials.append(m); return o
P+=[ring(1.08,.1,(0,0,0)),ring(.95,.045,(0,-.04,0)),lathe([(0,0),(.95,0)],glassy,(0,-.03,0),128,turn=(90,0,0)),lathe([(0,0),(1.05,0),(1.08,.06)],gold,(0,.06,0),128,turn=(90,0,0))]
for i in range(44): t=2*math.pi*i/44; P.append(ball(.052,gold,(1.2*math.cos(t),0,1.2*math.sin(t)),n=3))
# The pyramid from the logo, on top.
s=.36; k=[(0,.88),(-.9,-.5),(0,-.88),(.9,-.5)]; c=[(x*s,0,z*s+1.56) for x,z in k]
P+=[tube(c,.035,gold,closed=True),tube([c[0],c[2]],.035,gold)]
g=group(P,(0,0,2.15),(-6,0,14))
lathe([(0,0),(.72,0),(.76,.03),(.76,.08),(.7,.12),(.4,.17),(.18,.27),(.1,.42),(.08,.55),(.13,.62),(.13,.68),(.08,.75),(.08,.98),(0,.98)],gold)
shoot((-.6,-12,2.9),(0,0,1.9),53)
