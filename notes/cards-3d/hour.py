# A flip clock that stopped at the busiest hour, with a full moon on the wall.
import json, os, sys; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from studio import *
h=json.load(open(HERE+'../../content/years.json'))['2026']['hours']; h=h.index(max(h))
studio('#3a2f8f',power=1,sky=.55)
spot((1.2,-7,5.2),(.75,2.6,3.15),9.5,9000,'#fff0c8',.06)
coral=mat('#ff4f2e',0,.28,1); black=mat('#121116',0,.32,.4); cream=mat('#fff3dc',0,.5); dark=mat('#070709',0,.5); brass=mat('#ffbe4a',1,.2)
from bpy import data
body=box(3.3,1.25,1.95,coral,(0,0,1.16),.36,10); box(2.86,.3,1.5,dark,(0,-.52,1.16),.14,6)
for x,s in ((-.68,f'{h%12 or 12}'),(.68,'00')):
    for z in (1.505,.815): box(1.26,.14,.675,black,(x,-.69,z),.05,5)
    words(s,1.62,cream,(x,-.765,1.1),deep=.004)
    box(1.27,.02,.02,dark,(x,-.772,1.16),0)
    for sx in (-.63,.63): box(.05,.1,.2,brass,(x+sx,-.74,1.16),.02,3)
words('PM' if h>=12 else 'AM',.21,cream,(1.17,-.768,.6),deep=.004)
for x in (-1.1,1.1): lathe([(0,0),(.13,0),(.15,.03),(.17,.26),(0,.26)],brass,(x,-.1,0))
lathe([(0,0),(.17,0),(.19,.02),(.19,.2),(.17,.22),(0,.22)],brass,(1.64,0,1.3),turn=(0,90,0))
lathe([(0,0),(.4,0),(.42,.02),(.42,.1),(.38,.14),(0,.14)],brass,(-.6,0,2.12))
moon=lathe([(0,0),(.82,0)],mat('#ffffff',1),(.75,2.5,3.15),turn=(90,0,0)); moon.hide_render=True; ONLY_MAP.append(moon.name)
shoot((-2.1,-12.6,2.9),(.05,0,1.75),56)
