"""Paint the booklet panorama and pearlescent disc."""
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

# Cloud-print CD: pearlescent swirls, soft arcs of light and a fine silver edge.
y,x=np.mgrid[:n,:n].astype('f')/n
X=x-.5;Y=y-.5;R=np.hypot(X,Y)*2;A=np.arctan2(Y,X)
wash=texture(y,x)
disc=np.zeros((*x.shape,3),dtype='f')+[122,175,218]
disc+=wash[...,None]*[7,5,3]
for u,v,w,h,tint in [(.75,.2,.23,.21,[247,238,237]),(.38,.84,.36,.14,[255,215,228]),(.25,.36,.25,.2,[201,237,254]),(.88,.51,.15,.19,[171,196,247]),(.55,.57,.24,.24,[209,246,250])]:
    dist=((x-u)/w)**2+((y-v)/h)**2
    disc=mix(disc,tint,np.exp(-dist*.8)*(.82+.12*wash))
disc+=np.cos(A*5+R*2)[...,None]*[7,5,3]
disc-=np.clip((R-.83)*5,0,1)[...,None]*[51,44,21]
for u,v,r,start,end in [(.48,.44,.37,-1.96,.52),(.47,.47,.41,.24,2.55),(.51,.53,.38,2.5,4.55),(.58,.435,.28,-.58,1.37)]:
    a=np.arctan2(y-v,x-u);a=np.where(a<start,a+np.pi*2,a)
    p=np.clip((a-start)/(end-start),0,1)
    d=np.abs(np.hypot(x-u,y-v)-r)
    w=np.maximum(0,np.sin(p*np.pi))**1.4
    disc+=((np.exp(-d*65)*.45+np.exp(-d/(.0006+.003*w)))*w)[...,None]*[105,86,77]
for _ in range(195):
    u,v=rng.random(2);s=rng.uniform(.0008,.003)
    i,j=int(v*n),int(u*n);sl=np.s_[max(0,i-7):i+8,max(0,j-7):j+8]
    disc[sl]+=np.exp(-((x[sl]-u)**2+(y[sl]-v)**2)/s**2)[...,None]*105
for u,v,s in [(.816,.286,.158),(.736,.22,.032),(.885,.445,.043),(.829,.687,.078),(.58,.862,.04),(.32,.79,.109),(.18,.33,.07),(.42,.09,.02),(.674,.69,.027)]:
    flare(disc,x,y,u,v,s,.27);flare(disc,x,y,u,v,s*.44,1.055)
for rad,col in [(.977,[231,246,255]),(.981,[82,101,138]),(.988,[21,38,76]),(.992,[211,230,244]),(.997,[112,127,164])]:
    disc[R>rad]=col
disc+=rng.normal(0,3.4,x.shape)[...,None]
write(disc,'disc')
