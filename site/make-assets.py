# Generates real PNG icons + OG image into ./assets (run once; outputs are committed).
from PIL import Image, ImageDraw, ImageFont
import os
os.makedirs("assets", exist_ok=True)
BLUE=(37,99,235); NAVY=(10,31,61); WHITE=(255,255,255)
def icon(size):
    s=size*4
    im=Image.new("RGBA",(s,s),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rounded_rectangle((0,0,s-1,s-1),radius=int(s*0.22),fill=BLUE)
    cx=s/2; r=s*0.2; cy=s*0.42
    d.ellipse((cx-r,cy-r,cx+r,cy+r),fill=WHITE)
    d.rounded_rectangle((cx-r*0.62,cy+r*0.7,cx+r*0.62,cy+r*1.45),radius=int(s*0.03),fill=WHITE)
    for y,w in ((cy+r*1.75,0.62),(cy+r*2.2,0.38)):
        d.rounded_rectangle((cx-r*w,y-s*0.017,cx+r*w,y+s*0.017),radius=int(s*0.017),fill=WHITE)
    return im.resize((size,size),Image.LANCZOS)
for n,sz in (("favicon-32.png",32),("apple-touch-icon.png",180),("icon-192.png",192),("icon-512.png",512)):
    im=icon(sz)
    if n=="apple-touch-icon.png":
        bg=Image.new("RGB",(sz,sz),BLUE); bg.paste(icon(sz),(0,0),icon(sz)); bg.save("assets/"+n,optimize=True)
    else: im.save("assets/"+n,optimize=True)
icon(256).save("assets/favicon.ico",sizes=[(16,16),(32,32),(48,48)])
# OG image
W,H=1200,630
og=Image.new("RGB",(W,H),NAVY); d=ImageDraw.Draw(og)
for x in range(W):
    t=x/W; c=(int(10+(29-10)*t*0.9),int(31+(78-31)*t*0.9),int(61+(216-61)*t*0.9))
    d.line((x,0,x,H),fill=c)
def font(sz,bold=True):
    for p in ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",):
        return ImageFont.truetype(p,sz)
og.paste(icon(120),(80,80),icon(120))
d.text((225,105),"Dynalite Consulting",font=font(44),fill=WHITE)
d.text((80,250),"Lighting control that works",font=font(68),fill=WHITE)
d.text((80,335),"the first time and the thousandth.",font=font(68),fill=WHITE)
d.text((80,470),"Signify Dynalite design, programming,",font=font(34,False),fill=(205,222,255))
d.text((80,515),"commissioning and support",font=font(34,False),fill=(205,222,255))
d.text((80,570),"dynalite.linespotting.com",font=font(26),fill=(156,192,255))
og.save("assets/og-image.png",optimize=True)
