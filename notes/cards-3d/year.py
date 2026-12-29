# Twelve stacks of gold coins, one for each month, as tall as its contributions. January is at the front left, December at the back right.
import os, sys, math, random; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from studio import *
random.seed(3); studio('#ff5b3a',sky=.7); unseen()
m=numbers()['months']; gold=mat('#ffc21f',1,.22); T=.078; R=.37; most=max(m)
coin=[(0,.0),(R-.03,0),(R,.014),(R,T-.018),(R-.03,T-.004),(R-.06,T-.004),(R-.075,T-.02),(0,T-.02)]
for i,n in enumerate(m):
    x=(i%4-1.5)*.86; y=(i//4-1)*.9-.2
    for k in range(max(1,round(n/most*38))):
        a=random.uniform(0,6.28); d=random.uniform(0,.022); lathe(coin,gold,(x+d*math.cos(a),y+d*math.sin(a),k*T),64)
shoot((-3.4,-11,5.4),(.05,0,1.2),58)
