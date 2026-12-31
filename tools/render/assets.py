from PIL import Image; import glob,os,sys
from concurrent.futures import ProcessPoolExecutor
S='/tmp/vb-render/out/'; O='public/img/'
os.makedirs(O+'film',exist_ok=True); os.makedirs(O+'../og',exist_ok=True)
def rs(im,w): return im if im.width<=w else im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
def one(f):
    n=os.path.basename(f)[:-4]; im=Image.open(f)
    if n[:2]=='c_': jobs=[(n.replace('_','-',1),520)]
    elif n[:2]=='h_': jobs=[(n.replace('_','-',1),1000),(n.replace('_','-',1),640)]
    elif n[:2]=='f_': im.save(f'{O}film/{n[2:]}.webp',quality=74,method=6); return
    else:
        b=n.replace('_','-'); ws=(1920,1200) if b.endswith('-d') else (900,600); jobs=[(b,w) for w in ws]; im=im.convert('RGB')
        if b.endswith('-d'):
            r=rs(im,1200); y=(r.height-630)//2; r.crop((0,y,1200,y+630)).save(f'{O}../og/{b[2:-2]}.jpg',quality=84)
    for b,w in jobs:
        r=rs(im,w); r.save(f'{O}{b}-{w}.webp',quality=80,method=5); r.save(f'{O}{b}-{w}.avif',quality=60,speed=5)
if __name__=='__main__':
    fs=[f for p in (sys.argv[1:] or ['c_','h_','s_','f_']) for f in glob.glob(S+p+'*.png')]
    list(ProcessPoolExecutor(3).map(one,fs)); print(len(fs))
