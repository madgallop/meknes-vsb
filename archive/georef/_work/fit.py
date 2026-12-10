import numpy as np, json
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
V={8.78:(-4.41133395e-03,1.50561846e+03),8.77:(-4.02621723e-03,2.12549157e+03)}
H={37.68:(1.36279926e-03,6.87983425e+02),37.67:(1.00330678e-03,1.42599639e+03),37.64:(1.21906588e-03,3.64462395e+03)}
P=[]
for gx,cv in V.items():
    for gy,ch in H.items():
        y=(ch[0]*cv[1]+ch[1])/(1-ch[0]*cv[0]); x=cv[0]*y+cv[1]
        P.append((x,y,2.337229-gx*0.9,gy*0.9))
P=np.array(P)
A=np.c_[P[:,0],P[:,1],np.ones(len(P))]
cx,*_=np.linalg.lstsq(A,P[:,2],rcond=None); cy,*_=np.linalg.lstsq(A,P[:,3],rcond=None)
res=np.c_[A@cx-P[:,2],A@cy-P[:,3]]; print('resid m', np.round(res[:,0]*92500,1), np.round(res[:,1]*111000,1))
im=Image.open('ams_4500.jpg'); W,Hh=im.size
# crop to the map frame (inner neatline approx)
x0,y0,x1,y1=290,360,3735,4790
def ll(x,y): return [round(float(cx@[x,y,1]),6), round(float(cy@[x,y,1]),6)]
corners=[ll(x0,y0),ll(x1,y0),ll(x1,y1),ll(x0,y1)]
print(json.dumps(corners))
c=im.crop((x0,y0,x1,y1)); c=c.resize((c.width*3//4, c.height*3//4), Image.LANCZOS)
c.save('meknes_1942.jpg', quality=82); print(c.size)
json.dump(corners,open('corners.json','w'))
