"""Converts renders to site assets. Run from the repository root: assets.py film|stills"""
from PIL import Image; import glob,os,sys
from concurrent.futures import ProcessPoolExecutor
S='/tmp/vb-render/out/'; O='public/media/'; F='public/film/v1/'
def rs(im,w): return im if im.width<=w else im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
def film(a):
    f,o,q=a; Image.open(f).convert('RGB').save(o,quality=q,method=6)
def still(f):
    n=os.path.basename(f)[:-4]; im=Image.open(f); b=n.replace('_','-')
    if n[:2]=='c_': jobs=[(b,640)]
    elif n[:2]=='h_': jobs=[(b,1000),(b,640)]
    else:
        jobs=[(b,w) for w in ((1920,1200) if b.endswith('-d') else (900,600))]; im=im.convert('RGB')
        if b.endswith('-d'): r=rs(im,1200); y=(r.height-630)//2; r.crop((0,y,1200,y+630)).save(f'public/og/{b[2:-2]}.jpg',quality=86)
    for b,w in jobs: r=rs(im,w); r.save(f'{O}{b}-{w}.webp',quality=84,method=5); r.save(f'{O}{b}-{w}.avif',quality=66,speed=5)
if __name__=='__main__':
    P=ProcessPoolExecutor(int(os.environ.get('J','4')))
    if sys.argv[1]=='film':
        for d in 'dm': os.makedirs(F+d,exist_ok=True)
        # STEP_D and STEP_M say how many rendered frame numbers lie between two shipped frames
        d,m=int(os.environ.get('STEP_D','1')),int(os.environ.get('STEP_M','2')); no=lambda f:int(os.path.basename(f)[:-4])
        J=[(f,f'{F}d/{no(f)//d:03d}.webp',70) for f in glob.glob(S+'film-d/*.png') if no(f)%d==0]+[(f,f'{F}m/{no(f)//m:03d}.webp',66) for f in glob.glob(S+'film-m/*.png') if no(f)%m==0]
        J+=[(S+'film-d/000.png',F+'d/first.webp',84),(S+'film-m/000.png',F+'m/first.webp',80)]; list(P.map(film,[j for j in J if os.path.exists(j[0])])); print(len(J))
    else: fs=[f for p in 'chs' for f in glob.glob(S+p+'_*.png')]; list(P.map(still,fs)); print(len(fs))
