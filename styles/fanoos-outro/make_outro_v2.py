# Fanoos 2 s end card. python3 make_outro.py  -> outro.mp4 (1080x1920, 30 fps, silent stereo track)
import numpy as np, subprocess, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H,FPS,N=1080,1920,30,75
F='/home/claude/reels/r19/fonts/'
fb=[f for f in os.listdir(F) if 'Bold' in f and 'Amiri' in f][0]; fr=[f for f in os.listdir(F) if 'Amiri' in f and 'Regular' in f][0]
logo=Image.open('/home/claude/reels/pfp/fanoos_pfp.jpg').convert('RGB')
S=560; lg=logo.resize((S,S),Image.LANCZOS)
m=Image.new('L',(S*2,S*2),0); ImageDraw.Draw(m).ellipse((8,8,S*2-8,S*2-8),fill=255); m=m.resize((S,S),Image.LANCZOS)
bg=Image.new('RGB',(W,H)); px=np.zeros((H,W,3),np.float32)
yy,xx=np.mgrid[0:H,0:W]; d=np.hypot(xx-540,yy-720)/1100
for c,(a,b) in enumerate([(22,5),(18,5),(48,14)]): px[...,c]=a+(b-a)*np.clip(d,0,1)
bg=Image.fromarray(px.astype(np.uint8))
def text(s,font,fill):
    im=Image.new('RGBA',(W,260),(0,0,0,0)); dr=ImageDraw.Draw(im)
    dr.text((W//2,130),s,font=font,fill=fill,anchor='mm',direction='rtl',language='ar'); return im
t1=text('فانوس',ImageFont.truetype(F+fb,150),(246,226,180,255))
t2=text('آياتٌ وقصصٌ تُنير القلب',ImageFont.truetype(F+fr,58),(214,170,92,255))
def pill():
    im=Image.new('RGBA',(W,260),(0,0,0,0)); dr=ImageDraw.Draw(im); f=ImageFont.truetype(F+fb,70)
    dr.rounded_rectangle((300,60,780,200),70,fill=(246,226,180,255)); dr.rounded_rectangle((300,60,780,200),70,outline=(178,64,44,255),width=5)
    dr.text((540,122),'تابِعنا  +',font=f,fill=(38,24,14,255),anchor='mm',direction='rtl',language='ar'); return im
t3=pill()
hf=ImageFont.truetype(F+fr,40)
t4=Image.new('RGBA',(W,260),(0,0,0,0)); ImageDraw.Draw(t4).text((540,130),'@fanoos.qasas',font=hf,fill=(200,205,230,255),anchor='mm')
ease=lambda u: 1-(1-min(max(u,0),1))**3
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-f','lavfi','-i','anullsrc=r=44100:cl=stereo','-shortest','-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-c:a','aac','outro_v2.mp4'],stdin=subprocess.PIPE)
for i in range(N):
    t=i/FPS; fr_=bg.copy()
    a=ease(t/.5); sc=.88+.12*ease(t/.7); s=int(S*sc)
    g=Image.new('RGB',(W,H),0); gd=ImageDraw.Draw(g); r=int(380*sc*(1+.04*np.sin(t*5))); gd.ellipse((540-r,720-r,540+r,720+r),fill=(90,58,20)); g=g.filter(ImageFilter.GaussianBlur(90))
    fr_=Image.fromarray(np.clip(np.asarray(fr_,np.float32)+np.asarray(g,np.float32)*a,0,255).astype(np.uint8))
    l=lg.resize((s,s),Image.LANCZOS); mm=m.resize((s,s),Image.LANCZOS).point(lambda v:int(v*a))
    fr_.paste(l,(540-s//2,720-s//2),mm)
    ImageDraw.Draw(fr_).ellipse((540-s//2,720-s//2,540+s//2,720+s//2),outline=(int(214*a),int(170*a),int(92*a)),width=4)
    for im,y,t0 in ((t1,1090,.3),(t2,1245,.5),(t3,1395,.75),(t4,1560,.95)):
        k=ease((t-t0)/.45)
        if k>0:
            im2=im.copy() if im is not t3 else im.resize((int(W*(1+.03*np.sin(t*9))),260),Image.LANCZOS).crop((int(W*.03*np.sin(t*9)/2),0,int(W*.03*np.sin(t*9)/2)+W,260)); im2.putalpha(im2.getchannel('A').point(lambda v:int(v*k))); fr_.paste(im2,(0,int(y+24*(1-k))),im2)
    arr=np.asarray(fr_,np.float32)*ease(t/.25)
    p.stdin.write(arr.astype(np.uint8).tobytes())
    if i==70: fr_.save('outro_v2_frame.jpg',quality=90)
p.stdin.close(); p.wait()
