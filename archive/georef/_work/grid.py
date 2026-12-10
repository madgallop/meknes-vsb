from PIL import Image; import numpy as np, json
Image.MAX_IMAGE_PIXELS=None
rgb=np.asarray(Image.open('ams_4500.jpg').convert('RGB')).astype(float)
R,G,B=rgb[...,0],rgb[...,1],rgb[...,2]
mx=rgb.max(2); mn=rgb.min(2)
black=((mx<130)&((mx-mn)<45)).astype(float)   # dark, low-colour ink only
H,W=black.shape
def fit(samples):
    s=np.array(samples,float)
    for _ in range(4):
        A=np.c_[s[:,0],np.ones(len(s))]; c,*_=np.linalg.lstsq(A,s[:,1],rcond=None)
        r=np.abs(A@c-s[:,1]); keep=r<max(2.0,np.median(r)*3)
        if keep.all(): break
        s=s[keep]
    return c,len(s),float(np.median(np.abs(np.c_[s[:,0],np.ones(len(s))]@c-s[:,1])))
def trace_v(x0):
    out=[]; x=x0
    for y in range(450,4800,60):
        w=black[y-3:y+4, int(x)-25:int(x)+26].sum(0)
        if w.max()>=5: x=int(x)-25+int(np.argmax(w)); out.append((y,x))
    return fit(out)
def trace_h(y0,xs):
    out=[]; y=y0
    for x in xs:
        w=black[int(y)-25:int(y)+26, x-3:x+4].sum(1)
        if w.max()>=5: y=int(y)-25+int(np.argmax(w)); out.append((x,y))
    return fit(out)
V={8.79:884,8.78:1504,8.77:2125,8.76:2748}
H0={37.68:678,37.67:1416,37.66:2154,37.65:2892,37.64:3630}
vl={k:trace_v(x) for k,x in V.items()}
hl={k:trace_h(y,range(400,3300,50)) for k,y in H0.items()}
for k,v in vl.items(): print('V',k,v)
for k,v in hl.items(): print('H',k,v)
pts=[]
for gx,(cv,_,_) in vl.items():
    for gy,(ch,_,_) in hl.items():
        # x = cv0*y + cv1 ; y = ch0*x + ch1
        y=(ch[0]*cv[1]+ch[1])/(1-ch[0]*cv[0]); x=cv[0]*y+cv[1]
        lon=2.337229-gx*0.9; lat=gy*0.9
        pts.append([x,y,lon,lat])
json.dump(pts,open('gcps.json','w')); print(len(pts),'gcps')
