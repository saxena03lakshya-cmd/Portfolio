# photo -> blue duotone still with a warm edge light (no comic look)
import numpy as np
from PIL import Image,ImageFilter
S='/private/tmp/claude-501/s/655129740635/scratchpad/'
def duo(crop,out,ox,hot=False,W=1600,H=900):
    im=Image.open(S+'cut-beach.png').crop(crop);sc=H/im.height if ox is not None else max(W/im.width,H/im.height)
    im=im.resize((round(im.width*sc),round(im.height*sc)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(3,120,2))
    L=Image.new('RGBA',(W,H));L.paste(im,(round((W-im.width)*(.5 if ox is None else ox)),(H-im.height)//2));a=np.asarray(L,float)/255;al=a[...,3]
    g=a[...,:3]@[.4,.45,.15];lo,hi=np.percentile(g[al>.5],[2,98]);g=np.clip((g-lo)/(hi-lo),0,1)**.8
    st=np.array([(4,6,18),(18,36,140),(64,104,255),(176,208,255),(255,250,240)])/255.;x=np.linspace(0,1,5)
    c=np.stack([np.interp(g,x,st[:,k]) for k in range(3)],-1)
    b=np.asarray(Image.fromarray(np.uint8(al*255)).filter(ImageFilter.GaussianBlur(16)),float)/255
    rim=np.clip((1-b)*2.2,0,1)*al; c+=rim[...,None]*np.array([1,.62,.22])*.85
    B=np.asarray(Image.open(S+'art2/bg-red.png').convert('RGB'),float)/255*(1-.55*b[...,None])
    r=c*al[...,None]+B*(1-al[...,None]); r*=(1-.07*(np.arange(H)%4<1))[:,None,None]
    Image.fromarray(np.uint8(np.clip(r,0,1)*255)).save(out,quality=88)
duo((150,0,702,400),S+'art2/panel-1.jpg',.45);duo((335,120,640,291),S+'art2/panel-6.jpg',None)
for i in(2,3,4,5): Image.open(S+f'art2/panel-{i}.png').convert('RGB').save(S+f'art2/panel-{i}.jpg',quality=88)
s=Image.new('RGB',(1920,720))
for i in range(6): s.paste(Image.open(S+f'art2/panel-{i+1}.jpg').resize((640,360)),((i%3)*640,(i//3)*360))
s.save(S+'art2/sheet.png')
