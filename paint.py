import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import zoom
r=np.random.default_rng(42)
n=1500
y,x=np.mgrid[:n,:n].astype('f')/n
def noise(a,b=None):
 b=b or a
 return zoom(r.normal(size=(a,b)).astype('f'),(n/a,n/b),order=2)
def c(v):return v[...,None]
def clip(v):return np.clip(v,0,1)
def mix(a,b,f):return a+c(clip(f))*(b-a)
def palette(t,stops):return np.stack([np.interp(t,list(stops),ch) for ch in zip(*stops.values())],2)
def save(a,path):Image.fromarray(np.uint8(np.clip(a,0,255))).save(path,quality=95)
grain=noise(n)
wash=sum(noise(5*2**i)*.69**i for i in range(8))
sky=palette(y+wash*.013,{0:(33,86,177),.22:(79,146,215),.41:(157,202,239),.49:(248,201,221),.56:(255,236,189)})
cloud=sum(noise(7*2**i,5*2**i)*.62**i for i in range(8))
edge=abs(x-.5)
t=(y-.52+edge**2*.96+.049*cloud+.007*wash)
sky=mix(sky,palette(t+wash*.018,{0:(255,246,216),.05:(255,212,214),.11:(197,178,224),.17:(252,199,213)}),(.69+.11*wash)*clip(t*110))
for i in range(3):
 hill=.555-(edge-.16-i*.067)*(.16+i*.06)+.008*noise(2,16)[0]+.003*noise(2,76)[0]+.0009*noise(2,500)[0]
 sky=mix(sky,np.array([163,153,207])-i*np.array([40,26,17])+c(wash)*6,(y-hill)*700)
z=clip((y-.555)/.445)
wave=sum(noise(45*2**i,6*2**i)*.81**i for i in range(5))
sea=palette(z+.04*wash+wave*(.028+.065*z),{0:(158,185,233),.13:(90,166,222),.39:(69,154,213),.74:(39,110,194),1:(24,68,158)})
sea+=c(wave)*(10+8*c(z))
sea=mix(sea,np.array([255,202,214]),(.75-.7*z)*np.exp(-edge*6)*clip(.8+.27*wave+.15*wash))
sea=mix(sea,np.array([255,246,189]),np.exp(-edge/(.056+.09*z))*(.88+.3*wave-.6*z))
a=mix(sky,sea,(y-.555)*3000)
d=np.hypot(x-.5,y-.542)
a+=c(np.exp(-d*14))*[128,90,12]+c(np.exp(-d*43))*[85,100,80]+c(d<.027)*125
def star(u,v,s,power=1,ang=.12):
 k=int(s*n*1.4);j=int(u*n);i=int(v*n);sl=np.s_[max(i-k,0):i+k,max(j-k,0):j+k]
 X=(x[sl]-u)/s;Y=(y[sl]-v)/s;R=np.hypot(X,Y)
 U=X*np.cos(ang)+Y*np.sin(ang);V=Y*np.cos(ang)-X*np.sin(ang)
 a[sl]+=power*(c(np.exp(-R*4))*[230,165,110]+c(np.exp(-R*2.7-np.abs(U*V)*115)*3+np.exp(-R*6-np.abs(U*U-V*V)*120))*[255,255,245])
for _ in range(2000):
 u,v=r.random(2);star(u,v,r.uniform(.001,.006),r.uniform(.12,.65))
for _ in range(2100):
 v=r.uniform(.558,.995);u=.5+r.normal()*(.045+(v-.55)*.34) if r.random()<.76 else r.random()
 if not 0<u<1:continue
 j=int(u*n);i=int(v*n);w=int(r.uniform(3,11)*(1+2*(v-.55)));sl=np.s_[i-3:i+4,max(0,j-w):j+w]
 a[sl]+=c(np.exp(-((x[sl]-u)*n/w*2)**2-((y[sl]-v)*n*1.1)**2))*[210,192,147]
 if r.random()<.086:star(u,v,r.uniform(.004,.035),r.uniform(.4,1.3))
for pos in [(.14,.12,.041),(.78,.085,.019),(.871,.336,.066),(.3,.43,.022),(.58,.134,.029),(.075,.32,.016),(.389,.714,.06),(.65,.836,.08),(.22,.9,.033),(.513,.62,.052),(.79,.57,.021)]:star(*pos)
a+=c(grain*7+wash*3+noise(660)*3)
save(a,'public/cover.webp')
R=np.hypot(x-.5,y-.5)*2;A=np.arctan2(y-.5,x-.5)+.23
ray=np.sin(A*2+.2)*25+np.cos(A*6)*14+np.cos(A*12)*9+np.sin(A*24)*4
disc=np.array([174,197,220])+c(ray+grain*3+np.sin(R*1340)*2)
for angle in [.22,2.02]:
 b=np.sin(A-angle)
 disc+=c(np.exp(-b*b*13))*np.stack([60*np.sin(b*15+q)+33 for q in [2,0,-2]],2)
disc+=c(np.cos(A*4)**18)*38
for radius,color in [(.99,[87,108,130]),(.986,[235,251,255]),(.976,[131,154,179]),(.971,[240,245,255]),(.96,[93,113,147]),(.955,[211,227,239])]:disc=mix(disc,np.array(color)+c(ray*.7),R>radius)
disc+=c(grain*3+np.sin(R*1800)*4)
save(disc,'public/disc.webp')
