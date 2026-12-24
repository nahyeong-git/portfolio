"""Repaint the booklet panorama from the original cover artwork."""
import numpy as np
from PIL import Image
from scipy.ndimage import zoom, map_coordinates

rng = np.random.default_rng(27)
n = 1200
cover = np.asarray(Image.open('public/cover.webp').convert('RGB'),dtype='f')
def write(a,path):
    Image.fromarray(np.uint8(np.clip(a,0,255))).save('public/'+path+'.webp',quality=94)
def noise(y,x,scale):
    h,w=y.shape
    return zoom(rng.standard_normal((scale,scale*w//h)).astype('f'),h/scale,order=2)
def texture(y,x):
    return sum(noise(y,x,scale)*power for scale,power in [(6,1),(12,.65),(24,.38),(48,.22),(96,.14),(300,.09)])
def sample(u,v):
    return np.stack([map_coordinates(layer,[v*1499,u*1499],order=1,mode='reflect') for layer in cover.transpose(2,0,1)],axis=-1)
def mix(a,b,amount):
    return a+(b-a)*np.clip(amount,0,1)[...,None]
def flare(a,x,y,u,v,width,angle=0):
    dx=(x-u)/width;dy=(y-v)/width
    s=np.sin(angle);c=np.cos(angle)
    q=np.hypot(dx,dy)
    beams=np.exp(-q*2.6-abs((dx*c+dy*s)*(dx*s-dy*c))*95)
    a+=(np.exp(-q*4)*.8+beams*2.6)[...,None]*[190,167,132]

# Wide paper spread: place the shore below the text with the sun on the left leaf.
y,x=np.mgrid[:n,:2*n].astype('f')/n
wash=texture(y,x)
grain=rng.normal(0,2.4,x.shape)
paper=np.zeros((*x.shape,3),dtype='f')+[249,250,247]
paper+=wash[...,None]*[1.6,1.3,1.1]
shore=.947-.072*np.exp(-x*6)-.025*np.exp((x-2)*6)
u=np.where(x<.69,x*.5/.69,.5+(x-.69)*.5/1.31)
v=.555+(y-shore)*1.65
sea=sample(u,v)
strength=np.clip((v-.39+.025*wash)*4.6,0,.85)
paper=mix(paper,sea,strength)
sky=sample(x*.5,.23+y*.7)
edge=np.minimum(x,2-x)
cloud=np.clip(.18-y-.35*edge+.032*wash,0,.21)*2.1
paper=mix(paper,sky,cloud)
paper+=grain[...,None]
for u,v,s in [(.08,.92,.038),(.49,.974,.028),(.69,.934,.04),(1.42,.985,.02),(1.89,.955,.035)]:flare(paper,x,y,u,v,s)
write(paper[:,:n],'left');write(paper[:,n:],'right')
