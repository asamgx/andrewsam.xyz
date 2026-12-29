# Two mugs, exactly the same.
import os, sys, math, random; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from studio import *
studio('#0f9a93',sky=.7)
glass=mat('#ffffff',0,.0,glass=1,IOR=1.45); beer=mat('#ffae1a',0,.02,glass=.55,IOR=1.33,Emission_Color=rgb('#ff9a08'),Emission_Strength=.28); foam=mat('#fffaf0',0,.6,sss=.5)
R,H,B=.66,1.95,.2
def mug(x,flip):
    g=[]
    out=[(0,0),(R-.06,0),(R,.05),(R,H-.03),(R-.03,H),(R-.07,H),(R-.09,H-.03),(R-.09,B+.05),(R-.14,B),(0,B)]
    a=lathe(out,glass); GLASS.append(a.name); g.append(a)
    g.append(lathe([(0,B+.012),(R-.15,B+.012),(R-.102,B+.06),(R-.102,H-.26),(0,H-.26)],beer))
    for i in range(12):
        t=2*math.pi*i/12; o=ball(.105,glass,((R-.015)*math.cos(t),(R-.015)*math.sin(t),.62),(1,1,3.0),(0,0,math.degrees(t))); o.scale=(.35,1,3.4); GLASS.append(o.name); g.append(o)
    h=[(R-.04,0,H-.35)]+[(R+.0+.52*math.sin(k*math.pi/14)**.7,0,1.0+.6*math.cos(k*math.pi/14)) for k in range(1,14)]+[(R-.04,0,.4)]
    o=tube(h,.095,glass); GLASS.append(o.name); g.append(o)
    random.seed(11)
    for i in range(130):
        t=random.uniform(0,6.28); q=(R-.08)*math.sqrt(random.random()); g.append(ball(random.uniform(.1,.17),foam,(q*math.cos(t),q*math.sin(t),H-.2+.4*(1-(q/R)**2)*random.random()+.08),n=2))
    for i in range(34):
        t=2*math.pi*i/34; g.append(ball(random.uniform(.1,.15),foam,((R-.03)*math.cos(t),(R-.03)*math.sin(t),H+.02+random.uniform(-.03,.05)),n=2))
    for t,l in ((-100,.42),(-70,.22),(-125,.18)):
        t=math.radians(t); g.append(tube([(R*1.01*math.cos(t),R*1.01*math.sin(t),H),(R*1.02*math.cos(t),R*1.02*math.sin(t),H-l)],.075,foam)); g.append(ball(.092,foam,(R*1.02*math.cos(t),R*1.02*math.sin(t),H-l)))
    e=group(g,(x,0,0),(0,0,180 if flip else 0)); 
    return e
mug(-.78,True); mug(.78,False)
shoot((0,-11.8,3.0),(0,0,1.2),60)
