import sys; sys.path.insert(0,'/tmp/vb-render')
from rend import *
N=36
reset(); scene(560,900,40); e=place(iphone_pro()); studio(8,k=1.5,front=14); cam((0,-58,3),(0,0,0),92)
for i in range(N):
    t=i/(N-1); t2=t*t*(3-2*t)
    e.rotation_euler=(math.radians(-14+20*t2),math.radians(-10+10*t2),math.radians(150-178*t2)); out(f'f_{i:02d}')
