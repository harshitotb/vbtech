import sys; sys.path.insert(0,'/tmp/vb-render')
from cards import *
H=['iphone-pro-burgundy','iphone-pro-glacier','iphone-pro-silver','iphone-pro-black','macbook-black','macbook-silver','macbook-sky','ipad-air','airpods-pro','watch-gold','watch-series','watch-ultra','galaxy-ultra-violet','galaxy-ultra-black','galaxy-ultra-sky','galaxy-ultra-white','pixel-olive','pixel-canyon','pixel-fog','pixel-obsidian','ps5','dualsense','tv','galaxy-fold-ultra','galaxy-flip']
for n in H:
    f,S=C[n]; reset(); scene(1000,1150,56); f(); light=n in('airpods-pro','ps5','dualsense')
    studio(S,k=1.9 if light else 1.35,front=22 if 'iphone-' in n or 'pixel' in n else 0,top=0 if 'watch' in n else 60); cam((0,-7*S,1.3*S),(0,0,0),92); out('h_'+n)
